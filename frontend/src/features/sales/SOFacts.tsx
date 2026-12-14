import { Link } from 'react-router-dom';
import type { SO } from '@stockroom/contracts';
import { SimpleDataTable } from '../../components/tables/SimpleDataTable';
import { formatMoney } from '../../lib/formatters';

export function SOFacts({ order }: { order: SO }) {
  const address = order.shippingAddress;
  return (
    <div className="grid gap-[var(--sr-space-4)]">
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
      <SimpleDataTable
        caption="Recorded sales lines"
        rows={order.lines}
        rowId={(l) => l.lineId}
        empty="No sales lines recorded."
        columns={[
          {
            id: 'product',
            header: 'Product / unit',
            cell: (l) => (
              <>
                {l.product.sku} — {l.product.name} ({l.product.unit}){' '}
                <Link to={`/app/products/${l.product.productId}`}>Current product</Link>
              </>
            ),
          },
          {
            id: 'qty',
            header: 'Quantity',
            align: 'right',
            variant: 'numeric',
            cell: (l) => l.quantity,
          },
          {
            id: 'price',
            header: 'Unit price',
            align: 'right',
            variant: 'numeric',
            cell: (l) => formatMoney(l.unitPriceMinor, order.currency),
          },
          {
            id: 'amount',
            header: 'Amount',
            align: 'right',
            variant: 'numeric',
            cell: (l) => formatMoney(l.lineAmountMinor, order.currency),
          },
        ]}
      />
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
        <SimpleDataTable
          caption={`Recorded bin allocations ${
            order.status === 'cancelled'
              ? '(released)'
              : order.status === 'shipped'
                ? '(consumed)'
                : '(committed)'
          }`}
          rows={order.allocations}
          rowId={(a) => a.allocationId}
          empty="No allocations."
          columns={[
            {
              id: 'product',
              header: 'Product',
              cell: (a) =>
                order.lines.find((l) => l.lineId === a.salesOrderLineId)?.product.sku ?? '—',
            },
            {
              id: 'bin',
              header: 'Recorded bin',
              cell: (a) => (
                <>
                  {a.bin.code}{' '}
                  <Link to={`/app/warehouses/${a.bin.warehouseId}/bins/${a.bin.binId}`}>
                    Current bin
                  </Link>
                </>
              ),
            },
            {
              id: 'qty',
              header: 'Quantity',
              align: 'right',
              variant: 'numeric',
              cell: (a) => a.quantity,
            },
          ]}
        />
      )}
    </div>
  );
}
