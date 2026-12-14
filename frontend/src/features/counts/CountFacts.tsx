import type { StockCount } from '@stockroom/contracts';
import { Link } from 'react-router-dom';
import { Badge, StatusBadge } from '../../components/ui/badge';
import { SectionCard } from '../../components/ui/card';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { DefinitionList } from '../../components/ui/definition-list';
import { SimpleDataTable } from '../../components/tables/SimpleDataTable';

const recordLink = 'font-medium no-underline hover:underline';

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
        <DefinitionList
          items={[
            {
              label: 'Recorded location',
              value: (
                <>
                  {r.warehouse.code} — {r.warehouse.name} / {r.bin.code} {r.bin.name}.{' '}
                  <Link className={recordLink} to={`/app/warehouses/${r.warehouse.warehouseId}`}>
                    Current warehouse
                  </Link>{' '}
                  ·{' '}
                  <Link
                    className={recordLink}
                    to={`/app/warehouses/${r.warehouse.warehouseId}/bins/${r.bin.binId}`}
                  >
                    Current bin
                  </Link>
                </>
              ),
              className: 'sm:col-span-2',
            },
            {
              label: 'Initial capture',
              value: r.initialCapturedAt,
            },
            {
              label: 'Current capture / generation',
              value: (
                <>
                  {r.capturedAt} / {r.snapshotGeneration}
                </>
              ),
            },
            {
              label: 'Lines',
              value: <span className="tabular-nums">{r.lines.length}</span>,
            },
            {
              label: 'Adjustment reason',
              value: r.reason ?? 'None',
            },
          ]}
        />
        <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          Recorded facts retain their original labels and units when current records change or are
          archived.
        </p>
        {r.eligibility && (
          <InlineNotice
            tone={r.eligibility.fresh ? 'success' : 'warning'}
            role={r.eligibility.fresh ? 'status' : 'alert'}
          >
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
        <SimpleDataTable
          caption="Entire fixed count — recorded physical observations"
          rows={r.lines}
          rowId={(l) => l.lineId}
          empty="No count lines."
          columns={[
            {
              id: 'product',
              header: 'Recorded product / unit',
              cell: (l) => (
                <div className="grid gap-1">
                  <span>
                    {l.product.sku} — {l.product.name} ({l.product.unit})
                  </span>
                  <p>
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
                </div>
              ),
            },
            {
              id: 'initial',
              header: 'Initial on hand / reserved',
              align: 'right',
              variant: 'numeric',
              cell: (l) => (
                <>
                  {l.initialSnapshot.onHand} / {l.initialSnapshot.reserved}
                </>
              ),
            },
            {
              id: 'generation',
              header: 'Generation on hand / reserved',
              align: 'right',
              variant: 'numeric',
              cell: (l) => (
                <>
                  {l.snapshot.onHand} / {l.snapshot.reserved}
                </>
              ),
            },
            {
              id: 'counted',
              header: 'Counted',
              align: 'right',
              variant: 'numeric',
              cell: (l) =>
                l.counted === null ? (
                  <span className="text-[var(--sr-color-foreground-muted)]">Unentered</span>
                ) : (
                  l.counted
                ),
            },
            {
              id: 'variance',
              header: 'Signed variance',
              align: 'right',
              variant: 'numeric',
              cell: (l) =>
                l.variance === null ? (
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
                ),
            },
            {
              id: 'snapshot',
              header: 'Snapshot identity / revision',
              variant: 'mono',
              cell: (l) => (
                <div className="grid gap-1">
                  <span>
                    {l.snapshot.balanceId} / {l.snapshot.revision}
                  </span>
                  {r.eligibility?.staleLineIds.includes(l.lineId) && (
                    <Badge tone="warning">Stale baseline</Badge>
                  )}
                  {r.eligibility?.floorLineIds.includes(l.lineId) && (
                    <Badge tone="danger">Below current reservations</Badge>
                  )}
                </div>
              ),
            },
          ]}
        />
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
