import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { RequestProblem } from '../../../lib/api/transport';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { formatMoney } from '../../../lib/formatters';
import { Button } from '../../../components/ui/button';
import { Card, SectionCard } from '../../../components/ui/card';
import { PageHeader } from '../../../components/ui/page-header';
import { StatusBadge } from '../../../components/ui/badge';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

const linkOutline = 'no-underline hover:no-underline hover:text-[var(--sr-color-foreground)]';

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
    <SectionCard className="sr-enter">
      <div className="stack">
        <PageHeader
          title={
            <span className="inline-flex flex-wrap items-center gap-2">
              {row?.reference ?? 'Posted receipt'}
              {row && <StatusBadge label="Posted" />}
            </span>
          }
          description={
            row
              ? 'This immutable record contains accepted arrivals. It cannot be edited or deleted.'
              : undefined
          }
          actions={
            <Button asChild variant="outline" size="compact" className={linkOutline}>
              <Link to="/app/receipts?view=history">
                <ArrowLeft className="size-4" aria-hidden />
                Posted receipt history
              </Link>
            </Button>
          }
        />
        {query.isPending && <InlineNotice tone="info">Loading receipt…</InlineNotice>}
        {query.isError && (
          <InlineNotice tone="danger">
            {row
              ? 'Refresh failed; the recorded receipt is still shown.'
              : query.error instanceof RequestProblem
                ? query.error.problem.detail
                : 'The receipt is unavailable.'}{' '}
            <Button
              type="button"
              variant="outline"
              size="compact"
              onClick={() => {
                void query.refetch();
              }}
            >
              Retry receipt
            </Button>
          </InlineNotice>
        )}
        {row && (
          <>
            <dl className="grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Source order
                </dt>
                <dd>
                  <Link to={`/app/purchase-orders/${row.purchaseOrderId}`}>
                    {row.purchaseOrderReference}
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Recorded supplier
                </dt>
                <dd>
                  {row.supplier.businessName} · {row.supplier.contactName} · {row.supplier.email} ·{' '}
                  {row.supplier.phone}
                </dd>
              </div>
              <div>
                <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Recorded receiving warehouse
                </dt>
                <dd>
                  {row.warehouse.code} — {row.warehouse.name}
                </dd>
              </div>
              <div>
                <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Posted
                </dt>
                <dd>
                  {row.postedAt} by {row.createdBy.displayName}
                </dd>
              </div>
            </dl>
            {row.lines.map((line) => (
              <Card key={line.lineId} className="p-[var(--sr-space-4)] stack">
                <h2>
                  {line.product.sku} — {line.product.name}
                </h2>
                <p>
                  Received {line.received} {line.product.unit} at recorded unit cost{' '}
                  {formatMoney(line.unitCostMinor, row.currency)}.
                </p>
                <ul className="grid gap-1">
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
                <Button asChild variant="link" size="compact">
                  <Link to={`/app/products/${line.product.productId}`}>Current product metadata</Link>
                </Button>
              </Card>
            ))}
            <p>
              Current master records may have changed or been archived:{' '}
              <Link to={`/app/suppliers/${row.supplier.partyId}`}>Supplier</Link> ·{' '}
              <Link to={`/app/warehouses/${row.warehouse.warehouseId}`}>Warehouse</Link>.
            </p>
            <OperationHistoryPanel operationId={row.operationId} />
          </>
        )}
      </div>
    </SectionCard>
  );
}
