import type { StockCount } from '@stockroom/contracts';
import { Link } from 'react-router-dom';
export function CountFacts({ record: r }: { record: StockCount }) {
  return (
    <div className="stack">
      <p>
        {r.reference} · {r.status} · source revision {r.revision}
      </p>
      <p>
        Recorded location: {r.warehouse.code} — {r.warehouse.name} / {r.bin.code} {r.bin.name}.{' '}
        <Link to={`/app/warehouses/${r.warehouse.warehouseId}`}>Current warehouse metadata</Link> ·{' '}
        <Link to={`/app/warehouses/${r.warehouse.warehouseId}/bins/${r.bin.binId}`}>
          Current bin metadata
        </Link>
      </p>
      <p>
        Initial capture {r.initialCapturedAt}. Current recorded capture {r.capturedAt}, generation{' '}
        {r.snapshotGeneration}. Recorded facts retain their original labels and units when current
        records change or are archived.
      </p>
      {r.eligibility && (
        <p role={r.eligibility.fresh ? 'status' : 'alert'}>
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
        </p>
      )}
      <div className="table-scroll">
        <table>
          <caption>Entire fixed count — recorded physical observations</caption>
          <thead>
            <tr>
              <th>Recorded product / unit</th>
              <th>Initial on hand / reserved</th>
              <th>Generation on hand / reserved</th>
              <th>Counted</th>
              <th>Signed variance</th>
              <th>Snapshot identity / revision</th>
            </tr>
          </thead>
          <tbody>
            {r.lines.map((l) => (
              <tr key={l.lineId}>
                <th scope="row">
                  {l.product.sku} — {l.product.name} ({l.product.unit})
                  <p>
                    <Link to={`/app/products/${l.product.productId}`}>
                      Current product metadata
                    </Link>{' '}
                    ·{' '}
                    <Link
                      to={`/app/inventory?${new URLSearchParams({ warehouseId: r.warehouse.warehouseId, binId: r.bin.binId, productId: l.product.productId, state: 'all' })}`}
                    >
                      Current stock
                    </Link>
                  </p>
                </th>
                <td>
                  {l.initialSnapshot.onHand} / {l.initialSnapshot.reserved}
                </td>
                <td>
                  {l.snapshot.onHand} / {l.snapshot.reserved}
                </td>
                <td>{l.counted === null ? 'Unentered' : l.counted}</td>
                <td>
                  {l.variance === null
                    ? 'Unentered'
                    : l.variance > 0
                      ? `+${l.variance}`
                      : l.variance}
                </td>
                <td>
                  {l.snapshot.balanceId} / {l.snapshot.revision}
                  {r.eligibility?.staleLineIds.includes(l.lineId) && <p>Stale baseline</p>}
                  {r.eligibility?.floorLineIds.includes(l.lineId) && (
                    <p>Below current reservations</p>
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
        <p>
          Reviewed {r.review.at} by {r.review.actor.displayName}; saved revision{' '}
          {r.review.reviewedRevision}, generation {r.review.generation}.
        </p>
      )}
      {r.posted && (
        <p>
          Posted {r.posted.at} by {r.posted.actor.displayName}.{' '}
          {r.lines.every((l) => l.variance === 0)
            ? 'This zero-variance completion created no physical movement. Its accepted operation and freshness changes remain recorded.'
            : 'Each nonzero line has its own immutable signed adjustment movement.'}
        </p>
      )}
      {r.cancelled && (
        <p>
          Cancelled {r.cancelled.at} by {r.cancelled.actor.displayName}. This abandoned an unposted
          count; it did not reverse stock or delete durable zero balances.
        </p>
      )}
      {r.status === 'posted' && (
        <p>
          Posted facts cannot be edited, recounted or cancelled. A later correction requires a new
          physical count and review.
        </p>
      )}
    </div>
  );
}
