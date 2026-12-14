import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { ArchiveBlockers } from '../../../components/feedback/ArchiveBlockers';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, Package, Pencil, ShoppingCart, Truck } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { Badge, StatusBadge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { DetailPageShell } from '../../../components/layout/DetailPageShell';
import { DefinitionList } from '../../../components/ui/definition-list';
import { KpiCard } from '../../../components/ui/kpi-card';
import { SimpleDataTable } from '../../../components/tables/SimpleDataTable';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { formatMoney } from '../../../lib/formatters';

type Family = 'suppliers' | 'customers';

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

export function ContactDetailPage({ family }: { family: Family }) {
  const params = useParams();
  const id = family === 'suppliers' ? params.supplierId : params.customerId;
  const access = useAccess();
  const api = useCatalogApi();
  const archiveButton = useRef<HTMLButtonElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [reviewedRevision, setReviewedRevision] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [orderPage, setOrderPage] = useState(1);
  const [shipmentPage, setShipmentPage] = useState(1);
  const [receivablePage, setReceivablePage] = useState(1);
  const [receiptHistoryPage, setReceiptHistoryPage] = useState(1);
  const label = family === 'suppliers' ? 'supplier' : 'customer';

  const detail = useQuery({
    queryKey: [label, access.epoch, id],
    enabled: Boolean(id) && access.phase === 'private',
    queryFn: ({ signal }) =>
      family === 'suppliers' ? api.getSupplier(id!, signal) : api.getCustomer(id!, signal),
  });
  const preview = useQuery({
    queryKey: [`${label}-archive-preview`, access.epoch, id, reviewedRevision],
    enabled: access.phase === 'private' && archiveOpen && Boolean(id),
    queryFn: ({ signal }) =>
      family === 'suppliers'
        ? api.supplierArchivePreview(id!, signal)
        : api.customerArchivePreview(id!, signal),
  });

  const purchaseOrders = useQuery({
    queryKey: ['supplier-purchase-orders', access.epoch, id, orderPage],
    enabled: family === 'suppliers' && Boolean(id) && access.phase === 'private',
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ supplierId: id!, page: String(orderPage) });
      return api.listPurchaseOrders(p, signal);
    },
  });

  const receivable = useQuery({
    queryKey: ['supplier-receivable', access.epoch, id, receivablePage],
    enabled: family === 'suppliers' && Boolean(id) && access.phase === 'private',
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({
        view: 'receivable',
        supplierId: id!,
        page: String(receivablePage),
      });
      return api.listReceivableOrders(p, signal);
    },
  });

  const receiptHistory = useQuery({
    queryKey: ['supplier-receipt-history', access.epoch, id, receiptHistoryPage],
    enabled: family === 'suppliers' && Boolean(id) && access.phase === 'private',
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({
        view: 'history',
        supplierId: id!,
        page: String(receiptHistoryPage),
      });
      return api.listReceipts(p, signal);
    },
  });

  const salesOrders = useQuery({
    queryKey: ['customer-sales-orders', access.epoch, id, orderPage],
    enabled: family === 'customers' && Boolean(id) && access.phase === 'private',
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ customerId: id!, page: String(orderPage) });
      return api.listSalesOrders(p, signal);
    },
  });

  const shipments = useQuery({
    queryKey: ['customer-shipments', access.epoch, id, shipmentPage],
    enabled: family === 'customers' && Boolean(id) && access.phase === 'private',
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({
        view: 'history',
        customerId: id!,
        page: String(shipmentPage),
      });
      return api.listShipments(p, signal);
    },
  });

  const archive = useMasterMutation({
    key: `${family}:archive:${id}`,
    label: 'Archive',
    path: `/app/${family}/${id}`,
    mutationFn: async (token) => {
      const body = { expectedRevision: reviewedRevision! };
      return family === 'suppliers'
        ? api.archiveSupplier(id!, body, token)
        : api.archiveCustomer(id!, body, token);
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

  if (detail.isPending) return <InlineNotice tone="info">Loading {label}…</InlineNotice>;
  if (detail.isError || !detail.data)
    return <InlineNotice tone="danger">{label} could not be loaded.</InlineNotice>;
  const row = detail.data.data;
  const defaultShippingId = 'defaultShippingAddressId' in row ? row.defaultShippingAddressId : null;

  const kpis =
    family === 'suppliers' ? (
      <>
        <KpiCard
          label="Purchase orders"
          value={
            purchaseOrders.data?.meta.page?.totalRows != null
              ? String(purchaseOrders.data.meta.page.totalRows)
              : purchaseOrders.isPending
                ? '…'
                : '—'
          }
          icon={ShoppingCart}
        />
        <KpiCard
          label="Receivable queue"
          value={
            receivable.data?.meta.page?.totalRows != null
              ? String(receivable.data.meta.page.totalRows)
              : receivable.isPending
                ? '…'
                : '—'
          }
          icon={Package}
          href={`/app/receipts?view=receivable&supplierId=${row.id}`}
        />
        <KpiCard
          label="Posted receipts"
          value={
            receiptHistory.data?.meta.page?.totalRows != null
              ? String(receiptHistory.data.meta.page.totalRows)
              : receiptHistory.isPending
                ? '…'
                : '—'
          }
          icon={FileText}
          href={`/app/receipts?view=history&supplierId=${row.id}`}
        />
      </>
    ) : (
      <>
        <KpiCard
          label="Sales orders"
          value={
            salesOrders.data?.meta.page?.totalRows != null
              ? String(salesOrders.data.meta.page.totalRows)
              : salesOrders.isPending
                ? '…'
                : '—'
          }
          icon={ShoppingCart}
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
          href={`/app/shipments?view=history&customerId=${row.id}`}
        />
      </>
    );

  return (
    <DetailPageShell
      title={row.businessName}
      status={<StatusBadge label={row.status} />}
      kpis={kpis}
      actions={
        <>
          <Button variant="outline" size="compact" asChild>
            <Link to={`/app/${family}`}>
              <ArrowLeft className="size-4" aria-hidden />
              Back
            </Link>
          </Button>
          {row.status === 'active' && (
            <Button size="compact" asChild>
              <Link to={`/app/${family}/${row.id}/edit`}>
                <Pencil className="size-4" aria-hidden />
                Edit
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
        </>
      }
    >
      {message && <InlineNotice tone="danger">{message}</InlineNotice>}

      <SectionCard title={family === 'suppliers' ? 'Supplier details' : 'Customer details'}>
        <DefinitionList
          items={[
            { label: 'Contact', value: row.contactName ?? '—' },
            { label: 'Email', value: row.email ?? '—' },
            { label: 'Phone', value: row.phone ?? '—' },
          ]}
        />
        <div className="mt-6 grid gap-3">
          <h2 className="text-[length:var(--sr-type-section-size)] font-semibold tracking-[var(--sr-tracking-heading)]">
            Current address book
          </h2>
          {row.addresses.length === 0 ? (
            <p className="text-[var(--sr-color-foreground-muted)]">None</p>
          ) : (
            <ul className="grid gap-3">
              {row.addresses.map((address) => (
                <li
                  key={address.addressId}
                  className="rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)]/50 p-3"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <strong>{address.label}</strong>
                    {row.primaryAddressId === address.addressId && (
                      <Badge tone="info">Primary</Badge>
                    )}
                    {defaultShippingId === address.addressId && (
                      <Badge tone="info">Default shipping</Badge>
                    )}
                  </div>
                  <p className="mt-1 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                    {address.line1}
                    {address.city ? `, ${address.city}` : ''}, {address.country}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </SectionCard>

      {family === 'suppliers' && (
        <>
          <SectionCard title="Purchase orders">
            {purchaseOrders.isPending && <InlineNotice tone="info">Loading purchase orders…</InlineNotice>}
            {purchaseOrders.isError && (
              <InlineNotice tone="danger" className="mb-3">
                {purchaseOrders.data
                  ? 'Purchase refresh failed; showing the last read page.'
                  : 'Purchase orders could not be loaded.'}{' '}
                <Button
                  type="button"
                  variant="outline"
                  size="compact"
                  onClick={() => void purchaseOrders.refetch()}
                >
                  Retry
                </Button>
              </InlineNotice>
            )}
            {purchaseOrders.data && (
              <SimpleDataTable
                caption="Related purchase orders"
                rows={purchaseOrders.data.data}
                rowId={(po) => po.id}
                empty="No purchase orders recorded for this supplier yet."
                columns={[
                  {
                    id: 'reference',
                    header: 'Reference',
                    cell: (po) => (
                      <Link
                        className="font-medium no-underline hover:underline"
                        to={`/app/purchase-orders/${po.id}`}
                      >
                        {po.reference}
                      </Link>
                    ),
                  },
                  {
                    id: 'status',
                    header: 'Status',
                    cell: (po) => <StatusBadge label={po.status} />,
                  },
                  { id: 'warehouse', header: 'Warehouse', cell: (po) => po.warehouse.code },
                  { id: 'expected', header: 'Expected date', cell: (po) => po.expectedDate },
                  {
                    id: 'lines',
                    header: 'Lines',
                    align: 'right',
                    variant: 'numeric',
                    cell: (po) => po.lineCount,
                  },
                  {
                    id: 'total',
                    header: 'Total',
                    align: 'right',
                    variant: 'numeric',
                    cell: (po) => formatMoney(po.totalAmountMinor, po.currency),
                  },
                ]}
                footer={paginationFooter(orderPage, setOrderPage, purchaseOrders.data.meta.page)}
              />
            )}
          </SectionCard>

          <SectionCard title="Receivable queue">
            {receivable.isPending && <InlineNotice tone="info">Loading receivable…</InlineNotice>}
            {receivable.isError && (
              <InlineNotice tone="danger">Receivable queue could not be loaded.</InlineNotice>
            )}
            {receivable.data && (
              <SimpleDataTable
                caption="Supplier receivable purchase orders"
                rows={receivable.data.data}
                rowId={(po) => po.id}
                empty="No open receivable for this supplier."
                columns={[
                  {
                    id: 'reference',
                    header: 'Reference',
                    cell: (po) => (
                      <Link
                        className="font-medium no-underline hover:underline"
                        to={`/app/purchase-orders/${po.id}`}
                      >
                        {po.reference}
                      </Link>
                    ),
                  },
                  {
                    id: 'status',
                    header: 'Status',
                    cell: (po) => <StatusBadge label={po.status} />,
                  },
                  { id: 'warehouse', header: 'Warehouse', cell: (po) => po.warehouse.code },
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
                caption="Supplier posted receipts"
                rows={receiptHistory.data.data}
                rowId={(r) => r.id}
                empty="No posted receipts for this supplier yet."
                columns={[
                  {
                    id: 'reference',
                    header: 'Reference',
                    cell: (r) => (
                      <Link
                        className="font-medium no-underline hover:underline"
                        to={`/app/receipts/${r.id}`}
                      >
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
                  { id: 'warehouse', header: 'Warehouse', cell: (r) => r.warehouse.code },
                  { id: 'posted', header: 'Posted', cell: (r) => r.postedAt },
                ]}
                footer={paginationFooter(
                  receiptHistoryPage,
                  setReceiptHistoryPage,
                  receiptHistory.data.meta.page,
                )}
              />
            )}
          </SectionCard>
        </>
      )}

      {family === 'customers' && (
        <>
          <SectionCard title="Sales orders">
            {salesOrders.isPending && <InlineNotice tone="info">Loading sales orders…</InlineNotice>}
            {salesOrders.isError && (
              <InlineNotice tone="danger">Sales orders could not be loaded.</InlineNotice>
            )}
            {salesOrders.data && (
              <SimpleDataTable
                caption="Related sales orders"
                rows={salesOrders.data.data}
                rowId={(so) => so.id}
                empty="No sales orders recorded for this customer yet."
                columns={[
                  {
                    id: 'reference',
                    header: 'Reference',
                    cell: (so) => (
                      <Link
                        className="font-medium no-underline hover:underline"
                        to={`/app/sales-orders/${so.id}`}
                      >
                        {so.reference}
                      </Link>
                    ),
                  },
                  {
                    id: 'status',
                    header: 'Status',
                    cell: (so) => <StatusBadge label={so.status} />,
                  },
                  { id: 'warehouse', header: 'Warehouse', cell: (so) => so.warehouse.code },
                  { id: 'shipDate', header: 'Ship date', cell: (so) => so.shipDate },
                  {
                    id: 'total',
                    header: 'Total',
                    align: 'right',
                    variant: 'numeric',
                    cell: (so) => formatMoney(so.totalAmountMinor, so.currency),
                  },
                ]}
                footer={paginationFooter(orderPage, setOrderPage, salesOrders.data.meta.page)}
              />
            )}
          </SectionCard>

          <SectionCard title="Shipment history">
            {shipments.isPending && <InlineNotice tone="info">Loading shipments…</InlineNotice>}
            {shipments.isError && (
              <InlineNotice tone="danger">Shipment history could not be loaded.</InlineNotice>
            )}
            {shipments.data && (
              <SimpleDataTable
                caption="Customer shipment history"
                rows={shipments.data.data}
                rowId={(sh) => sh.id}
                empty="No posted shipments recorded for this customer yet."
                columns={[
                  {
                    id: 'reference',
                    header: 'Reference',
                    cell: (sh) => (
                      <Link
                        className="font-medium no-underline hover:underline"
                        to={`/app/shipments/${sh.id}`}
                      >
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
                  { id: 'warehouse', header: 'Warehouse', cell: (sh) => sh.warehouse.code },
                  { id: 'tracking', header: 'Tracking', cell: (sh) => sh.trackingReference ?? '—' },
                  { id: 'posted', header: 'Posted', cell: (sh) => sh.postedAt },
                ]}
                footer={paginationFooter(shipmentPage, setShipmentPage, shipments.data.meta.page)}
              />
            )}
          </SectionCard>
        </>
      )}

      <ReviewDialog
        open={archiveOpen}
        title={`Archive ${row.businessName}?`}
        description="Archiving retains the address book and history. This cannot be undone here."
        returnFocus={() => archiveButton.current}
        onOpenChange={setArchiveOpen}
      >
        <div className="grid w-full basis-full gap-3 text-left">
          {preview.isPending && <p role="status">Checking archive eligibility…</p>}
          {preview.isError && (
            <p role="alert">
              Archive preview failed.{' '}
              <Button
                type="button"
                variant="outline"
                size="compact"
                onClick={() => void preview.refetch()}
              >
                Retry preview
              </Button>
            </p>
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
                onClick={() => void archive.inspect(() => detail.refetch({ throwOnError: true }))}
              >
                Inspect current record
              </Button>
            </InlineNotice>
          )}
        </div>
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
          {archive.isPending ? 'Archiving…' : `Archive ${label}`}
        </Button>
      </ReviewDialog>
    </DetailPageShell>
  );
}