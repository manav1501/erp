import { Link } from 'react-router-dom';
import type { SO } from '@stockroom/contracts';
import { formatMoney } from '../../lib/formatters';
import { StatusBadge } from '../../components/ui/badge';

const th =
  'border-b border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] text-left font-medium text-[var(--sr-color-foreground-muted)]';
const td =
  'border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] align-middle';

export function SOFacts({ order }: { order: SO }) {
  const address = order.shippingAddress;
  return (
    <div className="grid gap-[var(--sr-space-4)]">
      <StatusBadge label={order.status} className="capitalize w-fit" />
      <dl className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1">
          <dt className="text-[length:var(--sr-type-label-size)] font-medium text-[var(--sr-color-foreground-muted)]">
            Recorded customer
          </dt>
          <dd>
            {order.customer.businessName} · {order.customer.email ?? 'No email'} ·{' '}
            {order.customer.phone ?? 'No phone'}
          </dd>
        </div>
        <div className="grid gap-1">
          <dt className="text-[length:var(--sr-type-label-size)] font-medium text-[var(--sr-color-foreground-muted)]">
            Recorded shipping destination
          </dt>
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
        </div>
        <div className="grid gap-1">
          <dt className="text-[length:var(--sr-type-label-size)] font-medium text-[var(--sr-color-foreground-muted)]">
            Recorded fulfillment warehouse / ship date
          </dt>
          <dd>
            {order.warehouse.code} · {order.warehouse.name} · {order.shipDate}
          </dd>
        </div>
        <div className="grid gap-1">
          <dt className="text-[length:var(--sr-type-label-size)] font-medium text-[var(--sr-color-foreground-muted)]">
            Currency / total
          </dt>
          <dd className="font-medium tabular-nums">
            {formatMoney(order.totalAmountMinor, order.currency)}
          </dd>
        </div>
      </dl>
      <p>
        <Link to={`/app/customers/${order.customer.partyId}`}>Current customer</Link> ·{' '}
        <Link to={`/app/warehouses/${order.warehouse.warehouseId}`}>Current warehouse</Link>
      </p>
      <div
        className="overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)]"
        role="region"
        aria-label="Recorded sales lines"
        tabIndex={0}
      >
        <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
          <caption className="border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-2 text-left font-medium">
            Recorded sales lines
          </caption>
          <thead>
            <tr>
              <th className={th}>Product / unit</th>
              <th className={th}>Quantity</th>
              <th className={th}>Unit price</th>
              <th className={th}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((l) => (
              <tr key={l.lineId} className="last:[&_td]:border-b-0">
                <td className={td}>
                  {l.product.sku} — {l.product.name} ({l.product.unit}){' '}
                  <Link to={`/app/products/${l.product.productId}`}>Current product</Link>
                </td>
                <td className={`${td} tabular-nums`}>{l.quantity}</td>
                <td className={`${td} tabular-nums`}>
                  {formatMoney(l.unitPriceMinor, order.currency)}
                </td>
                <td className={`${td} tabular-nums`}>
                  {formatMoney(l.lineAmountMinor, order.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {order.confirmed && (
        <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          Confirmed {order.confirmed.at} by {order.confirmed.actor.displayName}.
        </p>
      )}
      {order.cancellation && (
        <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          Cancelled {order.cancellation.action.at} by {order.cancellation.action.actor.displayName}.
          The recorded allocation history is retained.
        </p>
      )}
      {order.status === 'draft' && (
        <p className="rounded-[var(--sr-radius-md)] border border-[var(--sr-color-neutral-border)] bg-[var(--sr-color-neutral-surface)] px-3 py-2 text-[length:var(--sr-type-small-size)]">
          Saving a Draft reserves no stock.
        </p>
      )}
      {order.allocations.length > 0 && (
        <div
          className="overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)]"
          role="region"
          aria-label="Recorded commitments"
          tabIndex={0}
        >
          <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
            <caption className="border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-2 text-left font-medium">
              Recorded bin allocations{' '}
              {order.status === 'cancelled'
                ? '(released)'
                : order.status === 'shipped'
                  ? '(consumed)'
                  : '(committed)'}
            </caption>
            <thead>
              <tr>
                <th className={th}>Product</th>
                <th className={th}>Recorded bin</th>
                <th className={th}>Quantity</th>
              </tr>
            </thead>
            <tbody>
              {order.allocations.map((a) => (
                <tr key={a.allocationId} className="last:[&_td]:border-b-0">
                  <td className={td}>
                    {order.lines.find((l) => l.lineId === a.salesOrderLineId)?.product.sku}
                  </td>
                  <td className={td}>
                    {a.bin.code}{' '}
                    <Link to={`/app/warehouses/${a.bin.warehouseId}/bins/${a.bin.binId}`}>
                      Current bin
                    </Link>
                  </td>
                  <td className={`${td} tabular-nums`}>{a.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
