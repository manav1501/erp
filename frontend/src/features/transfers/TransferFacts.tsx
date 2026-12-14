import { Link } from 'react-router-dom';
import type { Transfer } from '@stockroom/contracts';
import { StatusBadge } from '../../components/ui/badge';
import { SectionCard } from '../../components/ui/card';
import { InlineNotice } from '../../components/feedback/InlineNotice';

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
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-1">
            <dt className="text-[length:var(--sr-type-label-size)] text-[var(--sr-color-foreground-muted)]">
              Recorded source warehouse
            </dt>
            <dd>
              {r.sourceWarehouse.code} — {r.sourceWarehouse.name}{' '}
              <Link className={recordLink} to={`/app/warehouses/${r.sourceWarehouse.warehouseId}`}>
                Current source
              </Link>
            </dd>
          </div>
          <div className="grid gap-1">
            <dt className="text-[length:var(--sr-type-label-size)] text-[var(--sr-color-foreground-muted)]">
              Recorded destination warehouse
            </dt>
            <dd>
              {r.destinationWarehouse.code} — {r.destinationWarehouse.name}{' '}
              <Link
                className={recordLink}
                to={`/app/warehouses/${r.destinationWarehouse.warehouseId}`}
              >
                Current destination
              </Link>
            </dd>
          </div>
        </dl>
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
        {r.lines.map((l) => (
          <article
            key={l.lineId}
            className="grid gap-2 rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] p-4"
          >
            <h3 className="text-[length:var(--sr-type-section-size)] font-semibold tracking-[var(--sr-tracking-heading)]">
              {l.product.sku} — {l.product.name}
            </h3>
            <p className="text-[length:var(--sr-type-small-size)]">
              Full quantity {l.quantity} {l.product.unit}. Recorded unresolved transit: {l.transit}{' '}
              {l.product.unit}.
            </p>
            <Link className={recordLink} to={`/app/products/${l.product.productId}`}>
              Current product metadata
            </Link>
            <h4 className="text-[length:var(--sr-type-label-size)] font-semibold">
              Recorded source allocations
            </h4>
            <ul className="grid gap-2">
              {l.sourceAllocations.map((a) => (
                <li
                  key={a.allocationId}
                  className="rounded-[var(--sr-radius-sm)] bg-[var(--sr-color-surface-muted)] px-3 py-2 text-[length:var(--sr-type-small-size)]"
                >
                  {a.quantity} {l.product.unit} from {a.bin.code} {a.bin.name}.{' '}
                  <Link
                    className={recordLink}
                    to={`/app/warehouses/${a.bin.warehouseId}/bins/${a.bin.binId}`}
                  >
                    Current bin
                  </Link>{' '}
                  ·{' '}
                  <Link
                    className={recordLink}
                    to={`/app/inventory?${new URLSearchParams({ productId: l.product.productId, warehouseId: a.bin.warehouseId, binId: a.bin.binId, state: 'all' })}`}
                  >
                    Current stock
                  </Link>
                </li>
              ))}
            </ul>
            {l.destinationPlacements.length > 0 && (
              <>
                <h4 className="text-[length:var(--sr-type-label-size)] font-semibold">
                  Recorded destination placements
                </h4>
                <ul className="grid gap-2">
                  {l.destinationPlacements.map((p) => (
                    <li
                      key={p.placementId}
                      className="rounded-[var(--sr-radius-sm)] bg-[var(--sr-color-surface-muted)] px-3 py-2 text-[length:var(--sr-type-small-size)]"
                    >
                      {p.quantity} {l.product.unit} to {p.bin.code} {p.bin.name}.{' '}
                      <Link
                        className={recordLink}
                        to={`/app/warehouses/${p.bin.warehouseId}/bins/${p.bin.binId}`}
                      >
                        Current bin
                      </Link>{' '}
                      ·{' '}
                      <Link
                        className={recordLink}
                        to={`/app/inventory?${new URLSearchParams({ productId: l.product.productId, warehouseId: p.bin.warehouseId, binId: p.bin.binId, state: 'all' })}`}
                      >
                        Current stock
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </article>
        ))}
      </div>
    </SectionCard>
  );
}
