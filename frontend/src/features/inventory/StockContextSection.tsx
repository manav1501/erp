import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useAccess } from '../../app/providers/AccessContext';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
import { Button } from '../../components/ui/button';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { SimpleDataTable } from '../../components/tables/SimpleDataTable';
import { StatusBadge } from '../../components/ui/badge';

type StockScope = {
  productId?: string;
  warehouseId?: string;
  binId?: string;
  emptySetupHint?: string;
};

const subsectionTitle =
  'text-[length:var(--sr-type-section-size)] font-semibold tracking-[var(--sr-tracking-heading)]';

export function StockContextSection({ productId, warehouseId, binId, emptySetupHint }: StockScope) {
  const access = useAccess();
  const api = useCatalogApi();
  const [inventoryPage, setInventoryPage] = useState(1);

  const inventoryParams = new URLSearchParams({ page: String(inventoryPage), state: 'all' });
  if (productId) inventoryParams.set('productId', productId);
  if (warehouseId) inventoryParams.set('warehouseId', warehouseId);
  if (binId) inventoryParams.set('binId', binId);

  const movementParams = new URLSearchParams();
  if (productId) movementParams.set('productId', productId);
  if (warehouseId) movementParams.set('warehouseId', warehouseId);
  if (binId) movementParams.set('binId', binId);

  const inventory = useQuery({
    queryKey: [
      'inventory-context',
      access.epoch,
      productId ?? '',
      warehouseId ?? '',
      binId ?? '',
      inventoryPage,
    ],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.listInventory(inventoryParams, signal),
  });

  const movements = useQuery({
    queryKey: ['movements-context', access.epoch, productId ?? '', warehouseId ?? '', binId ?? ''],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.listMovements(movementParams, signal),
  });

  const inventoryFooter =
    inventory.data?.meta.page && (inventory.data.meta.page.totalPages > 1 || inventoryPage > 1) ? (
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="compact"
          disabled={!inventory.data.meta.page.hasPrevious || inventory.isFetching}
          onClick={() => setInventoryPage((page) => page - 1)}
        >
          Previous
        </Button>
        <span className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          Page {inventory.data.meta.page.number} of {inventory.data.meta.page.totalPages || 1}
        </span>
        <Button
          type="button"
          variant="outline"
          size="compact"
          disabled={!inventory.data.meta.page.hasNext || inventory.isFetching}
          onClick={() => setInventoryPage((page) => page + 1)}
        >
          Next
        </Button>
      </div>
    ) : null;

  return (
    <div className="grid gap-[var(--sr-space-5)]">
      <section aria-label="Current stock" className="grid gap-3">
        <h3 className={subsectionTitle}>Current stock</h3>
        {inventory.data?.meta.page && (
          <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            Showing {inventory.data.data.length} of {inventory.data.meta.page.totalRows} matching bin
            balances.
          </p>
        )}
        {inventory.isPending && <InlineNotice tone="info">Loading stock balances…</InlineNotice>}
        {inventory.isError && (
          <InlineNotice tone="danger">
            {inventory.data
              ? 'Stock refresh failed; showing the last read balances.'
              : 'Stock balances are unavailable.'}{' '}
            <Button
              type="button"
              variant="outline"
              size="compact"
              onClick={() => {
                void inventory.refetch();
              }}
            >
              Retry stock
            </Button>
          </InlineNotice>
        )}
        {inventory.data && (
          <SimpleDataTable
            caption="Current stock balances"
            rows={inventory.data.data}
            rowId={(row) => row.displayKey}
            empty={emptySetupHint ?? 'No active stock locations match this record yet.'}
            columns={[
              ...(!productId
                ? [
                    {
                      id: 'product',
                      header: 'Product',
                      cell: (row: (typeof inventory.data.data)[number]) => (
                        <Link
                          className="font-medium no-underline hover:underline"
                          to={`/app/products/${row.product.productId}`}
                        >
                          {row.product.sku} — {row.product.name} ({row.product.unit})
                        </Link>
                      ),
                    },
                  ]
                : []),
              ...(!warehouseId
                ? [
                    {
                      id: 'warehouse',
                      header: 'Warehouse',
                      cell: (row: (typeof inventory.data.data)[number]) => (
                        <Link
                          className="font-medium no-underline hover:underline"
                          to={`/app/warehouses/${row.warehouse.warehouseId}`}
                        >
                          {row.warehouse.code}
                        </Link>
                      ),
                    },
                  ]
                : []),
              ...(!binId
                ? [
                    {
                      id: 'bin',
                      header: 'Bin',
                      cell: (row: (typeof inventory.data.data)[number]) =>
                        row.bin ? (
                          <Link
                            className="font-medium no-underline hover:underline"
                            to={`/app/warehouses/${row.warehouse.warehouseId}/bins/${row.bin.binId}`}
                          >
                            {row.bin.code}
                          </Link>
                        ) : (
                          'No bin balances (known zero)'
                        ),
                    },
                  ]
                : []),
              {
                id: 'onHand',
                header: 'On hand',
                align: 'right',
                variant: 'numeric',
                cell: (row) => `${row.onHand} ${row.product.unit}`,
              },
              {
                id: 'reserved',
                header: 'Reserved',
                align: 'right',
                variant: 'numeric',
                cell: (row) => row.reserved,
              },
              {
                id: 'available',
                header: 'Available',
                align: 'right',
                variant: 'numeric',
                cell: (row) => row.available,
              },
            ]}
            footer={inventoryFooter}
          />
        )}
        {inventory.data?.meta.summary && inventory.data.meta.summary.warehouseContext.length > 0 && (
          <div className="grid gap-2">
            <h4 className="text-[length:var(--sr-type-label-size)] font-semibold">Warehouse context</h4>
            <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
              These product/warehouse quantities are separate from bin stock.
            </p>
            <ul className="grid gap-1 text-[length:var(--sr-type-small-size)]">
              {inventory.data.meta.summary.warehouseContext.map((context) => {
                const row = inventory.data!.data.find(
                  (item) =>
                    item.product.productId === context.productId &&
                    item.warehouse.warehouseId === context.warehouseId,
                );
                return (
                  <li key={`${context.productId}:${context.warehouseId}`}>
                    {row?.product.sku} / {row?.warehouse.code}: incoming purchases{' '}
                    {context.incomingPurchases}; transit inbound {context.inboundTransit}, outbound{' '}
                    {context.outboundTransit}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        <Button asChild variant="link" size="compact" className="w-fit">
          <Link to={`/app/inventory?${inventoryParams}`}>Browse matching inventory</Link>
        </Button>
      </section>

      <section aria-label="Stock movements" className="grid gap-3">
        <h3 className={subsectionTitle}>Recent stock movements</h3>
        <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          At most the latest 25 matching movements are shown here.
        </p>
        <Button asChild variant="link" size="compact" className="w-fit">
          <Link to={`/app/movements?${movementParams}`}>Browse all matching movements</Link>
        </Button>
        {movements.data?.meta.page && (
          <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            Latest {movements.data.data.length} of {movements.data.meta.page.totalRows} matching
            movements.
          </p>
        )}
        {movements.isPending && <InlineNotice tone="info">Loading movements…</InlineNotice>}
        {movements.isError && (
          <InlineNotice tone="danger">
            {movements.data
              ? 'History refresh failed; showing the last read movements.'
              : 'Movement history is unavailable.'}{' '}
            <Button
              type="button"
              variant="outline"
              size="compact"
              onClick={() => {
                void movements.refetch();
              }}
            >
              Retry movements
            </Button>
          </InlineNotice>
        )}
        {movements.data && (
          <SimpleDataTable
            caption="Recent stock movements"
            rows={movements.data.data}
            rowId={(m) => m.id}
            empty="No posted stock movements recorded yet."
            columns={[
              {
                id: 'posted',
                header: 'Posted',
                cell: (m) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/movements/${m.id}`}>
                    {m.postedAt}
                  </Link>
                ),
              },
              {
                id: 'type',
                header: 'Type',
                cell: (m) => <StatusBadge label={m.type} />,
              },
              {
                id: 'source',
                header: 'Source',
                cell: (m) => m.source.reference,
              },
              ...(!productId
                ? [
                    {
                      id: 'product',
                      header: 'Product',
                      cell: (m: (typeof movements.data.data)[number]) => (
                        <Link
                          className="font-medium no-underline hover:underline"
                          to={`/app/products/${m.product.productId}`}
                        >
                          {m.product.sku}
                        </Link>
                      ),
                    },
                  ]
                : []),
              {
                id: 'bin',
                header: 'Bin',
                cell: (m) => (
                  <Link
                    className="font-medium no-underline hover:underline"
                    to={`/app/warehouses/${m.warehouse.warehouseId}/bins/${m.bin.binId}`}
                  >
                    {m.warehouse.code} / {m.bin.code}
                  </Link>
                ),
              },
              {
                id: 'delta',
                header: 'Delta',
                align: 'right',
                variant: 'numeric',
                cell: (m) =>
                  `${m.quantityDelta > 0 ? `+${m.quantityDelta}` : m.quantityDelta} ${m.product.unit}`,
              },
            ]}
          />
        )}
      </section>
    </div>
  );
}