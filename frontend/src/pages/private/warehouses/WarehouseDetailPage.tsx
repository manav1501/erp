import { BinsList } from './BinsList';
import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { ArchiveBlockers } from '../../../components/feedback/ArchiveBlockers';
import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ClipboardList, Pencil, Plus, ShoppingCart, Truck } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { StockContextSection } from '../../../features/inventory/StockContextSection';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { formatMoney } from '../../../lib/formatters';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { DetailPageShell } from '../../../components/layout/DetailPageShell';
import { DefinitionList } from '../../../components/ui/definition-list';
import { KpiCard } from '../../../components/ui/kpi-card';
import { SimpleDataTable } from '../../../components/tables/SimpleDataTable';

function paginationFooter(
  page: number,
  setPage: (fn: (p: number) => number) => void,
  meta: { totalPages?: number; hasNext?: boolean } | null | undefined,
) {
  if (!meta || (meta.totalPages ?? 0) <= 1) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        type="button"
        variant="outline"
        size="compact"
        disabled={page <= 1}
        onClick={() => setPage((p) => Math.max(1, p - 1))}
      >
        Previous
      </Button>
      <span className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
        Page {page} of {meta.totalPages}
      </span>
      <Button
        type="button"
        variant="outline"
        size="compact"
        disabled={!meta.hasNext}
        onClick={() => setPage((p) => p + 1)}
      >
        Next
      </Button>
    </div>
  );
}

function openOrderParams(warehouseId: string, kind: 'po' | 'so') {
  const p = new URLSearchParams({ warehouseId, pageSize: '1', page: '1' });
  if (kind === 'po') {
    p.append('status', 'issued');
    p.append('status', 'partiallyReceived');
  } else {
    p.append('status', 'draft');
    p.append('status', 'confirmed');
    p.append('status', 'picked');
  }
  return p;
}

