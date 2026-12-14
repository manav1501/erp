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
import { SectionCard } from '../../../components/ui/card';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { DetailPageShell } from '../../../components/layout/DetailPageShell';
import { DefinitionList } from '../../../components/ui/definition-list';
import { SimpleDataTable } from '../../../components/tables/SimpleDataTable';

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
    <DetailPageShell
      title={row?.reference ?? 'Posted shipment'}
      description="Immutable accepted shipment. Current master metadata may have changed or been archived."
      status={row ? <StatusBadge label="shipped" className="capitalize" /> : undefined}
      actions={
        <Button asChild variant="outline" size="compact">
          <Link to="/app/shipments?view=history">
            <ArrowLeft className="size-4" aria-hidden />
            Posted shipment history
          </Link>
        </Button>
      }
    >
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
          <SectionCard title="Shipment details">
            <DefinitionList
              items={[
                {
                  label: 'Source sales order',
                  value: (
                    <Link
                      className="font-medium no-underline hover:underline"
                      to={`/app/sales-orders/${row.salesOrderId}`}
                    >
                      {row.salesOrderReference}
                    </Link>
                  ),
                },
                {
                  label: 'Recorded customer',
                  value: `${row.customer.businessName} · ${row.customer.contactName} · ${row.customer.email} · ${row.customer.phone}`,
                },
                {
                  label: 'Recorded destination',
                  value: [
                    row.shippingAddress.recipient,
                    row.shippingAddress.line1,
                    row.shippingAddress.line2,
                    row.shippingAddress.city,
                    row.shippingAddress.region,
                    row.shippingAddress.postalCode,
                    row.shippingAddress.country,
                  ]
                    .filter(Boolean)
                    .join(', '),
                },
                {
                  label: 'Recorded fulfillment warehouse',
                  value: `${row.warehouse.code} — ${row.warehouse.name}`,
                },
                {
                  label: 'Posted',
                  value: `${row.postedAt} by ${row.createdBy.displayName}`,
                },
                {
                  label: 'Tracking reference',
                  value: row.trackingReference ?? 'None supplied',
                },
              ]}
            />
          </SectionCard>

          <SectionCard title="Recorded shipment lines">
            <SimpleDataTable
              caption="Shipment lines and bin allocations"
              rows={row.lines}
              rowId={(line) => line.lineId}
              empty="No lines recorded."
              columns={[
                {
                  id: 'product',
                  header: 'Product',
                  cell: (line) => (
                    <div className="grid gap-1">
                      <span>
                        {line.product.sku} — {line.product.name}
                      </span>
                      <Button asChild variant="link" size="compact" className="w-fit">
                        <Link to={`/app/products/${line.product.productId}`}>Current product</Link>
                      </Button>
                    </div>
                  ),
                },
                {
                  id: 'quantity',
                  header: 'Shipped',
                  align: 'right',
                  variant: 'numeric',
                  cell: (line) => `${line.quantity} ${line.product.unit}`,
                },
                {
                  id: 'price',
                  header: 'Unit price',
                  align: 'right',
                  variant: 'numeric',
                  cell: (line) => formatMoney(line.unitPriceMinor, row.currency),
                },
                {
                  id: 'allocations',
                  header: 'Allocations',
                  cell: (line) => (
                    <ul className="grid gap-1">
                      {line.allocations.map((a) => (
                        <li key={a.allocationId} className="text-[length:var(--sr-type-small-size)]">
                          {a.quantity} {line.product.unit} from {a.bin.code} {a.bin.name}.{' '}
                          <Link
                            className="font-medium no-underline hover:underline"
                            to={`/app/inventory?${new URLSearchParams({
                              productId: line.product.productId,
                              warehouseId: row.warehouse.warehouseId,
                              binId: a.bin.binId,
                              state: 'all',
                            })}`}
                          >
                            Current stock
                          </Link>{' '}
                          ·{' '}
                          <Link
                            className="font-medium no-underline hover:underline"
                            to={`/app/warehouses/${row.warehouse.warehouseId}/bins/${a.bin.binId}`}
                          >
                            Current bin
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ),
                },
              ]}
            />
          </SectionCard>

          <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            <Link className="font-medium no-underline hover:underline" to={`/app/customers/${row.customer.partyId}`}>
              Current customer
            </Link>{' '}
            ·{' '}
            <Link className="font-medium no-underline hover:underline" to={`/app/warehouses/${row.warehouse.warehouseId}`}>
              Current warehouse
            </Link>{' '}
            ·{' '}
            <Link
              className="font-medium no-underline hover:underline"
              to={`/app/sales-orders/${row.salesOrderId}/pick-list`}
            >
              Recorded pick list
            </Link>
          </p>
          <OperationHistoryPanel operationId={row.operationId} />
        </>
      )}
    </DetailPageShell>
  );
}