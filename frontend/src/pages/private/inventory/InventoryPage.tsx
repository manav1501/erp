import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
import type { InventoryRow } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { ServerTable } from '../../../components/tables/ServerTable';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { inventoryPolicy, stockApiParams } from '../../../features/inventory/readPolicy';
import { ReportHeader } from '../../../features/reports/ReportHeader';
import { StockFilters } from '../../../features/inventory/StockFilters';

const columns: ColumnDef<InventoryRow>[] = [
  {
    id: 'sku',
    header: 'SKU',
    cell: ({ row }) => (
      <Link to={`/app/products/${row.original.product.productId}`}>{row.original.product.sku}</Link>
    ),
  },
  { id: 'name', header: 'Product', cell: ({ row }) => row.original.product.name },
  {
    id: 'warehouse',
    header: 'Warehouse',
    cell: ({ row }) => (
      <Link to={`/app/warehouses/${row.original.warehouse.warehouseId}`}>
        {row.original.warehouse.code}
      </Link>
    ),
  },
  {
    id: 'bin',
    header: 'Bin',
    cell: ({ row }) =>
      row.original.bin ? (
        <Link
          to={`/app/warehouses/${row.original.warehouse.warehouseId}/bins/${row.original.bin.binId}`}
        >
          {row.original.bin.code}
        </Link>
      ) : (
        'No bin balances'
      ),
  },
  { id: 'on-hand', accessorKey: 'onHand', header: 'On hand' },
  { accessorKey: 'reserved', header: 'Reserved' },
  { accessorKey: 'available', header: 'Available' },
  {
    id: 'unit',
    header: 'Unit',
    enableSorting: false,
    cell: ({ row }) => row.original.product.unit,
  },
  {
    id: 'context',
    header: 'History',
    enableSorting: false,
    cell: ({ row }) => (
      <>
        <span>{row.original.kind !== 'balance' ? 'Known zero · ' : ''}</span>
        <Link
          to={`/app/movements?${new URLSearchParams({ productId: row.original.product.productId, warehouseId: row.original.warehouse.warehouseId, ...(row.original.bin ? { binId: row.original.bin.binId } : {}) })}`}
        >
          Movements
        </Link>
      </>
    ),
  },
];
export function InventoryPage({ report = false }: { report?: boolean }) {
  const access = useAccess();
  const api = useCatalogApi();
  const list = useReadList(inventoryPolicy);
  const params = list.applied ? stockApiParams(list.applied, false) : null;
  const query = useQuery({
    queryKey: [
      report ? 'reports' : 'inventory',
      access.epoch,
      report ? 'current-inventory' : 'stock',
      params?.toString(),
    ],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) =>
      report ? api.listInventoryReport(params!, signal) : api.listInventory(params!, signal),
  });
  const state = !params
    ? 'gated'
    : query.isPaused
      ? 'paused'
      : query.isPending
        ? 'loading'
        : query.isError
          ? query.data
            ? 'stale'
            : 'failed'
          : query.isFetching
            ? 'refreshing'
            : 'ready';
  return (
    <section className="surface stack">
      <h1>{report ? 'Current inventory report' : 'Inventory'}</h1>
      {report && <ReportHeader kind="current-inventory" params={params} />}
      {query.data?.meta.observation && (
        <p>
          Observed {query.data.meta.observation.observedAt} ({query.data.meta.observation.timezone}
          ); one response snapshot.
        </p>
      )}
      <p>
        Available = on hand − reserved. Incoming purchases and stock in transit are shown
        separately.
      </p>
      <label>
        Search inventory
        <input {...list.searchInput} disabled={!list.applied} />
      </label>
      {list.applied && (
        <>
          <StockFilters applied={list.applied} change={(filters) => list.apply({ filters })} />
          <div className="list-toolbar">
            <label>
              Status
              <select
                value={list.applied.filters.state ?? 'active'}
                onChange={(event) =>
                  list.apply({ filters: { ...list.applied!.filters, state: event.target.value } })
                }
              >
                <option value="active">Active</option>
                <option value="archived">Archived records</option>
                <option value="all">All</option>
              </select>
            </label>
            <label>
              Stock level
              <select
                value={list.applied.filters.lowStock ?? ''}
                onChange={(event) => {
                  const filters = { ...list.applied!.filters };
                  if (event.target.value) filters.lowStock = event.target.value;
                  else delete filters.lowStock;
                  list.apply({ filters });
                }}
              >
                <option value="">All levels</option>
                <option value="true">Low stock</option>
                <option value="false">Above threshold</option>
              </select>
            </label>
          </div>
        </>
      )}
      {!params && (
        <p role="alert">
          This inventory URL contains invalid or incompatible filters.{' '}
          <button type="button" onClick={list.clear}>
            Clear filters
          </button>
        </p>
      )}
      <ServerTable
        caption="Inventory balances"
        rows={query.data?.data ?? []}
        columns={columns}
        rowId={(row) => row.displayKey}
        state={state}
        page={list.applied?.page ?? 1}
        pageSize={list.applied?.pageSize ?? 25}
        totalRows={query.data?.meta.page?.totalRows ?? 0}
        sorting={
          list.applied
            ? [{ id: list.applied.sort.replace(/^-/, ''), desc: list.applied.sort.startsWith('-') }]
            : []
        }
        onPage={(page, size) => list.apply({ page, pageSize: size as 25 | 50 | 100 })}
        onSort={(next) => {
          if (next[0]) list.apply({ sort: `${next[0].desc ? '-' : ''}${next[0].id}` });
        }}
        retry={() => {
          void query.refetch();
        }}
      />
      {query.data?.meta.summary && (
        <section>
          <h2>Totals for products on this page</h2>
          <p>
            {query.data.meta.summary.distinctProducts} matching products. Each total covers all
            matching pages for that product and unit.
          </p>
          <ul>
            {query.data.meta.summary.groups.map((group) => (
              <li key={`${group.key.productId}:${group.key.unit}`}>
                {
                  query.data!.data.find((row) => row.product.productId === group.key.productId)
                    ?.product.sku
                }{' '}
                ({group.key.unit}): on hand {group.onHand}, reserved {group.reserved}, available{' '}
                {group.available}
              </li>
            ))}
          </ul>
          <h2>Warehouse context</h2>
          <p>Product and warehouse totals; these quantities are not bin stock.</p>
          <ul>
            {query.data.meta.summary.warehouseContext.map((context) => {
              const row = query.data!.data.find(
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
        </section>
      )}
    </section>
  );
}
