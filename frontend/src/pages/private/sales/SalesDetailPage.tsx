import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Ban,
  CheckCircle2,
  ClipboardList,
  Package,
  Pencil,
  RefreshCw,
  Truck,
} from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { SOFacts } from '../../../features/sales/SOFacts';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { Button } from '../../../components/ui/button';
import { Card, SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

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
      <SectionCard className="sr-enter">
        <PageHeader title="Sales order" />
        <InlineNotice tone={order.isError ? 'danger' : 'info'}>
          {order.isPaused
            ? 'Reconnect to load the sales order.'
            : order.isError
              ? 'The sales order is unavailable.'
              : 'Loading sales order…'}
        </InlineNotice>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              void order.refetch();
            }}
          >
            Retry
          </Button>
          <Button asChild variant="outline">
            <Link to="/app/sales-orders">
              <ArrowLeft className="size-4" aria-hidden />
              Sales orders
            </Link>
          </Button>
        </div>
      </SectionCard>
    );
  return (
    <SectionCard className="sr-enter">
      <div className="stack">
        <PageHeader
          title={
            <span className="inline-flex flex-wrap items-center gap-2">
              {row.reference}
              <StatusBadge label={row.status} className="capitalize" />
            </span>
          }
          actions={
            <>
              <Button
                type="button"
                variant="outline"
                size="compact"
                onClick={() => {
                  void order.refetch();
                }}
              >
                <RefreshCw className="size-4" aria-hidden />
                Refresh current order
              </Button>
              <Button asChild variant="outline" size="compact">
                <Link to="/app/sales-orders">
                  <ArrowLeft className="size-4" aria-hidden />
                  Sales orders
                </Link>
              </Button>
            </>
          }
        />
        {order.isError && (
          <InlineNotice tone="danger">The last loaded record is shown; refresh failed.</InlineNotice>
        )}
        <SOFacts order={row} />
        <div className="flex flex-wrap gap-2">
          {row.status === 'draft' && (
            <>
              <Button asChild variant="outline">
                <Link to={`/app/sales-orders/${row.id}/edit`}>
                  <Pencil className="size-4" aria-hidden />
                  Edit Draft
                </Link>
              </Button>
              <Button asChild>
                <Link to={`/app/sales-orders/${row.id}/confirm`}>
                  <CheckCircle2 className="size-4" aria-hidden />
                  Review confirmation
                </Link>
              </Button>
            </>
          )}
          {['draft', 'confirmed', 'picked'].includes(row.status) && (
            <Button asChild variant="destructive">
              <Link to={`/app/sales-orders/${row.id}/cancel`}>
                <Ban className="size-4" aria-hidden />
                Review whole-order cancellation
              </Link>
            </Button>
          )}
          {row.confirmed && (
            <Button asChild variant="secondary">
              <Link to={`/app/sales-orders/${row.id}/pick-list`}>
                <ClipboardList className="size-4" aria-hidden />
                Recorded pick list / preparation
              </Link>
            </Button>
          )}
          {row.status === 'picked' && (
            <Button asChild>
              <Link to={`/app/sales-orders/${row.id}/ship`}>
                <Truck className="size-4" aria-hidden />
                Review full shipment
              </Link>
            </Button>
          )}
          {row.shipmentId && (
            <Button asChild variant="outline">
              <Link to={`/app/shipments/${row.shipmentId}`}>
                <Package className="size-4" aria-hidden />
                Recorded shipment
              </Link>
            </Button>
          )}
          <Button asChild variant="link" size="compact">
            <Link to={`/app/shipments?view=history&salesOrderId=${row.id}`}>
              Shipment history for this order
            </Link>
          </Button>
        </div>
        {row.picked && (
          <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            Picked {row.picked.at} by {row.picked.actor.displayName}.
          </p>
        )}
        <Card className="p-[var(--sr-space-4)] stack">
          <h2>Recorded timeline</h2>
          {events.isPending && <InlineNotice tone="info">Loading timeline…</InlineNotice>}
          {events.isError && (
            <InlineNotice tone="danger">
              {events.data ? 'Last loaded events are shown; refresh failed.' : 'Timeline unavailable.'}{' '}
              <Button
                type="button"
                variant="outline"
                size="compact"
                onClick={() => {
                  void events.refetch();
                }}
              >
                Retry timeline
              </Button>
            </InlineNotice>
          )}
          {events.data && (
            <>
              <ol className="grid gap-2">
                {events.data.data.map((e) => (
                  <li key={e.id}>
                    {e.eventType} · revision {e.sourceRevision} · {e.createdAt} ·{' '}
                    {e.createdBy.displayName} · reservation effect {e.reservationEffect}
                    {e.allocations.length > 0 && (
                      <span> · {e.allocations.length} recorded allocations</span>
                    )}
                    {e.operationId && (
                      <Button
                        type="button"
                        variant="outline"
                        size="compact"
                        className="ml-2"
                        onClick={() => setOperation(e.operationId)}
                      >
                        Read accepted operation
                      </Button>
                    )}
                  </li>
                ))}
              </ol>
              {events.data.data.length === 0 && <p>No events on this page.</p>}
              <p>
                Page {page} · {events.data.meta.page?.totalRows} events
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous events
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={!events.data.meta.page?.hasNext}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next events
                </Button>
              </div>
            </>
          )}
        </Card>
        {operation && <OperationHistoryPanel operationId={operation} />}
      </div>
    </SectionCard>
  );
}
