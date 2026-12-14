import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Transfer, InventoryRow } from '@stockroom/contracts';
import { RefreshCw } from 'lucide-react';
import { useAccess } from '../../app/providers/AccessContext';
import { RequestProblem } from '../../lib/api/transport';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
import { Button } from '../../components/ui/button';
import { SectionCard } from '../../components/ui/card';
import { InlineNotice } from '../../components/feedback/InlineNotice';

const th =
  'border-b border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] text-left font-medium text-[var(--sr-color-foreground-muted)]';
const td =
  'border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] align-middle';
export function SourceStockReview({
  transfer: r,
  onReady,
}: {
  transfer: Transfer;
  onReady?: (ready: boolean) => void;
}) {
  const access = useAccess(),
    api = useCatalogApi();
  const query = useQuery({
    queryKey: ['transfer-stock', access.epoch, r.id, r.revision],
    enabled: access.phase === 'private',
    queryFn: async ({ signal }) => {
      const plan = r.lines.flatMap((l) =>
        l.sourceAllocations.map((a) => ({ line: l, allocation: a })),
      );
      const result: Array<{
        lineId: string;
        allocationId: string;
        stock: InventoryRow;
        observedAt: string | null;
      }> = [];
      let next = 0;
      let failed = false;
      const outcomes = await Promise.allSettled(
        Array.from({ length: Math.min(4, plan.length) }, async () => {
          try {
            while (!failed && next < plan.length) {
              if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
              const index = next++,
                item = plan[index]!;
              const response = await api.listInventory(
                new URLSearchParams({
                  productId: item.line.product.productId,
                  warehouseId: r.sourceWarehouse.warehouseId,
                  binId: item.allocation.bin.binId,
                  state: 'all',
                }),
                signal,
              );
              const stock = response.data.find(
                (s) =>
                  s.product.productId === item.line.product.productId &&
                  s.warehouse.warehouseId === r.sourceWarehouse.warehouseId &&
                  s.bin?.binId === item.allocation.bin.binId,
              );
              if (!stock) throw new Error('The required stock observation is unavailable.');
              result[index] = {
                lineId: item.line.lineId,
                allocationId: item.allocation.allocationId,
                stock,
                observedAt: response.meta.observation?.observedAt ?? null,
              };
            }
          } catch (error) {
            failed = true;
            throw error;
          }
        }),
      );
      const failure = outcomes.find((o) => o.status === 'rejected');
      if (failure?.status === 'rejected') throw failure.reason;
      return result;
    },
  });
  const sufficient =
    query.data?.every((o) => {
      const planned = r.lines
        .find((l) => l.lineId === o.lineId)
        ?.sourceAllocations.find((a) => a.allocationId === o.allocationId)?.quantity;
      return planned !== undefined && o.stock.available >= planned;
    }) ?? false;
  const ready = query.isSuccess && !query.isFetching && sufficient;
  useEffect(() => {
    onReady?.(ready);
    return () => onReady?.(false);
  }, [onReady, ready]);
  const problem = query.error instanceof RequestProblem ? query.error.problem : null;
  return (
    <SectionCard
      title="Current source stock observations"
      description="Each scoped response is a separate observation, not a stock hold or client balance-revision guarantee. Dispatch binds the saved transfer revision and rechecks current stock in its transaction."
      actions={
        <Button
          type="button"
          variant="outline"
          size="compact"
          disabled={query.isFetching}
          onClick={() => {
            void query.refetch();
          }}
        >
          <RefreshCw className="size-4" aria-hidden />
          Refresh source stock
        </Button>
      }
    >
      <div className="stack">
        {query.isPending && (
          <InlineNotice role="status">
            {query.isPaused
              ? 'Reconnect to read source stock.'
              : 'Loading all selected source stock…'}
          </InlineNotice>
        )}
        {query.isError && (
          <InlineNotice tone="danger">
            {query.data
              ? 'Last loaded observations are shown; refresh failed.'
              : 'Required source stock could not be read. No zero availability is inferred.'}
          </InlineNotice>
        )}
        {query.isSuccess && !sufficient && (
          <InlineNotice tone="danger">
            At least one selected source bin lacks its full planned availability. Edit the Draft or
            refresh after stock changes; no allocation is substituted automatically.
          </InlineNotice>
        )}
        {problem?.context?.kind === 'retry' && (
          <InlineNotice role="status">
            Retry after {problem.context.retryAfterSeconds} seconds.
          </InlineNotice>
        )}
        {query.data && (
          <div
            className="overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)]"
            role="region"
            aria-label="Current selected source stock"
            tabIndex={0}
          >
            <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
              <caption className="sr-only">
                Current selected source stock, separate from the saved plan
              </caption>
              <thead>
                <tr>
                  <th className={th} scope="col">
                    SKU / bin
                  </th>
                  <th className={th} scope="col">
                    Planned quantity
                  </th>
                  <th className={th} scope="col">
                    On hand
                  </th>
                  <th className={th} scope="col">
                    Reserved
                  </th>
                  <th className={th} scope="col">
                    Available
                  </th>
                  <th className={th} scope="col">
                    Observed at
                  </th>
                </tr>
              </thead>
              <tbody>
                {query.data.map((o) => {
                  const planned = r.lines
                    .find((l) => l.lineId === o.lineId)
                    ?.sourceAllocations.find((a) => a.allocationId === o.allocationId)?.quantity;
                  const short = planned !== undefined && !(o.stock.available >= planned);
                  return (
                    <tr key={o.allocationId}>
                      <td className={td}>
                        {o.stock.product.sku} / {o.stock.bin?.code}
                      </td>
                      <td className={td}>{planned}</td>
                      <td className={td}>{o.stock.onHand}</td>
                      <td className={td}>{o.stock.reserved}</td>
                      <td
                        className={
                          short
                            ? `${td} font-medium text-[var(--sr-color-danger-foreground)]`
                            : td
                        }
                      >
                        {o.stock.available}
                      </td>
                      <td className={td}>{o.observedAt ?? 'Not supplied'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </SectionCard>
  );
}
