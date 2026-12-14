import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { StatusBadge } from '../../../components/ui/badge';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { RequestProblem } from '../../../lib/api/transport';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { formatMoney } from '../../../lib/formatters';
import { Button } from '../../../components/ui/button';
import { Card, SectionCard } from '../../../components/ui/card';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

export function ShipmentDetailPage() {
  const { shipmentId } = useParams();
  const access = useAccess(),
    api = useCatalogApi();
  const query = useQuery({
    queryKey: ['shipment', access.epoch, shipmentId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getShipment(shipmentId!, signal),
  });
  const row = query.data?.data;
  return (
    <SectionCard className="sr-enter">
      <div className="stack">
        <PageHeader
          title={
            <span className="inline-flex flex-wrap items-center gap-2">
              {row?.reference ?? 'Posted shipment'}
              {row && <StatusBadge label="shipped" className="capitalize" />}
            </span>
          }
          actions={
            <Button asChild variant="outline" size="compact">
              <Link to="/app/shipments?view=history">
                <ArrowLeft className="size-4" aria-hidden />
                Posted shipment history
              </Link>
            </Button>
          }
        />
        {query.isPending && (
          <InlineNotice tone="info">
            {query.isPaused ? 'Reconnect to load the shipment.' : 'Loading shipment…'}
          </InlineNotice>
        )}
        {query.isError && (
          <InlineNotice tone="danger">
            {row
              ? 'Refresh failed; the recorded shipment is still shown.'
              : query.error instanceof RequestProblem
                ? query.error.problem.detail
                : 'The shipment is unavailable.'}{' '}
            <Button
              type="button"
              variant="outline"
              size="compact"
              onClick={() => {
                void query.refetch();
              }}
            >
              Retry shipment
            </Button>
          </InlineNotice>
        )}
        {row && (
          <>
            <p>
              This is an immutable accepted shipment. Current master metadata may have changed or been
              archived.
            </p>
            <dl className="grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Source sales order
                </dt>
                <dd>
                  <Link to={`/app/sales-orders/${row.salesOrderId}`}>{row.salesOrderReference}</Link>
                </dd>
              </div>
              <div>
                <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Recorded customer
                </dt>
                <dd>
                  {row.customer.businessName} · {row.customer.contactName} · {row.customer.email} ·{' '}
                  {row.customer.phone}
                </dd>
              </div>
              <div>
                <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Recorded destination
                </dt>
                <dd>
                  {[
                    row.shippingAddress.recipient,
                    row.shippingAddress.line1,
                    row.shippingAddress.line2,
                    row.shippingAddress.city,
                    row.shippingAddress.region,
                    row.shippingAddress.postalCode,
                    row.shippingAddress.country,
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </dd>
              </div>
              <div>
                <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Recorded fulfillment warehouse
                </dt>
                <dd>
                  {row.warehouse.code} — {row.warehouse.name}
                </dd>
              </div>
              <div>
                <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Posted
                </dt>
                <dd>
                  {row.postedAt} by {row.createdBy.displayName}
                </dd>
              </div>
              <div>
                <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Tracking reference (recorded plain text)
                </dt>
                <dd>{row.trackingReference ?? 'None supplied'}</dd>
              </div>
            </dl>
            {row.lines.map((line) => (
              <Card key={line.lineId} className="p-[var(--sr-space-4)] stack">
                <h2>
                  {line.product.sku} — {line.product.name}
                </h2>
                <p>
                  Shipped {line.quantity} {line.product.unit} at recorded unit price{' '}
                  {formatMoney(line.unitPriceMinor, row.currency)}.
                </p>
                <ul className="grid gap-1">
                  {line.allocations.map((a) => (
                    <li key={a.allocationId}>
                      {a.quantity} {line.product.unit} from recorded bin {a.bin.code} {a.bin.name}.{' '}
                      <Link
                        to={`/app/inventory?${new URLSearchParams({ productId: line.product.productId, warehouseId: row.warehouse.warehouseId, binId: a.bin.binId, state: 'all' })}`}
                      >
                        Current stock
                      </Link>{' '}
                      ·{' '}
                      <Link to={`/app/warehouses/${row.warehouse.warehouseId}/bins/${a.bin.binId}`}>
                        Current bin
                      </Link>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="link" size="compact">
                  <Link to={`/app/products/${line.product.productId}`}>Current product</Link>
                </Button>
              </Card>
            ))}
            <p>
              <Link to={`/app/customers/${row.customer.partyId}`}>Current customer</Link> ·{' '}
              <Link to={`/app/warehouses/${row.warehouse.warehouseId}`}>Current warehouse</Link> ·{' '}
              <Link to={`/app/sales-orders/${row.salesOrderId}/pick-list`}>Recorded pick list</Link>
            </p>
            <OperationHistoryPanel operationId={row.operationId} />
          </>
        )}
      </div>
    </SectionCard>
  );
}
