import { Link } from 'react-router-dom';
import type { PO } from '@stockroom/contracts';
import { formatMoney } from '../../lib/formatters';

export function POFacts({ order, links = true }: { order: PO; links?: boolean }) {
  const address = order.supplierAddress;
  return (
    <div className="stack">
      <dl>
        <dt>Reference / status</dt>
        <dd>
          {order.reference} · {order.status}
        </dd>
        <dt>Recorded supplier</dt>
        <dd>
          {order.supplier.businessName}
          {order.supplier.contactName ? ` — ${order.supplier.contactName}` : ''}
        </dd>
        <dt>Recorded supplier contact</dt>
        <dd>
          {order.supplier.email ?? 'No email'} · {order.supplier.phone ?? 'No phone'}
        </dd>
        <dt>Recorded supplier address</dt>
        <dd>
          {address
            ? [
                address.label,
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
            : 'No address selected'}
        </dd>
        <dt>Recorded receiving warehouse</dt>
        <dd>
          {order.warehouse.code} — {order.warehouse.name}
        </dd>
        <dt>Expected date</dt>
        <dd>{order.expectedDate}</dd>
        <dt>Currency / total</dt>
        <dd>{formatMoney(order.totalAmountMinor, order.currency)}</dd>
      </dl>
      {order.status === 'draft' && (
        <p>Planned work: saving this Draft adds no incoming supply or physical stock.</p>
      )}
      {order.status === 'cancelled' && (
        <p>
          The original ordered quantities were cancelled before any receipt. Received, closed and
          open receivable remain zero.
        </p>
      )}
      <div
        className="overflow-auto"
        role="region"
        aria-label="Recorded purchase lines"
        tabIndex={0}
      >
        <table>
          <caption>Recorded purchase lines and current source progress</caption>
          <thead>
            <tr>
              <th scope="col">Product / unit</th>
              <th scope="col">Ordered</th>
              <th scope="col">Received</th>
              <th scope="col">Closed remainder</th>
              <th scope="col">Open receivable</th>
              <th scope="col">Unit cost</th>
              <th scope="col">Line amount</th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((line) => (
              <tr key={line.lineId}>
                <td>
                  {line.product.sku} — {line.product.name} ({line.product.unit})
                  {links && (
                    <>
                      {' '}
                      <Link to={`/app/products/${line.product.productId}`}>Current product</Link>
                    </>
                  )}
                </td>
                <td>{line.ordered}</td>
                <td>{line.received}</td>
                <td>{line.closedRemainder}</td>
                <td>{line.openReceivable}</td>
                <td>{formatMoney(line.unitCostMinor, order.currency)}</td>
                <td>{formatMoney(line.lineAmountMinor, order.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {order.issued && (
        <p>
          Issued {order.issued.at} by {order.issued.actor.displayName}.
        </p>
      )}
      {order.cancelled && (
        <p>
          Cancelled {order.cancelled.at} by {order.cancelled.actor.displayName}.
        </p>
      )}
      {order.closure && (
        <p>
          Remainder closed {order.closure.action.at} by {order.closure.action.actor.displayName}.
          Reason: {order.closure.reason}
        </p>
      )}
      {links && (
        <p>
          Current metadata: <Link to={`/app/suppliers/${order.supplier.partyId}`}>Supplier</Link> ·{' '}
          <Link to={`/app/warehouses/${order.warehouse.warehouseId}`}>Warehouse</Link>. These
          records may have changed or been archived; the recorded facts above remain unchanged.
        </p>
      )}
    </div>
  );
}
