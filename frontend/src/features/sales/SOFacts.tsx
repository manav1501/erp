import { Link } from 'react-router-dom';
import type { SO } from '@stockroom/contracts';
import { formatMoney } from '../../lib/formatters';
export function SOFacts({ order }: { order: SO }) {
  const address = order.shippingAddress;
  return (
    <div className="stack">
      <dl>
        <dt>Recorded customer</dt>
        <dd>
          {order.customer.businessName} · {order.customer.email ?? 'No email'} ·{' '}
          {order.customer.phone ?? 'No phone'}
        </dd>
        <dt>Recorded shipping destination</dt>
        <dd>
          {address
            ? [
                address.recipient,
                address.line1,
                address.line2,
                address.city,
                address.region,
                address.postalCode,
                address.country,
              ]
                .filter(Boolean)
                .join(', ')
            : 'No saved shipping address. Edit the Draft before confirmation.'}
        </dd>
        <dt>Recorded fulfillment warehouse / ship date</dt>
        <dd>
          {order.warehouse.code} · {order.warehouse.name} · {order.shipDate}
        </dd>
        <dt>Currency / total</dt>
        <dd>{formatMoney(order.totalAmountMinor, order.currency)}</dd>
      </dl>
      <p>
        <Link to={`/app/customers/${order.customer.partyId}`}>Current customer</Link> ·{' '}
        <Link to={`/app/warehouses/${order.warehouse.warehouseId}`}>Current warehouse</Link>
      </p>
      <div className="overflow-auto" role="region" aria-label="Recorded sales lines" tabIndex={0}>
        <table>
          <caption>Recorded sales lines</caption>
          <thead>
            <tr>
              <th>Product / unit</th>
              <th>Quantity</th>
              <th>Unit price</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((l) => (
              <tr key={l.lineId}>
                <td>
                  {l.product.sku} — {l.product.name} ({l.product.unit}){' '}
                  <Link to={`/app/products/${l.product.productId}`}>Current product</Link>
                </td>
                <td>{l.quantity}</td>
                <td>{formatMoney(l.unitPriceMinor, order.currency)}</td>
                <td>{formatMoney(l.lineAmountMinor, order.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {order.confirmed && (
        <p>
          Confirmed {order.confirmed.at} by {order.confirmed.actor.displayName}.
        </p>
      )}
      {order.cancellation && (
        <p>
          Cancelled {order.cancellation.action.at} by {order.cancellation.action.actor.displayName}.
          The recorded allocation history is retained.
        </p>
      )}
      {order.status === 'draft' && <p>Saving a Draft reserves no stock.</p>}
      {order.allocations.length > 0 && (
        <div className="overflow-auto" role="region" aria-label="Recorded commitments" tabIndex={0}>
          <table>
            <caption>
              Recorded bin allocations{' '}
              {order.status === 'cancelled'
                ? '(released)'
                : order.status === 'shipped'
                  ? '(consumed)'
                  : '(committed)'}
            </caption>
            <thead>
              <tr>
                <th>Product</th>
                <th>Recorded bin</th>
                <th>Quantity</th>
              </tr>
            </thead>
            <tbody>
              {order.allocations.map((a) => (
                <tr key={a.allocationId}>
                  <td>{order.lines.find((l) => l.lineId === a.salesOrderLineId)?.product.sku}</td>
                  <td>
                    {a.bin.code}{' '}
                    <Link to={`/app/warehouses/${a.bin.warehouseId}/bins/${a.bin.binId}`}>
                      Current bin
                    </Link>
                  </td>
                  <td>{a.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
