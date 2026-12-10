import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useAccess } from '../../app/providers/AccessContext';
import { useCatalogApi } from '../../lib/api/useCatalogApi';

type StockScope = {
  productId?: string;
  warehouseId?: string;
  binId?: string;
  emptySetupHint?: string;
};

export function StockContextSection({ productId, warehouseId, binId, emptySetupHint }: StockScope) {
  const access = useAccess();
  const api = useCatalogApi();
  const [inventoryPage, setInventoryPage] = useState(1);

  const inventoryParams = new URLSearchParams({ page: String(inventoryPage) });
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

  const contextByPair = new Map(
    (inventory.data?.meta.summary?.warehouseContext ?? []).map((ctx) => [
      `${ctx.productId}:${ctx.warehouseId}`,
      ctx,
    ]),
  );

  return (
    <div className="stack">
      <section aria-label="Current stock">
        <h2>Current stock</h2>
        {inventory.data?.meta.page && (
          <p>
            Page {inventory.data.meta.page.number} of {inventory.data.meta.page.totalPages || 1};
            showing {inventory.data.data.length} of {inventory.data.meta.page.totalRows} matching
            bin balances.
          </p>
        )}
        {inventory.isPending && <p role="status">Loading stock balances…</p>}
        {inventory.isError && <p role="alert">Stock balances are unavailable.</p>}
        {inventory.data && inventory.data.data.length === 0 && (
          <p>{emptySetupHint ?? 'No active stock locations match this record yet.'}</p>
        )}
        {inventory.data && inventory.data.data.length > 0 && (
          <table>
            <thead>
              <tr>
                {!productId && <th>Product</th>}
                {!warehouseId && <th>Warehouse</th>}
                {!binId && <th>Bin</th>}
                <th>On hand</th>
                <th>Reserved</th>
                <th>Available</th>
                <th>Incoming PO</th>
                <th>In transit (in/out)</th>
              </tr>
            </thead>
            <tbody>
              {inventory.data.data.map((row) => {
                const ctx = contextByPair.get(
                  `${row.product.productId}:${row.warehouse.warehouseId}`,
                );
                return (
                  <tr key={row.displayKey}>
                    {!productId && (
                      <td>
                        <Link to={`/app/products/${row.product.productId}`}>
                          {row.product.sku} — {row.product.name} ({row.product.unit})
                        </Link>
                      </td>
                    )}
                    {!warehouseId && (
                      <td>
                        <Link to={`/app/warehouses/${row.warehouse.warehouseId}`}>
                          {row.warehouse.code}
                        </Link>
                      </td>
                    )}
                    {!binId && (
                      <td>
                        {row.bin ? (
                          <Link
                            to={`/app/warehouses/${row.warehouse.warehouseId}/bins/${row.bin.binId}`}
                          >
                            {row.bin.code}
                          </Link>
                        ) : (
                          'No bin balances (known zero)'
                        )}
                      </td>
                    )}
                    <td>
                      {row.onHand} {row.product.unit}
                    </td>
                    <td>{row.reserved}</td>
                    <td>{row.available}</td>
                    <td>{ctx?.incomingPurchases ?? 'Unavailable'}</td>
                    <td>
                      {ctx?.inboundTransit ?? 'Unavailable'} /{' '}
                      {ctx?.outboundTransit ?? 'Unavailable'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
        {inventory.data?.meta.page &&
          (inventory.data.meta.page.totalPages > 1 || inventoryPage > 1) && (
            <div className="actions">
              <button
                type="button"
                disabled={!inventory.data.meta.page.hasPrevious || inventory.isFetching}
                onClick={() => setInventoryPage((page) => page - 1)}
              >
                Previous stock page
              </button>
              <button
                type="button"
                disabled={!inventory.data.meta.page.hasNext || inventory.isFetching}
                onClick={() => setInventoryPage((page) => page + 1)}
              >
                Next stock page
              </button>
            </div>
          )}
      </section>

      <section aria-label="Stock movements">
        <h2>Recent stock movements</h2>
        {movements.data?.meta.page && (
          <p>
            Latest {movements.data.data.length} of {movements.data.meta.page.totalRows} matching
            movements.
          </p>
        )}
        {movements.isPending && <p role="status">Loading movements…</p>}
        {movements.isError && <p role="alert">Movement history is unavailable.</p>}
        {movements.data && movements.data.data.length === 0 && (
          <p>No posted stock movements recorded yet.</p>
        )}
        {movements.data && movements.data.data.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Posted</th>
                <th>Type</th>
                <th>Source</th>
                {!productId && <th>Product</th>}
                <th>Bin</th>
                <th>Delta</th>
              </tr>
            </thead>
            <tbody>
              {movements.data.data.map((m) => (
                <tr key={m.id}>
                  <td>{m.postedAt}</td>
                  <td>{m.type}</td>
                  <td>{m.source.reference}</td>
                  {!productId && (
                    <td>
                      <Link to={`/app/products/${m.product.productId}`}>{m.product.sku}</Link>
                    </td>
                  )}
                  <td>
                    <Link to={`/app/warehouses/${m.warehouse.warehouseId}/bins/${m.bin.binId}`}>
                      {m.warehouse.code} / {m.bin.code}
                    </Link>
                  </td>
                  <td>
                    {m.quantityDelta > 0 ? `+${m.quantityDelta}` : m.quantityDelta} {m.product.unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
