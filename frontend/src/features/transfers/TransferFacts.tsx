import { Link } from 'react-router-dom';
import type { Transfer } from '@stockroom/contracts';
export function TransferFacts({ transfer: r }: { transfer: Transfer }) {
  return (
    <div className="stack">
      <p>
        {r.reference} · {r.status} · revision {r.revision}
      </p>
      <dl>
        <dt>Recorded source warehouse</dt>
        <dd>
          {r.sourceWarehouse.code} — {r.sourceWarehouse.name}{' '}
          <Link to={`/app/warehouses/${r.sourceWarehouse.warehouseId}`}>Current source</Link>
        </dd>
        <dt>Recorded destination warehouse</dt>
        <dd>
          {r.destinationWarehouse.code} — {r.destinationWarehouse.name}{' '}
          <Link to={`/app/warehouses/${r.destinationWarehouse.warehouseId}`}>
            Current destination
          </Link>
        </dd>
      </dl>
      {r.dispatch && (
        <p>
          Dispatched {r.dispatch.at} by {r.dispatch.actor.displayName}.
        </p>
      )}
      {r.receipt && (
        <p>
          Received {r.receipt.at} by {r.receipt.actor.displayName}.
        </p>
      )}
      {r.cancellation && (
        <p>
          Draft cancelled {r.cancellation.at} by {r.cancellation.actor.displayName}.
        </p>
      )}
      {r.status === 'inTransit' && (
        <p>
          All dispatched quantities remain unavailable in transit. Current source stock may have
          changed; the full destination obligation remains until accepted receipt.
        </p>
      )}
      {r.status === 'draft' && <p>This Draft holds no stock and creates no transit.</p>}
      {r.lines.map((l) => (
        <section key={l.lineId}>
          <h2>
            {l.product.sku} — {l.product.name}
          </h2>
          <p>
            Full quantity {l.quantity} {l.product.unit}. Recorded unresolved transit: {l.transit}{' '}
            {l.product.unit}.
          </p>
          <Link to={`/app/products/${l.product.productId}`}>Current product metadata</Link>
          <h3>Recorded source allocations</h3>
          <ul>
            {l.sourceAllocations.map((a) => (
              <li key={a.allocationId}>
                {a.quantity} {l.product.unit} from {a.bin.code} {a.bin.name}.{' '}
                <Link to={`/app/warehouses/${a.bin.warehouseId}/bins/${a.bin.binId}`}>
                  Current bin
                </Link>{' '}
                ·{' '}
                <Link
                  to={`/app/inventory?${new URLSearchParams({ productId: l.product.productId, warehouseId: a.bin.warehouseId, binId: a.bin.binId, state: 'all' })}`}
                >
                  Current stock
                </Link>
              </li>
            ))}
          </ul>
          {l.destinationPlacements.length > 0 && (
            <>
              <h3>Recorded destination placements</h3>
              <ul>
                {l.destinationPlacements.map((p) => (
                  <li key={p.placementId}>
                    {p.quantity} {l.product.unit} to {p.bin.code} {p.bin.name}.{' '}
                    <Link to={`/app/warehouses/${p.bin.warehouseId}/bins/${p.bin.binId}`}>
                      Current bin
                    </Link>{' '}
                    ·{' '}
                    <Link
                      to={`/app/inventory?${new URLSearchParams({ productId: l.product.productId, warehouseId: p.bin.warehouseId, binId: p.bin.binId, state: 'all' })}`}
                    >
                      Current stock
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      ))}
    </div>
  );
}
