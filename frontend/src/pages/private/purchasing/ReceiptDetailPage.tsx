import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { RequestProblem } from '../../../lib/api/transport';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { formatMoney } from '../../../lib/formatters';

export function ReceiptDetailPage() {
  const { receiptId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const query = useQuery({
    queryKey: ['receipt', access.epoch, receiptId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getReceipt(receiptId!, signal),
  });
  const row = query.data?.data;
  return (
    <section className="surface stack">
      <h1>{row?.reference ?? 'Posted receipt'}</h1>
      <Link to="/app/receipts?view=history">Posted receipt history</Link>
      {query.isPending && <p role="status">Loading receipt…</p>}
      {query.isError && (
        <p role="alert">
          {row
            ? 'Refresh failed; the recorded receipt is still shown.'
            : query.error instanceof RequestProblem
              ? query.error.problem.detail
              : 'The receipt is unavailable.'}{' '}
          <button
            type="button"
            onClick={() => {
              void query.refetch();
            }}
          >
            Retry receipt
          </button>
        </p>
      )}
      {row && (
        <>
          <p>This immutable record contains accepted arrivals. It cannot be edited or deleted.</p>
          <dl>
            <dt>Source order</dt>
            <dd>
              <Link to={`/app/purchase-orders/${row.purchaseOrderId}`}>
                {row.purchaseOrderReference}
              </Link>
            </dd>
            <dt>Recorded supplier</dt>
            <dd>
              {row.supplier.businessName} · {row.supplier.contactName} · {row.supplier.email} ·{' '}
              {row.supplier.phone}
            </dd>
            <dt>Recorded receiving warehouse</dt>
            <dd>
              {row.warehouse.code} — {row.warehouse.name}
            </dd>
            <dt>Posted</dt>
            <dd>
              {row.postedAt} by {row.createdBy.displayName}
            </dd>
          </dl>
          {row.lines.map((line) => (
            <section key={line.lineId}>
              <h2>
                {line.product.sku} — {line.product.name}
              </h2>
              <p>
                Received {line.received} {line.product.unit} at recorded unit cost{' '}
                {formatMoney(line.unitCostMinor, row.currency)}.
              </p>
              <ul>
                {line.placements.map((placement) => (
                  <li key={placement.placementId}>
                    {placement.quantity} {line.product.unit} to recorded bin {placement.bin.code}{' '}
                    {placement.bin.name}.{' '}
                    <Link
                      to={`/app/inventory?${new URLSearchParams({ productId: line.product.productId, warehouseId: row.warehouse.warehouseId, binId: placement.bin.binId, state: 'all' })}`}
                    >
                      Current stock
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to={`/app/products/${line.product.productId}`}>Current product metadata</Link>
            </section>
          ))}
          <p>
            Current master records may have changed or been archived:{' '}
            <Link to={`/app/suppliers/${row.supplier.partyId}`}>Supplier</Link> ·{' '}
            <Link to={`/app/warehouses/${row.warehouse.warehouseId}`}>Warehouse</Link>.
          </p>
          <OperationHistoryPanel operationId={row.operationId} />
        </>
      )}
    </section>
  );
}
