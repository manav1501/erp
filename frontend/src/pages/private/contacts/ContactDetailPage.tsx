import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { ArchiveBlockers } from '../../../components/feedback/ArchiveBlockers';
import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { formatMoney } from '../../../lib/formatters';
import { SectionCard } from '../../../components/ui/card';

type Family = 'suppliers' | 'customers';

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

  if (detail.isPending) return <p role="status">Loading {label}…</p>;
  if (detail.isError || !detail.data) return <p role="alert">{label} could not be loaded.</p>;
  const row = detail.data.data;
  const defaultShippingId = 'defaultShippingAddressId' in row ? row.defaultShippingAddressId : null;

  return (
    <SectionCard className="sr-enter">
      <header className="page-header">
        <h1>{row.businessName}</h1>
        <div className="actions">
          <Link to={`/app/${family}`}>Back</Link>
          {row.status === 'active' && <Link to={`/app/${family}/${row.id}/edit`}>Edit</Link>}
          {row.status === 'active' && (
            <button
              ref={archiveButton}
              type="button"
              onClick={() => {
                setReviewedRevision(row.revision);
                setArchiveOpen(true);
              }}
            >
              Archive
            </button>
          )}
        </div>
      </header>
      {message && <p role="alert">{message}</p>}
      <dl>
        <dt>Contact</dt>
        <dd>{row.contactName ?? '—'}</dd>
        <dt>Email</dt>
        <dd>{row.email ?? '—'}</dd>
        <dt>Phone</dt>
        <dd>{row.phone ?? '—'}</dd>
        <dt>Status</dt>
        <dd>{row.status}</dd>
        <dt>Current address book</dt>
        <dd>
          {row.addresses.length === 0
            ? 'None'
            : row.addresses.map((address) => {
                const tags: string[] = [];
                if (row.primaryAddressId === address.addressId) tags.push('Primary');
                if (defaultShippingId === address.addressId) tags.push('Default shipping');
                return (
                  <div key={address.addressId}>
                    <strong>{address.label}</strong>
                    {tags.length > 0 ? ` (${tags.join(', ')})` : ''}: {address.line1}
                    {address.city ? `, ${address.city}` : ''}, {address.country}
                  </div>
                );
              })}
        </dd>
      </dl>

      {family === 'suppliers' && (
        <section aria-label="Related purchase orders">
          <h2>Purchase orders (recorded snapshots)</h2>
          {purchaseOrders.isPending && <p role="status">Loading purchase orders…</p>}
          {purchaseOrders.isError && (
            <p role="alert">
              {purchaseOrders.data
                ? 'Purchase refresh failed; showing the last read page.'
                : 'Purchase orders could not be loaded.'}{' '}
              <button
                type="button"
                onClick={() => {
                  void purchaseOrders.refetch();
                }}
              >
                Retry purchase orders
              </button>
            </p>
          )}
          {purchaseOrders.data && purchaseOrders.data.data.length === 0 && (
            <p>No purchase orders recorded for this supplier yet.</p>
          )}
          {purchaseOrders.data && purchaseOrders.data.data.length > 0 && (
            <>
              <table>
                <thead>
                  <tr>
                    <th>Reference</th>
                    <th>Status</th>
                    <th>Warehouse</th>
                    <th>Expected date</th>
                    <th>Product lines</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {purchaseOrders.data.data.map((po) => (
                    <tr key={po.id}>
                      <td>
                        <Link to={`/app/purchase-orders/${po.id}`}>{po.reference}</Link>
                      </td>
                      <td>{po.status}</td>
                      <td>{po.warehouse.code}</td>
                      <td>{po.expectedDate}</td>
                      <td>{po.lineCount}</td>
                      <td>{formatMoney(po.totalAmountMinor, po.currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {purchaseOrders.data.meta.page &&
                (purchaseOrders.data.meta.page.totalPages > 1 || orderPage > 1) && (
                  <div className="actions">
                    <button
                      type="button"
                      disabled={orderPage <= 1}
                      onClick={() => setOrderPage((p) => Math.max(1, p - 1))}
                    >
                      Previous
                    </button>
                    <span>
                      Page {orderPage} of {purchaseOrders.data.meta.page.totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={orderPage >= purchaseOrders.data.meta.page.totalPages}
                      onClick={() => setOrderPage((p) => p + 1)}
                    >
                      Next
                    </button>
                  </div>
                )}
            </>
          )}
        </section>
      )}

      {family === 'customers' && (
        <>
          <section aria-label="Related sales orders">
            <h2>Sales orders (recorded snapshots)</h2>
            {salesOrders.isPending && <p role="status">Loading sales orders…</p>}
            {salesOrders.isError && <p role="alert">Sales orders could not be loaded.</p>}
            {salesOrders.data && salesOrders.data.data.length === 0 && (
              <p>No sales orders recorded for this customer yet.</p>
            )}
            {salesOrders.data && salesOrders.data.data.length > 0 && (
              <>
                <table>
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Status</th>
                      <th>Warehouse</th>
                      <th>Ship date</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salesOrders.data.data.map((so) => (
                      <tr key={so.id}>
                        <td>
                          <Link to={`/app/sales-orders/${so.id}`}>{so.reference}</Link>
                        </td>
                        <td>{so.status}</td>
                        <td>{so.warehouse.code}</td>
                        <td>{so.shipDate}</td>
                        <td>{formatMoney(so.totalAmountMinor, so.currency)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {salesOrders.data.meta.page &&
                  (salesOrders.data.meta.page.totalPages > 1 || orderPage > 1) && (
                    <div className="actions">
                      <button
                        type="button"
                        disabled={orderPage <= 1}
                        onClick={() => setOrderPage((p) => Math.max(1, p - 1))}
                      >
                        Previous
                      </button>
                      <span>
                        Page {orderPage} of {salesOrders.data.meta.page.totalPages}
                      </span>
                      <button
                        type="button"
                        disabled={orderPage >= salesOrders.data.meta.page.totalPages}
                        onClick={() => setOrderPage((p) => p + 1)}
                      >
                        Next
                      </button>
                    </div>
                  )}
              </>
            )}
          </section>

          <section aria-label="Related shipments">
            <h2>Shipment history (recorded destinations)</h2>
            {shipments.isPending && <p role="status">Loading shipments…</p>}
            {shipments.isError && <p role="alert">Shipment history could not be loaded.</p>}
            {shipments.data && shipments.data.data.length === 0 && (
              <p>No posted shipments recorded for this customer yet.</p>
            )}
            {shipments.data && shipments.data.data.length > 0 && (
              <>
                <table>
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Order</th>
                      <th>Warehouse</th>
                      <th>Tracking</th>
                      <th>Posted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shipments.data.data.map((sh) => (
                      <tr key={sh.id}>
                        <td>
                          <Link to={`/app/shipments/${sh.id}`}>{sh.reference}</Link>
                        </td>
                        <td>
                          <Link to={`/app/sales-orders/${sh.salesOrderId}`}>
                            {sh.salesOrderReference}
                          </Link>
                        </td>
                        <td>{sh.warehouse.code}</td>
                        <td>{sh.trackingReference ?? '—'}</td>
                        <td>{sh.postedAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {shipments.data.meta.page &&
                  (shipments.data.meta.page.totalPages > 1 || shipmentPage > 1) && (
                    <div className="actions">
                      <button
                        type="button"
                        disabled={shipmentPage <= 1}
                        onClick={() => setShipmentPage((p) => Math.max(1, p - 1))}
                      >
                        Previous
                      </button>
                      <span>
                        Page {shipmentPage} of {shipments.data.meta.page.totalPages}
                      </span>
                      <button
                        type="button"
                        disabled={shipmentPage >= shipments.data.meta.page.totalPages}
                        onClick={() => setShipmentPage((p) => p + 1)}
                      >
                        Next
                      </button>
                    </div>
                  )}
              </>
            )}
          </section>
        </>
      )}

      <ReviewDialog
        open={archiveOpen}
        title={`Archive ${row.businessName}?`}
        description="Archiving retains the address book and history. This cannot be undone here."
        returnFocus={() => archiveButton.current}
        onOpenChange={setArchiveOpen}
      >
        {preview.isPending && <p role="status">Checking archive eligibility�</p>}
        {preview.isError && (
          <p role="alert">
            Archive preview failed.{' '}
            <button type="button" onClick={() => void preview.refetch()}>
              Retry preview
            </button>
          </p>
        )}
        {preview.data && <ArchiveBlockers preview={preview.data.data} />}
        {reviewedRevision !== row.revision && (
          <p role="alert">
            This record changed during review. Close and reopen to review its current version.
          </p>
        )}
        {archive.blocked && (
          <p role="alert">
            The earlier archive is unconfirmed.{' '}
            <button
              type="button"
              onClick={() => void archive.inspect(() => detail.refetch({ throwOnError: true }))}
            >
              Inspect current record
            </button>
          </p>
        )}
        <button type="button" onClick={() => setArchiveOpen(false)}>
          Cancel
        </button>
        <button
          type="button"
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
        </button>
      </ReviewDialog>
    </SectionCard>
  );
}
