import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { RequestProblem } from '../../../lib/api/transport';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { formatMoney } from '../../../lib/formatters';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { DetailPageShell } from '../../../components/layout/DetailPageShell';
import { DefinitionList } from '../../../components/ui/definition-list';
import { SimpleDataTable } from '../../../components/tables/SimpleDataTable';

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
    <DetailPageShell
      title={row?.reference ?? 'Posted receipt'}
      description={
        row
          ? 'This immutable record contains accepted arrivals. It cannot be edited or deleted.'
          : undefined
      }
      status={row ? <StatusBadge label="Posted" /> : undefined}
      actions={
        <Button asChild variant="outline" size="compact" className={linkOutline}>
          <Link to="/app/receipts?view=history">
            <ArrowLeft className="size-4" aria-hidden />
            Posted receipt history
          </Link>
        </Button>
      }
    >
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
          <SectionCard title="Receipt details">
            <DefinitionList
              items={[
                {
                  label: 'Source order',
                  value: (
                    <Link className="font-medium no-underline hover:underline" to={`/app/purchase-orders/${row.purchaseOrderId}`}>
                      {row.purchaseOrderReference}
                    </Link>
                  ),
                },
                {
                  label: 'Recorded supplier',
                  value: `${row.supplier.businessName} · ${row.supplier.contactName} · ${row.supplier.email} · ${row.supplier.phone}`,
                },
                {
                  label: 'Recorded receiving warehouse',
                  value: `${row.warehouse.code} — ${row.warehouse.name}`,
                },
                {
                  label: 'Posted',
                  value: `${row.postedAt} by ${row.createdBy.displayName}`,
                },
              ]}
            />
          </SectionCard>

          <SectionCard title="Recorded receipt lines">
            <SimpleDataTable
              caption="Receipt lines and placements"
              rows={row.lines}
              rowId={(line) => line.lineId}
              empty="No lines recorded."
              columns={[
                {
                  id: 'product',
                  header: 'Product',
                  cell: (line) => (
                    <div className="grid gap-1">
                      <span>
                        {line.product.sku} — {line.product.name}
                      </span>
                      <Button asChild variant="link" size="compact" className="w-fit">
                        <Link to={`/app/products/${line.product.productId}`}>Current product metadata</Link>
                      </Button>
                    </div>
                  ),
                },
                {
                  id: 'received',
                  header: 'Received',
                  align: 'right',
                  variant: 'numeric',
                  cell: (line) => `${line.received} ${line.product.unit}`,
                },
                {
                  id: 'cost',
                  header: 'Unit cost',
                  align: 'right',
                  variant: 'numeric',
                  cell: (line) => formatMoney(line.unitCostMinor, row.currency),
                },
                {
                  id: 'placements',
                  header: 'Placements',
                  cell: (line) => (
                    <ul className="grid gap-1">
                      {line.placements.map((placement) => (
                        <li key={placement.placementId} className="text-[length:var(--sr-type-small-size)]">
                          {placement.quantity} {line.product.unit} to {placement.bin.code}{' '}
                          {placement.bin.name}.{' '}
                          <Link
                            className="font-medium no-underline hover:underline"
                            to={`/app/inventory?${new URLSearchParams({
                              productId: line.product.productId,
                              warehouseId: row.warehouse.warehouseId,
                              binId: placement.bin.binId,
                              state: 'all',
                            })}`}
                          >
                            Current stock
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ),
                },
              ]}
            />
          </SectionCard>

          <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            Current master records may have changed or been archived:{' '}
            <Link className="font-medium no-underline hover:underline" to={`/app/suppliers/${row.supplier.partyId}`}>
              Supplier
            </Link>{' '}
            ·{' '}
            <Link className="font-medium no-underline hover:underline" to={`/app/warehouses/${row.warehouse.warehouseId}`}>
              Warehouse
            </Link>
            .
          </p>
          <OperationHistoryPanel operationId={row.operationId} />
        </>
      )}
    </DetailPageShell>
  );
}