import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Ban,
  CheckCircle2,
  ClipboardList,
  ListOrdered,
  Package,
  Pencil,
  RefreshCw,
  Truck,
  Wallet,
} from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { SOFacts } from '../../../features/sales/SOFacts';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { DetailPageShell } from '../../../components/layout/DetailPageShell';
import { KpiCard } from '../../../components/ui/kpi-card';
import { SimpleDataTable } from '../../../components/tables/SimpleDataTable';
import { formatMoney } from '../../../lib/formatters';

export function SalesDetailPage() {
  const { salesOrderId } = useParams();
  const access = useAccess(),
    api = useCatalogApi();
  const [page, setPage] = useState(1),
    [shipmentPage, setShipmentPage] = useState(1);
  const [operation, setOperation] = useState<string | null>(null);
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
  const shipments = useQuery({
    queryKey: ['sales-order-shipments', access.epoch, salesOrderId, shipmentPage],
    enabled: access.phase === 'private' && order.isSuccess,
    queryFn: ({ signal }) =>
      api.listShipments(
        new URLSearchParams({
          view: 'history',
          salesOrderId: salesOrderId!,
          page: String(shipmentPage),
        }),
        signal,
      ),
  });
  const row = order.data?.data;
  if (!row)
    return (
      <DetailPageShell title="Sales order">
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
      </DetailPageShell>
    );

  const qtyTotal = row.lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <DetailPageShell
      title={row.reference}
      status={<StatusBadge label={row.status} className="capitalize" />}
      kpis={
        <>
          <KpiCard label="Product lines" value={String(row.lines.length)} icon={ListOrdered} />
          <KpiCard label="Quantity total" value={String(qtyTotal)} icon={Package} />
          <KpiCard
            label="Order total"
            value={formatMoney(row.totalAmountMinor, row.currency)}
            icon={Wallet}
            footnote={row.currency.code}
          />
          <KpiCard
            label="Posted shipments"
            value={
              shipments.data?.meta.page?.totalRows != null
                ? String(shipments.data.meta.page.totalRows)
                : shipments.isPending
                  ? '…'
                  : '—'
            }
            icon={Truck}
          />
        </>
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
            Refresh
          </Button>
          <Button asChild variant="outline" size="compact">
            <Link to="/app/sales-orders">
              <ArrowLeft className="size-4" aria-hidden />
              Sales orders
            </Link>
          </Button>
          {row.status === 'draft' && (
            <Button asChild variant="outline" size="compact">
              <Link to={`/app/sales-orders/${row.id}/edit`}>
                <Pencil className="size-4" aria-hidden />
                Edit Draft
              </Link>
            </Button>
          )}
          {row.status === 'draft' && (
            <Button asChild size="compact">
              <Link to={`/app/sales-orders/${row.id}/confirm`}>
                <CheckCircle2 className="size-4" aria-hidden />
                Review confirmation
              </Link>
            </Button>
          )}
          {['draft', 'confirmed', 'picked'].includes(row.status) && (
            <Button asChild variant="destructive" size="compact">
              <Link to={`/app/sales-orders/${row.id}/cancel`}>
                <Ban className="size-4" aria-hidden />
                Review cancellation
              </Link>
            </Button>
          )}
          {row.confirmed && (
            <Button asChild variant="secondary" size="compact">
              <Link to={`/app/sales-orders/${row.id}/pick-list`}>
                <ClipboardList className="size-4" aria-hidden />
                Pick list
              </Link>
            </Button>
          )}
          {row.status === 'picked' && (
            <Button asChild size="compact">
              <Link to={`/app/sales-orders/${row.id}/ship`}>
                <Truck className="size-4" aria-hidden />
                Review shipment
              </Link>
            </Button>
          )}
          {row.shipmentId && (
            <Button asChild variant="outline" size="compact">
              <Link to={`/app/shipments/${row.shipmentId}`}>
                <Package className="size-4" aria-hidden />
                Recorded shipment
              </Link>
            </Button>
          )}
        </>
      }
    >
      {order.isError && (
        <InlineNotice tone="danger">The last loaded record is shown; refresh failed.</InlineNotice>
      )}

      <SectionCard title="Recorded facts">
        <SOFacts order={row} />
      </SectionCard>

      {row.picked && (
        <InlineNotice tone="info">
          Picked {row.picked.at} by {row.picked.actor.displayName}.
        </InlineNotice>
      )}

      <SectionCard title="Shipment history">
        {shipments.isPending && <InlineNotice tone="info">Loading shipments…</InlineNotice>}
        {shipments.isError && (
          <InlineNotice tone="danger">Shipment history could not be loaded.</InlineNotice>
        )}
        {shipments.data && (
          <SimpleDataTable
            caption="Shipments for this sales order"
            rows={shipments.data.data}
            rowId={(sh) => sh.id}
            empty="No posted shipments for this order yet."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (sh) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/shipments/${sh.id}`}>
                    {sh.reference}
                  </Link>
                ),
              },
              { id: 'warehouse', header: 'Warehouse', cell: (sh) => sh.warehouse.code },
              { id: 'tracking', header: 'Tracking', cell: (sh) => sh.trackingReference ?? '—' },
              { id: 'posted', header: 'Posted', cell: (sh) => sh.postedAt },
            ]}
            footer={
              (shipments.data.meta.page?.totalPages ?? 0) > 1 ? (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={shipmentPage <= 1}
                    onClick={() => setShipmentPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={!shipments.data.meta.page?.hasNext}
                    onClick={() => setShipmentPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              ) : null
            }
          />
        )}
      </SectionCard>

      <SectionCard title="Recorded timeline">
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
          <SimpleDataTable
            caption="Sales order events"
            rows={events.data.data}
            rowId={(e) => e.id}
            empty="No events on this page."
            columns={[
              { id: 'type', header: 'Event', cell: (e) => e.eventType },
              {
                id: 'revision',
                header: 'Revision',
                align: 'right',
                variant: 'numeric',
                cell: (e) => e.sourceRevision,
              },
              { id: 'at', header: 'Recorded', cell: (e) => e.createdAt },
              { id: 'actor', header: 'Actor', cell: (e) => e.createdBy.displayName },
              {
                id: 'effect',
                header: 'Reservation effect',
                cell: (e) => e.reservationEffect,
              },
              {
                id: 'allocations',
                header: 'Allocations',
                align: 'right',
                variant: 'numeric',
                cell: (e) => e.allocations.length,
              },
              {
                id: 'operation',
                header: 'Operation',
                cell: (e) =>
                  e.operationId ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="compact"
                      onClick={() => setOperation(e.operationId)}
                    >
                      View
                    </Button>
                  ) : (
                    '—'
                  ),
              },
            ]}
            footer={
              <>
                <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Page {page} · {events.data.meta.page?.totalRows} events
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Previous events
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={!events.data.meta.page?.hasNext}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next events
                  </Button>
                </div>
              </>
            }
          />
        )}
      </SectionCard>

      {operation && <OperationHistoryPanel operationId={operation} />}
    </DetailPageShell>
  );
}