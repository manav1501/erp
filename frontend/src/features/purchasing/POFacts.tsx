import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { PO } from '@stockroom/contracts';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { StatusBadge } from '../../components/ui/badge';
import { formatMoney } from '../../lib/formatters';

const PURCHASE_STATUS_LABELS: Record<string, string> = {
  draft: 'Draft',
  issued: 'Issued',
  partiallyReceived: 'Partially received',
  received: 'Received',
  cancelled: 'Cancelled',
  closed: 'Closed',
};

/** Human label for a purchase-order lifecycle status. Badge tone follows this text. */
export function purchaseStatusLabel(status: string) {
  return PURCHASE_STATUS_LABELS[status] ?? status;
}

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-1">
      <dt className="text-[length:var(--sr-type-label-size)] font-medium text-[var(--sr-color-foreground-muted)]">
        {term}
      </dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

const head =
  'border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] text-left font-medium text-[var(--sr-color-foreground-muted)]';
const cell =
  'px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] align-middle';

export function POFacts({ order, links = true }: { order: PO; links?: boolean }) {
  const address = order.supplierAddress;
  return (
    <div className="grid gap-[var(--sr-space-4)]">
      <dl className="grid gap-4 sm:grid-cols-2">
        <Fact term="Reference">
          <span className="font-medium">{order.reference}</span>
        </Fact>
        <Fact term="Status">
          <StatusBadge label={purchaseStatusLabel(order.status)} />
        </Fact>
        <Fact term="Recorded supplier">
          {order.supplier.businessName}
          {order.supplier.contactName ? ` — ${order.supplier.contactName}` : ''}
        </Fact>
        <Fact term="Recorded supplier contact">
          {order.supplier.email ?? 'No email'} · {order.supplier.phone ?? 'No phone'}
        </Fact>
        <Fact term="Recorded supplier address">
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
        </Fact>
        <Fact term="Recorded receiving warehouse">
          {order.warehouse.code} — {order.warehouse.name}
        </Fact>
        <Fact term="Expected date">{order.expectedDate}</Fact>
        <Fact term="Currency / total">
          <span className="tabular-nums">{formatMoney(order.totalAmountMinor, order.currency)}</span>
        </Fact>
      </dl>
      {order.status === 'draft' && (
        <InlineNotice tone="info">
          Planned work: saving this Draft adds no incoming supply or physical stock.
        </InlineNotice>
      )}
      {order.status === 'cancelled' && (
        <InlineNotice tone="neutral">
          The original ordered quantities were cancelled before any receipt. Received, closed and
          open receivable remain zero.
        </InlineNotice>
      )}
      <div
        className="overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)]"
        role="region"
        aria-label="Recorded purchase lines"
        tabIndex={0}
      >
        <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
          <caption className="border-b border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-[var(--sr-table-cell-padding-inline)] py-2 text-left font-medium caption-top">
            Recorded purchase lines and current source progress
          </caption>
          <thead className="bg-[var(--sr-color-surface-muted)]">
            <tr>
              <th scope="col" className={head}>
                Product / unit
              </th>
              <th scope="col" className={`${head} text-right`}>
                Ordered
              </th>
              <th scope="col" className={`${head} text-right`}>
                Received
              </th>
              <th scope="col" className={`${head} text-right`}>
                Closed remainder
              </th>
              <th scope="col" className={`${head} text-right`}>
                Open receivable
              </th>
              <th scope="col" className={`${head} text-right`}>
                Unit cost
              </th>
              <th scope="col" className={`${head} text-right`}>
                Line amount
              </th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((line, index) => (
              <tr
                key={line.lineId}
                className={
                  index % 2 === 1
                    ? 'border-b border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)]/40 last:border-0'
                    : 'border-b border-[var(--sr-color-border-subtle)] last:border-0'
                }
              >
                <td className={cell}>
                  {line.product.sku} — {line.product.name} ({line.product.unit})
                  {links && (
                    <>
                      {' '}
                      <Link to={`/app/products/${line.product.productId}`}>Current product</Link>
                    </>
                  )}
                </td>
                <td className={`${cell} text-right tabular-nums`}>{line.ordered}</td>
                <td className={`${cell} text-right tabular-nums`}>{line.received}</td>
                <td className={`${cell} text-right tabular-nums`}>{line.closedRemainder}</td>
                <td className={`${cell} text-right tabular-nums`}>{line.openReceivable}</td>
                <td className={`${cell} text-right tabular-nums`}>
                  {formatMoney(line.unitCostMinor, order.currency)}
                </td>
                <td className={`${cell} text-right tabular-nums`}>
                  {formatMoney(line.lineAmountMinor, order.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {(order.issued || order.cancelled || order.closure) && (
        <div className="grid gap-1 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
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
        </div>
      )}
      {links && (
        <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          Current metadata: <Link to={`/app/suppliers/${order.supplier.partyId}`}>Supplier</Link> ·{' '}
          <Link to={`/app/warehouses/${order.warehouse.warehouseId}`}>Warehouse</Link>. These
          records may have changed or been archived; the recorded facts above remain unchanged.
        </p>
      )}
    </div>
  );
}
