import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { ArchiveBlockers } from '../../../components/feedback/ArchiveBlockers';
import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Package } from 'lucide-react';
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

export function ProductDetailPage() {
  const { productId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const archiveButton = useRef<HTMLButtonElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [reviewedRevision, setReviewedRevision] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [poPage, setPoPage] = useState(1);
  const [soPage, setSoPage] = useState(1);
  const [transferPage, setTransferPage] = useState(1);
  const [countPage, setCountPage] = useState(1);

  const product = useQuery({
    queryKey: ['product', access.epoch, productId],
    enabled: Boolean(productId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getProduct(productId!, signal),
  });
  const preview = useQuery({
    queryKey: ['product-archive-preview', access.epoch, productId, reviewedRevision],
    enabled: access.phase === 'private' && archiveOpen && Boolean(productId),
    queryFn: ({ signal }) => api.productArchivePreview(productId!, signal),
  });

  const inventorySummary = useQuery({
    queryKey: ['product-inventory-kpi', access.epoch, productId],
    enabled: Boolean(productId) && access.phase === 'private',
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ productId: productId!, state: 'active', pageSize: '25' });
      return api.listInventory(p, signal);
    },
  });

  const outstanding = useQuery({
    queryKey: ['product-outstanding-kpi', access.epoch, productId],
    enabled: Boolean(productId) && access.phase === 'private',
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ productId: productId! });
      return api.listOutstanding(p, signal);
    },
  });

  const purchaseOrders = useQuery({
    queryKey: ['product-purchase-orders', access.epoch, productId, poPage],
    enabled: Boolean(productId) && access.phase === 'private',
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ productId: productId!, page: String(poPage) });
      return api.listPurchaseOrders(p, signal);
    },
  });

  const salesOrders = useQuery({
    queryKey: ['product-sales-orders', access.epoch, productId, soPage],
    enabled: Boolean(productId) && access.phase === 'private',
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ productId: productId!, page: String(soPage) });
      return api.listSalesOrders(p, signal);
    },
  });

  const transfers = useQuery({
    queryKey: ['product-transfers', access.epoch, productId, transferPage],
    enabled: Boolean(productId) && access.phase === 'private',
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ productId: productId!, page: String(transferPage) });
      return api.listTransfers(p, signal);
    },
  });

  const counts = useQuery({
    queryKey: ['product-counts', access.epoch, productId, countPage],
    enabled: Boolean(productId) && access.phase === 'private',
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({ productId: productId!, page: String(countPage) });
      return api.listCounts(p, signal);
    },
  });

  const archive = useMasterMutation({
    key: `product:archive:${productId}`,
    label: 'Archive',
    path: `/app/products/${productId}`,
    mutationFn: async (token) => {
      return api.archiveProduct(productId!, { expectedRevision: reviewedRevision! }, token);
    },
    onSuccess: () => {
      setArchiveOpen(false);
      setMessage(null);
    },
    onError: (error) => {
      if (error instanceof RequestProblem) setMessage(error.problem.detail);
      else if (error instanceof DeliveryUnknown)
        setMessage('Archive could not be confirmed. Reload the product before retrying.');
      else setMessage('Archive failed.');
    },
  });

  if (product.isPending) return <InlineNotice tone="info">Loading product…</InlineNotice>;
  if (product.isError || !product.data)
    return <InlineNotice tone="danger">Product could not be loaded.</InlineNotice>;
  const row = product.data.data;

  const group = inventorySummary.data?.meta.summary?.groups?.[0];
  const openReceivable =
    outstanding.data?.meta.summary?.groups?.reduce(
      (sum, g) => sum + Number(g.openReceivable ?? 0),
      0,
    ) ?? outstanding.data?.data.reduce((sum, r) => sum + Number(r.openReceivable ?? 0), 0) ??
    null;

  return (
    <DetailPageShell
      title={row.sku}
      description={row.name}
      status={<StatusBadge label={row.status} />}
      actions={
        <>
          <Button asChild variant="outline" size="compact">
            <Link to="/app/products">
              <ArrowLeft className="size-4" aria-hidden />
              Back to products
            </Link>
          </Button>
          {row.status === 'active' && (
            <Button asChild size="compact">
              <Link to={`/app/products/${row.id}/edit`}>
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
      kpis={
        <>
          <KpiCard
            label="On hand"
            value={group ? String(group.onHand) : inventorySummary.isPending ? '…' : '—'}
            icon={Package}
            footnote={row.unit}
          />
          <KpiCard
            label="Reserved"
            value={group ? String(group.reserved) : inventorySummary.isPending ? '…' : '—'}
            footnote={row.unit}
          />
          <KpiCard
            label="Available"
            value={group ? String(group.available) : inventorySummary.isPending ? '…' : '—'}
            footnote={row.unit}
            href={`/app/inventory?productId=${row.id}&state=active`}
          />
          <KpiCard
            label="Open receivable"
            value={
              openReceivable !== null
                ? String(openReceivable)
                : outstanding.isPending
                  ? '…'
                  : '—'
            }
            footnote={row.unit}
            href={`/app/reports/outstanding-purchases?productId=${row.id}`}
          />
        </>
      }
    >
      {message && <InlineNotice tone="danger">{message}</InlineNotice>}

      <SectionCard title="Product details">
        <DefinitionList
          items={[
            { label: 'Name', value: row.name },
            { label: 'Category', value: row.category ?? '—' },
            {
              label: 'Unit',
              value: (
                <>
                  {row.unit}
                  {row.unitLocked ? ' (locked)' : ''}
                </>
              ),
            },
            {
              label: 'Low-stock threshold',
              value: <span className="tabular-nums">{row.lowStockThreshold}</span>,
            },
            {
              label: 'Default purchase cost',
              value: formatMoney(row.defaultPurchaseCostMinor, row.currency),
            },
            {
              label: 'Default sales price',
              value: formatMoney(row.defaultSalesPriceMinor, row.currency),
            },
          ]}
        />
      </SectionCard>

      <SectionCard title="Stock context">
        <StockContextSection
          productId={row.id}
          emptySetupHint="No active warehouses exist yet to track stock for this product."
        />
      </SectionCard>

      <SectionCard title="Related purchase orders">
        {purchaseOrders.isPending && <InlineNotice tone="info">Loading purchase orders…</InlineNotice>}
        {purchaseOrders.isError && (
          <InlineNotice tone="danger">Purchase orders could not be loaded.</InlineNotice>
        )}
        {purchaseOrders.data && (
          <SimpleDataTable
            caption="Related purchase orders"
            rows={purchaseOrders.data.data}
            rowId={(r) => r.id}
            empty="No purchase orders include this product."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (r) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/purchase-orders/${r.id}`}>
                    {r.reference}
                  </Link>
                ),
              },
              { id: 'supplier', header: 'Supplier', cell: (r) => r.supplier.businessName },
              {
                id: 'status',
                header: 'Status',
                cell: (r) => <StatusBadge label={r.status} />,
              },
              {
                id: 'open',
                header: 'Open receivable',
                align: 'right',
                variant: 'numeric',
                cell: (r) => r.openReceivableTotal,
              },
            ]}
            footer={
              (purchaseOrders.data.meta.page?.totalPages ?? 0) > 1 ? (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={poPage <= 1}
                    onClick={() => setPoPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={!purchaseOrders.data.meta.page?.hasNext}
                    onClick={() => setPoPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              ) : null
            }
          />
        )}
      </SectionCard>

      <SectionCard title="Related sales orders">
        {salesOrders.isPending && <InlineNotice tone="info">Loading sales orders…</InlineNotice>}
        {salesOrders.isError && (
          <InlineNotice tone="danger">Sales orders could not be loaded.</InlineNotice>
        )}
        {salesOrders.data && (
          <SimpleDataTable
            caption="Related sales orders"
            rows={salesOrders.data.data}
            rowId={(r) => r.id}
            empty="No sales orders include this product."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (r) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/sales-orders/${r.id}`}>
                    {r.reference}
                  </Link>
                ),
              },
              { id: 'customer', header: 'Customer', cell: (r) => r.customer.businessName },
              {
                id: 'status',
                header: 'Status',
                cell: (r) => <StatusBadge label={r.status} />,
              },
              {
                id: 'qty',
                header: 'Quantity',
                align: 'right',
                variant: 'numeric',
                cell: (r) => r.quantityTotal,
              },
            ]}
            footer={
              (salesOrders.data.meta.page?.totalPages ?? 0) > 1 ? (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={soPage <= 1}
                    onClick={() => setSoPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={!salesOrders.data.meta.page?.hasNext}
                    onClick={() => setSoPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              ) : null
            }
          />
        )}
      </SectionCard>

      <SectionCard title="Related transfers">
        {transfers.isPending && <InlineNotice tone="info">Loading transfers…</InlineNotice>}
        {transfers.isError && <InlineNotice tone="danger">Transfers could not be loaded.</InlineNotice>}
        {transfers.data && (
          <SimpleDataTable
            caption="Related transfers"
            rows={transfers.data.data}
            rowId={(r) => r.id}
            empty="No transfers include this product."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (r) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/transfers/${r.id}`}>
                    {r.reference}
                  </Link>
                ),
              },
              {
                id: 'route',
                header: 'Route',
                cell: (r) =>
                  `${r.sourceWarehouse.code} → ${r.destinationWarehouse.code}`,
              },
              {
                id: 'status',
                header: 'Status',
                cell: (r) => <StatusBadge label={r.status} />,
              },
            ]}
            footer={
              (transfers.data.meta.page?.totalPages ?? 0) > 1 ? (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={transferPage <= 1}
                    onClick={() => setTransferPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={!transfers.data.meta.page?.hasNext}
                    onClick={() => setTransferPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              ) : null
            }
          />
        )}
      </SectionCard>

      <SectionCard title="Related stock counts">
        {counts.isPending && <InlineNotice tone="info">Loading stock counts…</InlineNotice>}
        {counts.isError && <InlineNotice tone="danger">Stock counts could not be loaded.</InlineNotice>}
        {counts.data && (
          <SimpleDataTable
            caption="Related stock counts"
            rows={counts.data.data}
            rowId={(r) => r.id}
            empty="No stock counts include this product."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (r) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/counts/${r.id}`}>
                    {r.reference}
                  </Link>
                ),
              },
              {
                id: 'warehouse',
                header: 'Warehouse',
                cell: (r) => r.warehouse.code,
              },
              {
                id: 'status',
                header: 'Status',
                cell: (r) => <StatusBadge label={r.status} />,
              },
            ]}
            footer={
              (counts.data.meta.page?.totalPages ?? 0) > 1 ? (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={countPage <= 1}
                    onClick={() => setCountPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={!counts.data.meta.page?.hasNext}
                    onClick={() => setCountPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              ) : null
            }
          />
        )}
      </SectionCard>

      <ReviewDialog
        open={archiveOpen}
        title={`Archive ${row.sku}?`}
        description="Archiving keeps the SKU reserved and preserves history. This cannot be undone here."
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
                onClick={() => void archive.inspect(() => product.refetch({ throwOnError: true }))}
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
          {archive.isPending ? 'Archiving…' : 'Archive product'}
        </Button>
      </ReviewDialog>
    </DetailPageShell>
  );
}
