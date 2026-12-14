import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { ArchiveBlockers } from '../../../components/feedback/ArchiveBlockers';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { Badge, StatusBadge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { PageHeader } from '../../../components/ui/page-header';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { formatMoney } from '../../../lib/formatters';

type Family = 'suppliers' | 'customers';

const thClass =
  'border-b border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] text-left font-medium text-[var(--sr-color-foreground-muted)]';
const tdClass =
  'border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] align-middle group-last:border-b-0';
const factLabel =
  'text-[length:var(--sr-type-label-size)] font-medium text-[var(--sr-color-foreground-muted)]';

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

  return (
    <div className="grid gap-[var(--sr-space-4)]">
      <PageHeader
        title={row.businessName}
        actions={
          <>
            <Button variant="outline" size="compact" asChild>
              <Link to={`/app/${family}`}>
                <ArrowLeft className="size-[var(--sr-icon-sm)]" aria-hidden />
                Back
              </Link>
            </Button>
            {row.status === 'active' && (
              <Button size="compact" asChild>
                <Link to={`/app/${family}/${row.id}/edit`}>
                  <Pencil className="size-[var(--sr-icon-sm)]" aria-hidden />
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
      />
      {message && <InlineNotice tone="danger">{message}</InlineNotice>}
      <SectionCard
        className="sr-enter"
        title={family === 'suppliers' ? 'Supplier' : 'Customer'}
        actions={<StatusBadge label={row.status} />}
      >
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1">
            <dt className={factLabel}>Contact</dt>
            <dd>{row.contactName ?? '—'}</dd>
          </div>
          <div className="grid gap-1">
            <dt className={factLabel}>Email</dt>
            <dd>{row.email ?? '—'}</dd>
          </div>
          <div className="grid gap-1">
            <dt className={factLabel}>Phone</dt>
            <dd>{row.phone ?? '—'}</dd>
          </div>
        </dl>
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
        <SectionCard
          className="sr-enter"
          aria-label="Related purchase orders"
          title={
            <h2 className="text-[length:inherit] font-[inherit] leading-[inherit]">
              Purchase orders (recorded snapshots)
            </h2>
          }
        >
          {purchaseOrders.isPending && <p role="status">Loading purchase orders…</p>}
          {purchaseOrders.isError && (
            <InlineNotice tone="danger" className="mb-3">
              {purchaseOrders.data
                ? 'Purchase refresh failed; showing the last read page.'
                : 'Purchase orders could not be loaded.'}{' '}
              <Button
                type="button"
                variant="outline"
                size="compact"
                onClick={() => {
                  void purchaseOrders.refetch();
                }}
              >
                Retry purchase orders
              </Button>
            </InlineNotice>
          )}
          {purchaseOrders.data && purchaseOrders.data.data.length === 0 && (
            <p className="text-[var(--sr-color-foreground-muted)]">
              No purchase orders recorded for this supplier yet.
            </p>
          )}
          {purchaseOrders.data && purchaseOrders.data.data.length > 0 && (
            <>
              <div className="overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)]">
                <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
                  <thead>
                    <tr>
                      <th className={thClass} scope="col">
                        Reference
                      </th>
                      <th className={thClass} scope="col">
                        Status
                      </th>
                      <th className={thClass} scope="col">
                        Warehouse
                      </th>
                      <th className={thClass} scope="col">
                        Expected date
                      </th>
                      <th className={thClass} scope="col">
                        Product lines
                      </th>
                      <th className={thClass} scope="col">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {purchaseOrders.data.data.map((po) => (
                      <tr key={po.id} className="group hover:bg-[var(--sr-color-selection)]/60">
                        <td className={tdClass}>
                          <Link
                            className="font-medium text-[var(--sr-color-primary)] no-underline hover:underline"
                            to={`/app/purchase-orders/${po.id}`}
                          >
                            {po.reference}
                          </Link>
                        </td>
                        <td className={tdClass}>
                          <StatusBadge label={po.status} />
                        </td>
                        <td className={tdClass}>{po.warehouse.code}</td>
                        <td className={tdClass}>{po.expectedDate}</td>
                        <td className={tdClass}>{po.lineCount}</td>
                        <td className={`${tdClass} tabular-nums`}>
                          {formatMoney(po.totalAmountMinor, po.currency)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {purchaseOrders.data.meta.page &&
                (purchaseOrders.data.meta.page.totalPages > 1 || orderPage > 1) && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="compact"
                      disabled={orderPage <= 1}
                      onClick={() => setOrderPage((p) => Math.max(1, p - 1))}
                    >
                      Previous
                    </Button>
                    <span className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                      Page {orderPage} of {purchaseOrders.data.meta.page.totalPages}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="compact"
                      disabled={orderPage >= purchaseOrders.data.meta.page.totalPages}
                      onClick={() => setOrderPage((p) => p + 1)}
                    >
                      Next
                    </Button>
                  </div>
                )}
            </>
          )}
        </SectionCard>
      )}

      {family === 'customers' && (
        <>
          <SectionCard
            className="sr-enter"
            aria-label="Related sales orders"
            title={
              <h2 className="text-[length:inherit] font-[inherit] leading-[inherit]">
                Sales orders (recorded snapshots)
              </h2>
            }
          >
            {salesOrders.isPending && <p role="status">Loading sales orders…</p>}
            {salesOrders.isError && (
              <InlineNotice tone="danger">Sales orders could not be loaded.</InlineNotice>
            )}
            {salesOrders.data && salesOrders.data.data.length === 0 && (
              <p className="text-[var(--sr-color-foreground-muted)]">
                No sales orders recorded for this customer yet.
              </p>
            )}
            {salesOrders.data && salesOrders.data.data.length > 0 && (
              <>
                <div className="overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)]">
                  <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
                    <thead>
                      <tr>
                        <th className={thClass} scope="col">
                          Reference
                        </th>
                        <th className={thClass} scope="col">
                          Status
                        </th>
                        <th className={thClass} scope="col">
                          Warehouse
                        </th>
                        <th className={thClass} scope="col">
                          Ship date
                        </th>
                        <th className={thClass} scope="col">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {salesOrders.data.data.map((so) => (
                        <tr key={so.id} className="group hover:bg-[var(--sr-color-selection)]/60">
                          <td className={tdClass}>
                            <Link
                              className="font-medium text-[var(--sr-color-primary)] no-underline hover:underline"
                              to={`/app/sales-orders/${so.id}`}
                            >
                              {so.reference}
                            </Link>
                          </td>
                          <td className={tdClass}>
                            <StatusBadge label={so.status} />
                          </td>
                          <td className={tdClass}>{so.warehouse.code}</td>
                          <td className={tdClass}>{so.shipDate}</td>
                          <td className={`${tdClass} tabular-nums`}>
                            {formatMoney(so.totalAmountMinor, so.currency)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {salesOrders.data.meta.page &&
                  (salesOrders.data.meta.page.totalPages > 1 || orderPage > 1) && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="compact"
                        disabled={orderPage <= 1}
                        onClick={() => setOrderPage((p) => Math.max(1, p - 1))}
                      >
                        Previous
                      </Button>
                      <span className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                        Page {orderPage} of {salesOrders.data.meta.page.totalPages}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="compact"
                        disabled={orderPage >= salesOrders.data.meta.page.totalPages}
                        onClick={() => setOrderPage((p) => p + 1)}
                      >
                        Next
                      </Button>
                    </div>
                  )}
              </>
            )}
          </SectionCard>

          <SectionCard
            className="sr-enter"
            aria-label="Related shipments"
            title={
              <h2 className="text-[length:inherit] font-[inherit] leading-[inherit]">
                Shipment history (recorded destinations)
              </h2>
            }
          >
            {shipments.isPending && <p role="status">Loading shipments…</p>}
            {shipments.isError && (
              <InlineNotice tone="danger">Shipment history could not be loaded.</InlineNotice>
            )}
            {shipments.data && shipments.data.data.length === 0 && (
              <p className="text-[var(--sr-color-foreground-muted)]">
                No posted shipments recorded for this customer yet.
              </p>
            )}
            {shipments.data && shipments.data.data.length > 0 && (
              <>
                <div className="overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)]">
                  <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
                    <thead>
                      <tr>
                        <th className={thClass} scope="col">
                          Reference
                        </th>
                        <th className={thClass} scope="col">
                          Order
                        </th>
                        <th className={thClass} scope="col">
                          Warehouse
                        </th>
                        <th className={thClass} scope="col">
                          Tracking
                        </th>
                        <th className={thClass} scope="col">
                          Posted
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {shipments.data.data.map((sh) => (
                        <tr key={sh.id} className="group hover:bg-[var(--sr-color-selection)]/60">
                          <td className={tdClass}>
                            <Link
                              className="font-medium text-[var(--sr-color-primary)] no-underline hover:underline"
                              to={`/app/shipments/${sh.id}`}
                            >
                              {sh.reference}
                            </Link>
                          </td>
                          <td className={tdClass}>
                            <Link
                              className="font-medium text-[var(--sr-color-primary)] no-underline hover:underline"
                              to={`/app/sales-orders/${sh.salesOrderId}`}
                            >
                              {sh.salesOrderReference}
                            </Link>
                          </td>
                          <td className={tdClass}>{sh.warehouse.code}</td>
                          <td className={tdClass}>{sh.trackingReference ?? '—'}</td>
                          <td className={tdClass}>{sh.postedAt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {shipments.data.meta.page &&
                  (shipments.data.meta.page.totalPages > 1 || shipmentPage > 1) && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="compact"
                        disabled={shipmentPage <= 1}
                        onClick={() => setShipmentPage((p) => Math.max(1, p - 1))}
                      >
                        Previous
                      </Button>
                      <span className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                        Page {shipmentPage} of {shipments.data.meta.page.totalPages}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="compact"
                        disabled={shipmentPage >= shipments.data.meta.page.totalPages}
                        onClick={() => setShipmentPage((p) => p + 1)}
                      >
                        Next
                      </Button>
                    </div>
                  )}
              </>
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
    </div>
  );
}