export function WarehouseDetailPage() {
  const { warehouseId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const archiveButton = useRef<HTMLButtonElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [reviewedRevision, setReviewedRevision] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [poPage, setPoPage] = useState(1);
  const [receivablePage, setReceivablePage] = useState(1);
  const [receiptHistoryPage, setReceiptHistoryPage] = useState(1);
  const [soPage, setSoPage] = useState(1);
  const [shipmentPage, setShipmentPage] = useState(1);
  const [countPage, setCountPage] = useState(1);
  const [transferPage, setTransferPage] = useState(1);

  const warehouse = useQuery({
    queryKey: ['warehouse', access.epoch, warehouseId],
    enabled: Boolean(warehouseId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getWarehouse(warehouseId!, signal),
  });
  const preview = useQuery({
    queryKey: ['warehouse-archive-preview', access.epoch, warehouseId, reviewedRevision],
    enabled: access.phase === 'private' && archiveOpen && Boolean(warehouseId),
    queryFn: ({ signal }) => api.warehouseArchivePreview(warehouseId!, signal),
  });

  const wid = warehouseId ?? '';
  const enabled = Boolean(warehouseId) && access.phase === 'private' && warehouse.isSuccess;

  const lowStockKpi = useQuery({
    queryKey: ['warehouse-low-stock-kpi', access.epoch, wid],
    enabled,
    queryFn: ({ signal }) =>
      api.listLowStock(new URLSearchParams({ warehouseId: wid, pageSize: '1', page: '1' }), signal),
  });

  const openPoKpi = useQuery({
    queryKey: ['warehouse-open-po-kpi', access.epoch, wid],
    enabled,
    queryFn: ({ signal }) => api.listPurchaseOrders(openOrderParams(wid, 'po'), signal),
  });

  const openSoKpi = useQuery({
    queryKey: ['warehouse-open-so-kpi', access.epoch, wid],
    enabled,
    queryFn: ({ signal }) => api.listSalesOrders(openOrderParams(wid, 'so'), signal),
  });

  const purchaseOrders = useQuery({
    queryKey: ['warehouse-purchase-orders', access.epoch, wid, poPage],
    enabled,
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ warehouseId: wid, page: String(poPage) });
      return api.listPurchaseOrders(p, signal);
    },
  });

  const receivable = useQuery({
    queryKey: ['warehouse-receivable', access.epoch, wid, receivablePage],
    enabled,
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({
        view: 'receivable',
        warehouseId: wid,
        page: String(receivablePage),
      });
      return api.listReceivableOrders(p, signal);
    },
  });

  const receiptHistory = useQuery({
    queryKey: ['warehouse-receipt-history', access.epoch, wid, receiptHistoryPage],
    enabled,
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({
        view: 'history',
        warehouseId: wid,
        page: String(receiptHistoryPage),
      });
      return api.listReceipts(p, signal);
    },
  });

  const salesOrders = useQuery({
    queryKey: ['warehouse-sales-orders', access.epoch, wid, soPage],
    enabled,
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ warehouseId: wid, page: String(soPage) });
      return api.listSalesOrders(p, signal);
    },
  });

  const shipments = useQuery({
    queryKey: ['warehouse-shipments', access.epoch, wid, shipmentPage],
    enabled,
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({
        view: 'history',
        warehouseId: wid,
        page: String(shipmentPage),
      });
      return api.listShipments(p, signal);
    },
  });

  const counts = useQuery({
    queryKey: ['warehouse-counts', access.epoch, wid, countPage],
    enabled,
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ warehouseId: wid, page: String(countPage) });
      return api.listCounts(p, signal);
    },
  });

  const transfers = useQuery({
    queryKey: ['warehouse-transfers', access.epoch, wid, transferPage],
    enabled,
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ warehouseId: wid, page: String(transferPage) });
      return api.listTransfers(p, signal);
    },
  });

  const archive = useMasterMutation({
    key: `warehouse:archive:${warehouseId}`,
    label: 'Archive',
    path: `/app/warehouses/${warehouseId}`,
    mutationFn: async (token) => {
      return api.archiveWarehouse(warehouseId!, { expectedRevision: reviewedRevision! }, token);
    },
    onSuccess: () => {
      setArchiveOpen(false);
    },
    onError: (error) => {
      if (error instanceof RequestProblem) setMessage(error.problem.detail);
      else if (error instanceof DeliveryUnknown)
        setMessage('Archive could not be confirmed. Reload before retrying.');
      else setMessage('Archive failed.');
    },
  });

  if (warehouse.isPending) return <InlineNotice tone="info">Loading warehouse…</InlineNotice>;
  if (warehouse.isError || !warehouse.data)
    return <InlineNotice tone="danger">Warehouse could not be loaded.</InlineNotice>;
  const row = warehouse.data.data;

  return (
    <DetailPageShell
      title={`${row.code} — ${row.name}`}
      status={
        <StatusBadge
          label={
            row.status === 'active' ? 'Active' : row.status === 'archived' ? 'Archived' : row.status
          }
        />
      }
      kpis={
        <>
          <KpiCard
            label="Low-stock SKUs"
            value={
              lowStockKpi.data?.meta.page?.totalRows != null
                ? String(lowStockKpi.data.meta.page.totalRows)
                : lowStockKpi.isPending
                  ? '…'
                  : '—'
            }
            icon={AlertTriangle}
            href={`/app/reports/low-stock?warehouseId=${row.id}`}
          />
          <KpiCard
            label="Open purchase orders"
            value={
              openPoKpi.data?.meta.page?.totalRows != null
                ? String(openPoKpi.data.meta.page.totalRows)
                : openPoKpi.isPending
                  ? '…'
                  : '—'
            }
            icon={ShoppingCart}
            href={`/app/purchase-orders?warehouseId=${row.id}`}
          />
          <KpiCard
            label="Open sales orders"
            value={
              openSoKpi.data?.meta.page?.totalRows != null
                ? String(openSoKpi.data.meta.page.totalRows)
                : openSoKpi.isPending
                  ? '…'
                  : '—'
            }
            icon={Truck}
            href={`/app/sales-orders?warehouseId=${row.id}`}
          />
          <KpiCard
            label="Stock counts"
            value={
              counts.data?.meta.page?.totalRows != null
                ? String(counts.data.meta.page.totalRows)
                : counts.isPending
                  ? '…'
                  : '—'
            }
            icon={ClipboardList}
            href={`/app/counts?warehouseId=${row.id}`}
          />
        </>
      }
      actions={
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="compact">
            <Link to="/app/warehouses">
              <ArrowLeft className="size-4" aria-hidden />
              Back
            </Link>
          </Button>
          {row.status === 'active' && (
            <Button asChild variant="outline" size="compact">
              <Link to={`/app/warehouses/${row.id}/edit`}>
                <Pencil className="size-4" aria-hidden />
                Edit
              </Link>
            </Button>
          )}
          {row.status === 'active' && (
            <Button asChild size="compact">
              <Link to={`/app/warehouses/${row.id}/bins/new`}>
                <Plus className="size-4" aria-hidden />
                Add bin
              </Link>
            </Button>
          )}
          {row.status === 'active' && (
            <Button
              ref={archiveButton}
              type="button"
              variant="destructive"
              size="compact"
              onClick={() => {
                setReviewedRevision(row.revision);
                setArchiveOpen(true);
              }}
            >
              Archive
            </Button>
          )}
        </div>
      }
    >
      {message && <InlineNotice tone="danger">{message}</InlineNotice>}

      <SectionCard title="Warehouse details">
        <DefinitionList items={[{ label: 'Description', value: row.description ?? '—' }]} />
      </SectionCard>

      <BinsList warehouseId={row.id} />

      <SectionCard title="Stock context">
        <StockContextSection
          warehouseId={row.id}
          emptySetupHint="No active products or stock balances in this warehouse yet."
        />
      </SectionCard>

      <SectionCard title="Related purchase orders">
        {purchaseOrders.isPending && <InlineNotice tone="info">Loading purchase orders…</InlineNotice>}
        {purchaseOrders.isError && (
          <InlineNotice tone="danger">Purchase orders could not be loaded.</InlineNotice>
        )}
        {purchaseOrders.data && (
          <SimpleDataTable
            caption="Warehouse purchase orders"
            rows={purchaseOrders.data.data}
            rowId={(po) => po.id}
            empty="No purchase orders for this warehouse."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (po) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/purchase-orders/${po.id}`}>
                    {po.reference}
                  </Link>
                ),
              },
              { id: 'supplier', header: 'Supplier', cell: (po) => po.supplier.businessName },
              {
                id: 'status',
                header: 'Status',
                cell: (po) => <StatusBadge label={po.status} />,
              },
              { id: 'expected', header: 'Expected', cell: (po) => po.expectedDate },
              {
                id: 'open',
                header: 'Open receivable',
                align: 'right',
                variant: 'numeric',
                cell: (po) => po.openReceivableTotal,
              },
            ]}
            footer={paginationFooter(poPage, setPoPage, purchaseOrders.data.meta.page)}
          />
        )}
      </SectionCard>

      <SectionCard title="Receiving queue">
        {receivable.isPending && <InlineNotice tone="info">Loading receivable…</InlineNotice>}
        {receivable.isError && <InlineNotice tone="danger">Receiving queue could not be loaded.</InlineNotice>}
        {receivable.data && (
          <SimpleDataTable
            caption="Warehouse receivable orders"
            rows={receivable.data.data}
            rowId={(po) => po.id}
            empty="No open receivable at this warehouse."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (po) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/purchase-orders/${po.id}`}>
                    {po.reference}
                  </Link>
                ),
              },
              { id: 'supplier', header: 'Supplier', cell: (po) => po.supplier.businessName },
              {
                id: 'status',
                header: 'Status',
                cell: (po) => <StatusBadge label={po.status} />,
              },
              {
                id: 'open',
                header: 'Open receivable',
                align: 'right',
                variant: 'numeric',
                cell: (po) => po.openReceivableTotal,
              },
            ]}
            footer={paginationFooter(receivablePage, setReceivablePage, receivable.data.meta.page)}
          />
        )}
      </SectionCard>

      <SectionCard title="Posted receipt history">
        {receiptHistory.isPending && <InlineNotice tone="info">Loading receipt history…</InlineNotice>}
        {receiptHistory.isError && (
          <InlineNotice tone="danger">Receipt history could not be loaded.</InlineNotice>
        )}
        {receiptHistory.data && (
          <SimpleDataTable
            caption="Warehouse posted receipts"
            rows={receiptHistory.data.data}
            rowId={(r) => r.id}
            empty="No posted receipts for this warehouse."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (r) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/receipts/${r.id}`}>
                    {r.reference}
                  </Link>
                ),
              },
              {
                id: 'order',
                header: 'Order',
                cell: (r) => (
                  <Link
                    className="font-medium no-underline hover:underline"
                    to={`/app/purchase-orders/${r.purchaseOrderId}`}
                  >
                    {r.purchaseOrderReference}
                  </Link>
                ),
              },
              { id: 'supplier', header: 'Supplier', cell: (r) => r.supplier.businessName },
              { id: 'posted', header: 'Posted', cell: (r) => r.postedAt },
            ]}
            footer={paginationFooter(receiptHistoryPage, setReceiptHistoryPage, receiptHistory.data.meta.page)}
          />
        )}
      </SectionCard>

      <SectionCard title="Related sales orders">
        {salesOrders.isPending && <InlineNotice tone="info">Loading sales orders…</InlineNotice>}
        {salesOrders.isError && <InlineNotice tone="danger">Sales orders could not be loaded.</InlineNotice>}
        {salesOrders.data && (
          <SimpleDataTable
            caption="Warehouse sales orders"
            rows={salesOrders.data.data}
            rowId={(so) => so.id}
            empty="No sales orders for this warehouse."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (so) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/sales-orders/${so.id}`}>
                    {so.reference}
                  </Link>
                ),
              },
              { id: 'customer', header: 'Customer', cell: (so) => so.customer.businessName },
              {
                id: 'status',
                header: 'Status',
                cell: (so) => <StatusBadge label={so.status} />,
              },
              { id: 'shipDate', header: 'Ship date', cell: (so) => so.shipDate },
              {
                id: 'total',
                header: 'Total',
                align: 'right',
                variant: 'numeric',
                cell: (so) => formatMoney(so.totalAmountMinor, so.currency),
              },
            ]}
            footer={paginationFooter(soPage, setSoPage, salesOrders.data.meta.page)}
          />
        )}
      </SectionCard>

      <SectionCard title="Shipment history">
        {shipments.isPending && <InlineNotice tone="info">Loading shipments…</InlineNotice>}
        {shipments.isError && <InlineNotice tone="danger">Shipments could not be loaded.</InlineNotice>}
        {shipments.data && (
          <SimpleDataTable
            caption="Warehouse shipment history"
            rows={shipments.data.data}
            rowId={(sh) => sh.id}
            empty="No posted shipments from this warehouse."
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
              {
                id: 'order',
                header: 'Order',
                cell: (sh) => (
                  <Link
                    className="font-medium no-underline hover:underline"
                    to={`/app/sales-orders/${sh.salesOrderId}`}
                  >
                    {sh.salesOrderReference}
                  </Link>
                ),
              },
              { id: 'customer', header: 'Customer', cell: (sh) => sh.customer.businessName },
              { id: 'tracking', header: 'Tracking', cell: (sh) => sh.trackingReference ?? '—' },
              { id: 'posted', header: 'Posted', cell: (sh) => sh.postedAt },
            ]}
            footer={paginationFooter(shipmentPage, setShipmentPage, shipments.data.meta.page)}
          />
        )}
      </SectionCard>

      <SectionCard title="Stock counts">
        {counts.isPending && <InlineNotice tone="info">Loading stock counts…</InlineNotice>}
        {counts.isError && <InlineNotice tone="danger">Stock counts could not be loaded.</InlineNotice>}
        {counts.data && (
          <SimpleDataTable
            caption="Warehouse stock counts"
            rows={counts.data.data}
            rowId={(c) => c.id}
            empty="No stock counts for this warehouse."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (c) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/counts/${c.id}`}>
                    {c.reference}
                  </Link>
                ),
              },
              { id: 'bin', header: 'Bin', cell: (c) => c.bin.code },
              {
                id: 'status',
                header: 'Status',
                cell: (c) => <StatusBadge label={c.status} />,
              },
              {
                id: 'lines',
                header: 'Products',
                align: 'right',
                variant: 'numeric',
                cell: (c) => c.lineCount,
              },
            ]}
            footer={paginationFooter(countPage, setCountPage, counts.data.meta.page)}
          />
        )}
      </SectionCard>

      <SectionCard title="Transfers">
        {transfers.isPending && <InlineNotice tone="info">Loading transfers…</InlineNotice>}
        {transfers.isError && <InlineNotice tone="danger">Transfers could not be loaded.</InlineNotice>}
        {transfers.data && (
          <SimpleDataTable
            caption="Transfers involving this warehouse"
            rows={transfers.data.data}
            rowId={(t) => t.id}
            empty="No transfers involving this warehouse."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (t) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/transfers/${t.id}`}>
                    {t.reference}
                  </Link>
                ),
              },
              {
                id: 'route',
                header: 'Route',
                cell: (t) => `${t.sourceWarehouse.code} → ${t.destinationWarehouse.code}`,
              },
              {
                id: 'status',
                header: 'Status',
                cell: (t) => <StatusBadge label={t.status} />,
              },
            ]}
            footer={paginationFooter(transferPage, setTransferPage, transfers.data.meta.page)}
          />
        )}
      </SectionCard>

      <ReviewDialog
        open={archiveOpen}
        title={`Archive ${row.code}?`}
        description="All child bins must already be archived. History and codes are retained."
        returnFocus={() => archiveButton.current}
        onOpenChange={setArchiveOpen}
      >
        <div className="grid w-full gap-3 text-left">
          {preview.isPending && <InlineNotice tone="info">Checking archive eligibility…</InlineNotice>}
          {preview.isError && (
            <InlineNotice tone="danger">
              Archive preview failed.{' '}
              <Button type="button" variant="outline" size="compact" onClick={() => void preview.refetch()}>
                Retry preview
              </Button>
            </InlineNotice>
          )}
          {preview.data && <ArchiveBlockers preview={preview.data.data} />}
          {reviewedRevision !== row.revision && (
            <InlineNotice tone="warning">
              This record changed during review. Close and reopen to review its current version.
            </InlineNotice>
          )}
          {archive.blocked && (
            <InlineNotice tone="warning">
              The earlier archive is unconfirmed.{' '}
              <Button
                type="button"
                variant="outline"
                size="compact"
                onClick={() => void archive.inspect(() => warehouse.refetch({ throwOnError: true }))}
              >
                Inspect current record
              </Button>
            </InlineNotice>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setArchiveOpen(false)}>
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              busy={archive.isPending}
              disabled={
                archive.isPending ||
                archive.blocked ||
                !preview.isSuccess ||
                preview.isFetching ||
                !preview.data.data.eligible ||
                preview.data.data.alreadyArchived ||
                reviewedRevision !== row.revision
              }
              onClick={() => archive.mutate()}
            >
              {archive.isPending ? 'Archiving…' : 'Archive warehouse'}
            </Button>
          </div>
        </div>
      </ReviewDialog>
    </DetailPageShell>
  );
}