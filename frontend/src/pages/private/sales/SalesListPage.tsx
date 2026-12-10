import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
import { SO_STATUSES, type SOListRow } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { ServerTable } from '../../../components/tables/ServerTable';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { salesPolicy, salesApiParams } from '../../../features/sales/readPolicy';
import { formatMoney } from '../../../lib/formatters';
const columns: ColumnDef<SOListRow>[] = [
  {
    id: 'reference',
    header: 'Reference',
    cell: ({ row }) => (
      <Link to={`/app/sales-orders/${row.original.id}`}>{row.original.reference}</Link>
    ),
  },
  {
    id: 'customer',
    header: 'Recorded customer',
    enableSorting: false,
    cell: ({ row }) => row.original.customer.businessName,
  },
  {
    id: 'warehouse',
    header: 'Recorded warehouse',
    enableSorting: false,
    cell: ({ row }) => row.original.warehouse.code,
  },
  { id: 'ship-date', header: 'Ship date', accessorKey: 'shipDate' },
  { accessorKey: 'status', header: 'Status', enableSorting: false },
  {
    id: 'amount',
    header: 'Amount',
    enableSorting: false,
    cell: ({ row }) => formatMoney(row.original.totalAmountMinor, row.original.currency),
  },
];
export function SalesListPage() {
  const access = useAccess(),
    api = useCatalogApi(),
    list = useReadList(salesPolicy);
  const params = list.applied ? salesApiParams(list.applied) : null;
  const query = useQuery({
    queryKey: ['sales-orders', access.epoch, params?.toString()],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) => api.listSalesOrders(params!, signal),
  });
  const filters = list.applied?.filters ?? {};
  const filter = (key: string, value: string | null) => {
    const next = { ...filters };
    if (value) next[key] = value;
    else delete next[key];
    if (key === 'warehouseId') delete next.warehouseScope;
    list.apply({ filters: next });
  };
  return (
    <section className="surface stack">
      <h1>Sales orders</h1>
      <Link to="/app/sales-orders/new">New sales Draft</Link>
      <label>
        Search reference or customer
        <input {...list.searchInput} disabled={!list.applied} />
      </label>
      {list.applied && (
        <div className="list-toolbar">
          <MasterPicker
            family="customer"
            label="Customer filter"
            inputId="sales-customer-filter"
            state="all"
            selection={
              filters.customerId
                ? { id: filters.customerId, label: `Customer ${filters.customerId}` }
                : null
            }
            onPick={(r) => filter('customerId', r.id)}
            clear={() => filter('customerId', null)}
          />
          <MasterPicker
            family="warehouse"
            label="Warehouse filter"
            inputId="sales-warehouse-filter"
            state="all"
            selection={
              filters.warehouseId
                ? { id: filters.warehouseId, label: `Warehouse ${filters.warehouseId}` }
                : null
            }
            onPick={(r) => filter('warehouseId', r.id)}
            clear={() => filter('warehouseId', null)}
          />
          {!filters.warehouseId && (
            <label>
              <input
                type="checkbox"
                checked={filters.warehouseScope === 'active'}
                onChange={(e) => filter('warehouseScope', e.target.checked ? 'active' : null)}
              />
              Active warehouses only
            </label>
          )}
          <fieldset>
            <legend>Statuses</legend>
            {SO_STATUSES.map((s) => (
              <label key={s}>
                <input
                  type="checkbox"
                  checked={filters.status?.split(',').includes(s) ?? false}
                  onChange={(e) => {
                    const set = new Set(filters.status?.split(',') ?? []);
                    if (e.target.checked) set.add(s);
                    else set.delete(s);
                    filter('status', SO_STATUSES.filter((s) => set.has(s)).join(',') || null);
                  }}
                />
                {s}
              </label>
            ))}
          </fieldset>
          {['from', 'to'].map((key) => (
            <label key={key}>
              Ship date {key}
              <input
                type="date"
                value={filters[key] ?? ''}
                onChange={(e) => filter(key, e.target.value || null)}
              />
            </label>
          ))}
        </div>
      )}
      <Link to="/app/sales-orders">Clear filters</Link>
      {!params && <p role="alert">Invalid filters. Clear them to load results.</p>}
      <ServerTable
        caption="Sales orders"
        rows={query.data?.data ?? []}
        columns={columns}
        rowId={(r) => r.id}
        state={
          !params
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
                    : 'ready'
        }
        page={list.applied?.page ?? 1}
        pageSize={list.applied?.pageSize ?? 25}
        totalRows={query.data?.meta.page?.totalRows ?? 0}
        sorting={
          list.applied
            ? [{ id: list.applied.sort.replace(/^-/, ''), desc: list.applied.sort.startsWith('-') }]
            : []
        }
        onPage={(page, pageSize) => list.apply({ page, pageSize: pageSize as 25 | 50 | 100 })}
        onSort={(sort) => {
          if (sort[0]) list.apply({ sort: `${sort[0].desc ? '-' : ''}${sort[0].id}` });
        }}
        retry={() => {
          void query.refetch();
        }}
      />
    </section>
  );
}
