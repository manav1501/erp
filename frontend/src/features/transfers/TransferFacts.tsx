import { Link } from 'react-router-dom';
import type { Transfer } from '@stockroom/contracts';
import { StatusBadge } from '../../components/ui/badge';
import { SectionCard } from '../../components/ui/card';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { DefinitionList } from '../../components/ui/definition-list';
import { SimpleDataTable } from '../../components/tables/SimpleDataTable';

const recordLink = 'font-medium no-underline hover:underline';

export function transferStatusLabel(status: string) {
  if (status === 'inTransit' || status === 'in-transit') return 'In transit';
  if (status === 'draft') return 'Draft';
  if (status === 'received') return 'Received';
  if (status === 'cancelled') return 'Cancelled';
  return status;
}

export function TransferFacts({ transfer: r }: { transfer: Transfer }) {
  return (
    <SectionCard
      title="Recorded facts"
      description={
        <span className="inline-flex flex-wrap items-center gap-2">
          <span className="font-medium text-[var(--sr-color-foreground)]">{r.reference}</span>
          <StatusBadge label={transferStatusLabel(r.status)} />
          <span>revision {r.revision}</span>
        </span>
      }
    >
      <div className="stack">
        <DefinitionList
          items={[
            {
              label: 'Recorded source warehouse',
              value: (
                <>
                  {r.sourceWarehouse.code} — {r.sourceWarehouse.name}{' '}
                  <Link className={recordLink} to={`/app/warehouses/${r.sourceWarehouse.warehouseId}`}>
                    Current source
                  </Link>
                </>
              ),
            },
            {
              label: 'Recorded destination warehouse',
              value: (
                <>
                  {r.destinationWarehouse.code} — {r.destinationWarehouse.name}{' '}
                  <Link
                    className={recordLink}
                    to={`/app/warehouses/${r.destinationWarehouse.warehouseId}`}
                  >
                    Current destination
                  </Link>
                </>
              ),
            },
            {
              label: 'Lines',
              value: <span className="tabular-nums">{r.lines.length}</span>,
            },
          ]}
          columns={3}
        />
        {r.dispatch && (
          <InlineNotice tone="info" role="status">
            Dispatched {r.dispatch.at} by {r.dispatch.actor.displayName}.
          </InlineNotice>
        )}
        {r.receipt && (
          <InlineNotice tone="success" role="status">
            Received {r.receipt.at} by {r.receipt.actor.displayName}.
          </InlineNotice>
        )}
        {r.cancellation && (
          <InlineNotice tone="neutral" role="status">
            Draft cancelled {r.cancellation.at} by {r.cancellation.actor.displayName}.
          </InlineNotice>
        )}
        {r.status === 'inTransit' && (
          <InlineNotice tone="warning" role="status">
            All dispatched quantities remain unavailable in transit. Current source stock may have
            changed; the full destination obligation remains until accepted receipt.
          </InlineNotice>
        )}
        {r.status === 'draft' && (
          <InlineNotice tone="info" role="status">
            This Draft holds no stock and creates no transit.
          </InlineNotice>
        )}
        <SimpleDataTable
          caption="Transfer lines"
          rows={r.lines}
          rowId={(l) => l.lineId}
          empty="No lines on this transfer."
          columns={[
            {
              id: 'product',
              header: 'Product',
              cell: (l) => (
                <div className="grid gap-1">
                  <span>
                    {l.product.sku} — {l.product.name}
                  </span>
                  <Link className={recordLink} to={`/app/products/${l.product.productId}`}>
                    Current product metadata
                  </Link>
                </div>
              ),
            },
            {
              id: 'qty',
              header: 'Quantity',
              align: 'right',
              variant: 'numeric',
              cell: (l) => (
                <>
                  {l.quantity} {l.product.unit}
                </>
              ),
            },
            {
              id: 'transit',
              header: 'Unresolved transit',
              align: 'right',
              variant: 'numeric',
              cell: (l) => (
                <>
                  {l.transit} {l.product.unit}
                </>
              ),
            },
            {
              id: 'source',
              header: 'Source allocations',
              cell: (l) => (
                <ul className="grid gap-1">
                  {l.sourceAllocations.map((a) => (
                    <li key={a.allocationId}>
                      {a.quantity} {l.product.unit} from {a.bin.code}{' '}
                      <Link
                        className={recordLink}
                        to={`/app/warehouses/${a.bin.warehouseId}/bins/${a.bin.binId}`}
                      >
                        Bin
                      </Link>
                    </li>
                  ))}
                </ul>
              ),
            },
            {
              id: 'dest',
              header: 'Destination placements',
              cell: (l) =>
                l.destinationPlacements.length === 0 ? (
                  '—'
                ) : (
                  <ul className="grid gap-1">
                    {l.destinationPlacements.map((p) => (
                      <li key={p.placementId}>
                        {p.quantity} {l.product.unit} to {p.bin.code}{' '}
                        <Link
                          className={recordLink}
                          to={`/app/warehouses/${p.bin.warehouseId}/bins/${p.bin.binId}`}
                        >
                          Bin
                        </Link>
                      </li>
                    ))}
                  </ul>
                ),
            },
          ]}
        />
      </div>
    </SectionCard>
  );
}
