import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import { useAccess } from '../../app/providers/AccessContext';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
import { RequestProblem } from '../../lib/api/transport';
import { Button } from '../../components/ui/button';
import { SectionCard } from '../../components/ui/card';
import { StatusBadge } from '../../components/ui/badge';
import { InlineNotice } from '../../components/feedback/InlineNotice';

const th =
  'border-b border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] text-left font-medium text-[var(--sr-color-foreground-muted)]';
const td =
  'border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] align-middle';

export function RecordedPickListPanel({ id }: { id: string }) {
  const access = useAccess(),
    api = useCatalogApi();
  const query = useQuery({
    queryKey: ['pick-list', access.epoch, id],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getPickList(id, signal),
  });
  const list = query.data?.data;
  return (
    <SectionCard
      title={<h2 className="text-[length:inherit] leading-[inherit] font-[inherit]">Recorded pick list</h2>}
      actions={
        <Button
          type="button"
          variant="outline"
          size="compact"
          onClick={() => {
            void query.refetch();
          }}
        >
          <RefreshCw className="size-4" aria-hidden />
          Refresh recorded plan
        </Button>
      }
    >
      {query.isPending && (
        <InlineNotice tone={query.isPaused ? 'warning' : 'info'} role="status">
          {query.isPaused ? 'Reconnect to read the pick list.' : 'Loading the full recorded plan…'}
        </InlineNotice>
      )}
      {query.isError && (
        <InlineNotice tone="danger" className="mt-3">
          {list
            ? 'The last loaded plan is shown; refresh failed.'
            : query.error instanceof RequestProblem
              ? query.error.problem.detail
              : 'The pick list is unavailable.'}
        </InlineNotice>
      )}
      {list && (
        <div className="mt-4 grid gap-3">
          <p className="flex flex-wrap items-center gap-2">
            <span>
              {list.reference} · recorded observation revision {list.revision} ·
            </span>
            <StatusBadge label={list.status} className="capitalize" />
            <span>
              Warehouse {list.warehouse.code}. Read-only inspection performs no handling or posting.
            </span>
          </p>
          <div
            className="overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)]"
            role="region"
            aria-label="Full recorded pick plan"
            tabIndex={0}
          >
            <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
              <caption className="border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-2 text-left font-medium">
                Complete recorded plan in walking order
              </caption>
              <thead>
                <tr>
                  <th className={th}>Recorded bin</th>
                  <th className={th}>Recorded SKU / unit</th>
                  <th className={th}>Full quantity</th>
                </tr>
              </thead>
              <tbody>
                {list.allocations.map((a) => (
                  <tr key={a.allocationId} className="last:[&_td]:border-b-0">
                    <td className={td}>
                      {a.bin.code}{' '}
                      <Link to={`/app/warehouses/${a.bin.warehouseId}/bins/${a.bin.binId}`}>
                        Current bin
                      </Link>
                    </td>
                    <td className={td}>
                      {a.product.sku} — {a.product.name} ({a.product.unit}){' '}
                      <Link to={`/app/products/${a.product.productId}`}>Current product</Link>
                    </td>
                    <td className={`${td} tabular-nums`}>{a.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {list.picked && (
            <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
              Recorded preparation: {list.picked.at} by {list.picked.actor.displayName}.
            </p>
          )}
        </div>
      )}
    </SectionCard>
  );
}
