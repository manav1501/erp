import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { COUNT_STATUSES, type CountRow } from '@stockroom/contracts';
import type { ColumnDef } from '@tanstack/react-table';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { ServerTable } from '../../../components/tables/ServerTable';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { countPolicy, countApiParams } from '../../../features/counts/readPolicy';
const columns: ColumnDef<CountRow>[] = [
  {
    id: 'reference',
    header: 'Reference',
    enableSorting: false,
    cell: ({ row }) => <Link to={`/app/counts/${row.original.id}`}>{row.original.reference}</Link>,
  },
  {
    id: 'warehouse',
    header: 'Recorded warehouse',
    enableSorting: false,
    cell: ({ row }) => row.original.warehouse.code,
  },
  {
    id: 'bin',
    header: 'Recorded bin',
    enableSorting: false,
    cell: ({ row }) => row.original.bin.code,
  },
  { accessorKey: 'status', header: 'Status', enableSorting: false },
  { accessorKey: 'lineCount', header: 'Products', enableSorting: false },
  { accessorKey: 'createdAt', header: 'Created instant', enableSorting: false },
];
export function CountListPage() {
  const access = useAccess(),
    api = useCatalogApi(),
    navigate = useNavigate(),
    list = useReadList(countPolicy),
    params = list.applied ? countApiParams(list.applied) : null;
  const query = useQuery({
    queryKey: ['counts', access.epoch, params?.toString()],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) => api.listCounts(params!, signal),
  });
  const filters = list.applied?.filters ?? {};
  const filter = (key: string, value: string | null) => {
    const next = { ...filters };
    if (value) next[key] = value;
    else delete next[key];
    if (key === 'warehouseId') delete next.binId;
    list.apply({ filters: next });
  };
  return (
    <section className="surface stack">
      <h1>Stock counts</h1>
      <Link to="/app/counts/new">Capture a new fixed count</Link>
      <p>
        Count physical stock in one bin. Capture and review do not freeze stock. Created dates use{' '}
        {access.me?.workspace.timezone}.
      </p>
      <label>
        Search count reference
        <input {...list.searchInput} disabled={!list.applied} />
      </label>
      {list.applied && (
        <div className="list-toolbar">
          <MasterPicker
            family="warehouse"
            label="Warehouse filter"
            inputId="count-warehouse-filter"
            state="all"
            selection={
              filters.warehouseId ? { id: filters.warehouseId, label: filters.warehouseId } : null
            }
            onPick={(r) => filter('warehouseId', r.id)}
            clear={() => filter('warehouseId', null)}
          />
          {filters.warehouseId && (
            <MasterPicker
              family="bin"
              warehouseId={filters.warehouseId}
              label="Bin filter"
              inputId="count-bin-filter"
              state="all"
              selection={filters.binId ? { id: filters.binId, label: filters.binId } : null}
              onPick={(r) => filter('binId', r.id)}
              clear={() => filter('binId', null)}
            />
          )}
          <MasterPicker
            family="product"
            label="Product filter"
            inputId="count-product-filter"
            state="all"
            selection={
              filters.productId ? { id: filters.productId, label: filters.productId } : null
            }
            onPick={(r) => filter('productId', r.id)}
            clear={() => filter('productId', null)}
          />
          <fieldset>
            <legend>Statuses</legend>
            {COUNT_STATUSES.map((s) => (
              <label key={s}>
                <input
                  type="checkbox"
                  checked={filters.status?.split(',').includes(s) ?? false}
                  onChange={(e) => {
                    const set = new Set(filters.status?.split(',') ?? []);
                    if (e.target.checked) set.add(s);
                    else set.delete(s);
                    filter('status', COUNT_STATUSES.filter((s) => set.has(s)).join(',') || null);
                  }}
                />
                {s}
              </label>
            ))}
          </fieldset>
          {['from', 'to'].map((k) => (
            <label key={k}>
              Created date {k}
              <input
                type="date"
                value={filters[k] ?? ''}
                onChange={(e) => filter(k, e.target.value || null)}
              />
            </label>
          ))}
        </div>
      )}
      <button onClick={() => navigate('/app/counts')}>Clear filters</button>
      {!params && <p role="alert">Invalid filters. Clear them to load counts.</p>}
      <ServerTable
        caption="Stock counts"
        columns={columns}
        rows={query.data?.data ?? []}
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
        sorting={[]}
        onPage={(page, pageSize) => list.apply({ page, pageSize: pageSize as 25 | 50 | 100 })}
        onSort={() => {}}
        retry={() => {
          void query.refetch();
        }}
      />
    </section>
  );
}
