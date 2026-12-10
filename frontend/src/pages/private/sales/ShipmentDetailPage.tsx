import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { RequestProblem } from '../../../lib/api/transport';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { formatMoney } from '../../../lib/formatters';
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
    <section className="surface stack">
      <h1>{row?.reference ?? 'Posted shipment'}</h1>
      <Link to="/app/shipments?view=history">Posted shipment history</Link>
      {query.isPending && (
        <p role="status">
          {query.isPaused ? 'Reconnect to load the shipment.' : 'Loading shipment…'}
        </p>
      )}
      {query.isError && (
        <p role="alert">
          {row
            ? 'Refresh failed; the recorded shipment is still shown.'
            : query.error instanceof RequestProblem
              ? query.error.problem.detail
              : 'The shipment is unavailable.'}
          <button
            onClick={() => {
              void query.refetch();
            }}
          >
            Retry shipment
          </button>
        </p>
      )}
      {row && (
        <>
          <p>
            This is an immutable accepted shipment. Current master metadata may have changed or been
            archived.
          </p>
          <dl>
            <dt>Source sales order</dt>
            <dd>
              <Link to={`/app/sales-orders/${row.salesOrderId}`}>{row.salesOrderReference}</Link>
            </dd>
            <dt>Recorded customer</dt>
            <dd>
              {row.customer.businessName} · {row.customer.contactName} · {row.customer.email} ·{' '}
              {row.customer.phone}
            </dd>
            <dt>Recorded destination</dt>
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
            <dt>Recorded fulfillment warehouse</dt>
            <dd>
              {row.warehouse.code} — {row.warehouse.name}
            </dd>
            <dt>Posted</dt>
            <dd>
              {row.postedAt} by {row.createdBy.displayName}
            </dd>
            <dt>Tracking reference (recorded plain text)</dt>
            <dd>{row.trackingReference ?? 'None supplied'}</dd>
          </dl>
          {row.lines.map((line) => (
            <section key={line.lineId}>
              <h2>
                {line.product.sku} — {line.product.name}
              </h2>
              <p>
                Shipped {line.quantity} {line.product.unit} at recorded unit price{' '}
                {formatMoney(line.unitPriceMinor, row.currency)}.
              </p>
              <ul>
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
              <Link to={`/app/products/${line.product.productId}`}>Current product</Link>
            </section>
          ))}
          <p>
            <Link to={`/app/customers/${row.customer.partyId}`}>Current customer</Link> ·{' '}
            <Link to={`/app/warehouses/${row.warehouse.warehouseId}`}>Current warehouse</Link> ·{' '}
            <Link to={`/app/sales-orders/${row.salesOrderId}/pick-list`}>Recorded pick list</Link>
          </p>
          <OperationHistoryPanel operationId={row.operationId} />
        </>
      )}
    </section>
  );
}
