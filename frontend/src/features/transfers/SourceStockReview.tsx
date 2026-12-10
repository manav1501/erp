import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Transfer, InventoryRow } from '@stockroom/contracts';
import { useAccess } from '../../app/providers/AccessContext';
import { RequestProblem } from '../../lib/api/transport';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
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
    <section className="stack">
      <h2>Current source stock observations</h2>
      <p>
        Each scoped response is a separate observation, not a stock hold or client balance-revision
        guarantee. Dispatch binds the saved transfer revision and rechecks current stock in its
        transaction.
      </p>
      {query.isPending && (
        <p role="status">
          {query.isPaused
            ? 'Reconnect to read source stock.'
            : 'Loading all selected source stock…'}
        </p>
      )}
      {query.isError && (
        <p role="alert">
          {query.data
            ? 'Last loaded observations are shown; refresh failed.'
            : 'Required source stock could not be read. No zero availability is inferred.'}
        </p>
      )}
      {query.isSuccess && !sufficient && (
        <p role="alert">
          At least one selected source bin lacks its full planned availability. Edit the Draft or
          refresh after stock changes; no allocation is substituted automatically.
        </p>
      )}
      {problem?.context?.kind === 'retry' && (
        <p role="status">Retry after {problem.context.retryAfterSeconds} seconds.</p>
      )}
      <button
        type="button"
        disabled={query.isFetching}
        onClick={() => {
          void query.refetch();
        }}
      >
        Refresh source stock
      </button>
      {query.data && (
        <div
          className="overflow-auto"
          role="region"
          aria-label="Current selected source stock"
          tabIndex={0}
        >
          <table>
            <caption>Current selected source stock, separate from the saved plan</caption>
            <thead>
              <tr>
                <th>SKU / bin</th>
                <th>Planned quantity</th>
                <th>On hand</th>
                <th>Reserved</th>
                <th>Available</th>
                <th>Observed at</th>
              </tr>
            </thead>
            <tbody>
              {query.data.map((o) => (
                <tr key={o.allocationId}>
                  <td>
                    {o.stock.product.sku} / {o.stock.bin?.code}
                  </td>
                  <td>
                    {
                      r.lines
                        .find((l) => l.lineId === o.lineId)
                        ?.sourceAllocations.find((a) => a.allocationId === o.allocationId)?.quantity
                    }
                  </td>
                  <td>{o.stock.onHand}</td>
                  <td>{o.stock.reserved}</td>
                  <td>{o.stock.available}</td>
                  <td>{o.observedAt ?? 'Not supplied'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
