import type { StockCount } from '@stockroom/contracts';
import { Link } from 'react-router-dom';
import { Badge, StatusBadge } from '../../components/ui/badge';
import { SectionCard } from '../../components/ui/card';
import { InlineNotice } from '../../components/feedback/InlineNotice';

const recordLink = 'font-medium no-underline hover:underline';
const th =
  'border-b border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] text-left font-medium text-[var(--sr-color-foreground-muted)]';
const td =
  'border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] align-top';

export function countStatusLabel(status: string) {
  if (status === 'draft') return 'Draft';
  if (status === 'reviewed') return 'Reviewed';
  if (status === 'posted') return 'Posted';
  if (status === 'cancelled') return 'Cancelled';
  return status;
}

export function CountFacts({ record: r }: { record: StockCount }) {
  return (
    <SectionCard
      title="Recorded count"
      description={
        <span className="inline-flex flex-wrap items-center gap-2">
          <span className="font-medium text-[var(--sr-color-foreground)]">{r.reference}</span>
          <StatusBadge label={countStatusLabel(r.status)} />
          <span>source revision {r.revision}</span>
        </span>
      }
    >
      <div className="stack">
        <p>
          Recorded location: {r.warehouse.code} — {r.warehouse.name} / {r.bin.code} {r.bin.name}.{' '}
          <Link className={recordLink} to={`/app/warehouses/${r.warehouse.warehouseId}`}>
            Current warehouse metadata
          </Link>{' '}
          ·{' '}
          <Link
            className={recordLink}
            to={`/app/warehouses/${r.warehouse.warehouseId}/bins/${r.bin.binId}`}
          >
            Current bin metadata
          </Link>
        </p>
        <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          Initial capture {r.initialCapturedAt}. Current recorded capture {r.capturedAt}, generation{' '}
          {r.snapshotGeneration}. Recorded facts retain their original labels and units when current
          records change or are archived.
        </p>
        {r.eligibility && (
          <InlineNotice tone={r.eligibility.fresh ? 'success' : 'warning'} role={r.eligibility.fresh ? 'status' : 'alert'}>
            {r.eligibility.fresh
              ? 'The last observation matched the recorded stock baseline.'
              : 'The stock baseline is stale. Explicitly recount the whole scope and re-enter physical observations.'}{' '}
            {r.eligibility.complete
              ? 'Every quantity is entered.'
              : 'Some quantities remain unentered.'}{' '}
            {r.eligibility.postable
              ? 'The saved review is currently eligible for posting.'
              : 'This observation is not postable.'}{' '}
            Eligibility is an observation and does not freeze stock.
          </InlineNotice>
        )}
        <div
          className="overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)]"
          role="region"
          aria-label="Entire fixed count — recorded physical observations"
          tabIndex={0}
        >
          <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
            <caption className="sr-only">Entire fixed count — recorded physical observations</caption>
            <thead>
              <tr>
                <th className={th} scope="col">
                  Recorded product / unit
                </th>
                <th className={th} scope="col">
                  Initial on hand / reserved
                </th>
                <th className={th} scope="col">
                  Generation on hand / reserved
                </th>
                <th className={th} scope="col">
                  Counted
                </th>
                <th className={th} scope="col">
                  Signed variance
                </th>
                <th className={th} scope="col">
                  Snapshot identity / revision
                </th>
              </tr>
            </thead>
            <tbody>
              {r.lines.map((l) => (
                <tr key={l.lineId} className="hover:bg-[var(--sr-color-selection)]/60">
                  <th className={td} scope="row">
                    {l.product.sku} — {l.product.name} ({l.product.unit})
                    <p className="mt-1 font-normal">
                      <Link className={recordLink} to={`/app/products/${l.product.productId}`}>
                        Current product metadata
                      </Link>{' '}
                      ·{' '}
                      <Link
                        className={recordLink}
                        to={`/app/inventory?${new URLSearchParams({ warehouseId: r.warehouse.warehouseId, binId: r.bin.binId, productId: l.product.productId, state: 'all' })}`}
                      >
                        Current stock
                      </Link>
                    </p>
                  </th>
                  <td className={td}>
                    {l.initialSnapshot.onHand} / {l.initialSnapshot.reserved}
                  </td>
                  <td className={td}>
                    {l.snapshot.onHand} / {l.snapshot.reserved}
                  </td>
                  <td className={td}>
                    {l.counted === null ? (
                      <span className="text-[var(--sr-color-foreground-muted)]">Unentered</span>
                    ) : (
                      l.counted
                    )}
                  </td>
                  <td className={td}>
                    {l.variance === null ? (
                      <span className="text-[var(--sr-color-foreground-muted)]">Unentered</span>
                    ) : (
                      <span
                        className={
                          l.variance > 0
                            ? 'font-medium text-[var(--sr-color-success-foreground)]'
                            : l.variance < 0
                              ? 'font-medium text-[var(--sr-color-danger-foreground)]'
                              : undefined
                        }
                      >
                        {l.variance > 0 ? `+${l.variance}` : l.variance}
                      </span>
                    )}
                  </td>
                  <td className={td}>
                    {l.snapshot.balanceId} / {l.snapshot.revision}
                    {r.eligibility?.staleLineIds.includes(l.lineId) && (
                      <p className="mt-1">
                        <Badge tone="warning">Stale baseline</Badge>
                      </p>
                    )}
                    {r.eligibility?.floorLineIds.includes(l.lineId) && (
                      <p className="mt-1">
                        <Badge tone="danger">Below current reservations</Badge>
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Saved adjustment reason: {r.reason ?? 'None'}. Any nonzero line requires a reason, even when
          positive and negative variances sum to zero.
        </p>
        {r.review && (
          <InlineNotice tone="info" role="status">
            Reviewed {r.review.at} by {r.review.actor.displayName}; saved revision{' '}
            {r.review.reviewedRevision}, generation {r.review.generation}.
          </InlineNotice>
        )}
        {r.posted && (
          <InlineNotice tone="success" role="status">
            Posted {r.posted.at} by {r.posted.actor.displayName}.{' '}
            {r.lines.every((l) => l.variance === 0)
              ? 'This zero-variance completion created no physical movement. Its accepted operation and freshness changes remain recorded.'
              : 'Each nonzero line has its own immutable signed adjustment movement.'}
          </InlineNotice>
        )}
        {r.cancelled && (
          <InlineNotice tone="neutral" role="status">
            Cancelled {r.cancelled.at} by {r.cancelled.actor.displayName}. This abandoned an unposted
            count; it did not reverse stock or delete durable zero balances.
          </InlineNotice>
        )}
        {r.status === 'posted' && (
          <InlineNotice tone="info" role="status">
            Posted facts cannot be edited, recounted or cancelled. A later correction requires a new
            physical count and review.
          </InlineNotice>
        )}
      </div>
    </SectionCard>
  );
}
