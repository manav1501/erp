import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { SOFacts } from '../../../features/sales/SOFacts';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
export function SalesDetailPage() {
  const { salesOrderId } = useParams();
  const access = useAccess(),
    api = useCatalogApi();
  const [page, setPage] = useState(1),
    [operation, setOperation] = useState<string | null>(null);
  const order = useQuery({
    queryKey: ['sales-order', access.epoch, salesOrderId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getSalesOrder(salesOrderId!, signal),
  });
  const events = useQuery({
    queryKey: ['sales-events', access.epoch, salesOrderId, page],
    enabled: access.phase === 'private' && order.isSuccess,
    queryFn: ({ signal }) =>
      api.listSalesEvents(salesOrderId!, new URLSearchParams({ page: String(page) }), signal),
  });
  const row = order.data?.data;
  if (!row)
    return (
      <section className="surface">
        <h1>Sales order</h1>
        <p role={order.isError ? 'alert' : 'status'}>
          {order.isPaused
            ? 'Reconnect to load the sales order.'
            : order.isError
              ? 'The sales order is unavailable.'
              : 'Loading sales order…'}
        </p>
        <button
          onClick={() => {
            void order.refetch();
          }}
        >
          Retry
        </button>
        <Link to="/app/sales-orders">Sales orders</Link>
      </section>
    );
  return (
    <section className="surface stack">
      <h1>
        {row.reference} · {row.status}
      </h1>
      <Link to="/app/sales-orders">Sales orders</Link>
      {order.isError && <p role="alert">The last loaded record is shown; refresh failed.</p>}
      <button
        onClick={() => {
          void order.refetch();
        }}
      >
        Refresh current order
      </button>
      <SOFacts order={row} />
      {row.status === 'draft' && (
        <p>
          <Link to={`/app/sales-orders/${row.id}/edit`}>Edit Draft</Link> ·{' '}
          <Link to={`/app/sales-orders/${row.id}/confirm`}>Review confirmation</Link>
        </p>
      )}
      {['draft', 'confirmed', 'picked'].includes(row.status) && (
        <Link to={`/app/sales-orders/${row.id}/cancel`}>Review whole-order cancellation</Link>
      )}
      {row.confirmed && (
        <Link to={`/app/sales-orders/${row.id}/pick-list`}>Recorded pick list / preparation</Link>
      )}
      {row.picked && (
        <p>
          Picked {row.picked.at} by {row.picked.actor.displayName}.
        </p>
      )}
      {row.status === 'picked' && (
        <Link to={`/app/sales-orders/${row.id}/ship`}>Review full shipment</Link>
      )}
      {row.shipmentId && <Link to={`/app/shipments/${row.shipmentId}`}>Recorded shipment</Link>}
      <Link to={`/app/shipments?view=history&salesOrderId=${row.id}`}>
        Shipment history for this order
      </Link>
      <section className="stack">
        <h2>Recorded timeline</h2>
        {events.isPending && <p role="status">Loading timeline…</p>}
        {events.isError && (
          <p role="alert">
            {events.data
              ? 'Last loaded events are shown; refresh failed.'
              : 'Timeline unavailable.'}
            <button
              onClick={() => {
                void events.refetch();
              }}
            >
              Retry timeline
            </button>
          </p>
        )}
        {events.data && (
          <>
            <ol>
              {events.data.data.map((e) => (
                <li key={e.id}>
                  {e.eventType} · revision {e.sourceRevision} · {e.createdAt} ·{' '}
                  {e.createdBy.displayName} · reservation effect {e.reservationEffect}
                  {e.allocations.length > 0 && (
                    <span> · {e.allocations.length} recorded allocations</span>
                  )}
                  {e.operationId && (
                    <button onClick={() => setOperation(e.operationId)}>
                      Read accepted operation
                    </button>
                  )}
                </li>
              ))}
            </ol>
            {events.data.data.length === 0 && <p>No events on this page.</p>}
            <p>
              Page {page} · {events.data.meta.page?.totalRows} events
            </p>
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
              Previous events
            </button>
            <button
              disabled={!events.data.meta.page?.hasNext}
              onClick={() => setPage((p) => p + 1)}
            >
              Next events
            </button>
          </>
        )}
      </section>
      {operation && <OperationHistoryPanel operationId={operation} />}
    </section>
  );
}
