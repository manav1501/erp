import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
import type { TransferRow } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { ServerTable } from '../../../components/tables/ServerTable';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import {
  TRANSFER_FILTER_STATUSES,
  transferPolicy,
  transferApiParams,
} from '../../../features/transfers/readPolicy';
const columns: ColumnDef<TransferRow>[] = [
  {
    id: 'reference',
    header: 'Reference',
    enableSorting: false,
    cell: ({ row }) => (
      <Link to={`/app/transfers/${row.original.id}`}>{row.original.reference}</Link>
    ),
  },
  {
    id: 'source',
    header: 'Recorded source',
    enableSorting: false,
    cell: ({ row }) => row.original.sourceWarehouse.code,
  },
  {
    id: 'destination',
    header: 'Recorded destination',
    enableSorting: false,
    cell: ({ row }) => row.original.destinationWarehouse.code,
  },
  { accessorKey: 'status', header: 'Status', enableSorting: false },
  { accessorKey: 'lineCount', header: 'Product lines', enableSorting: false },
  { accessorKey: 'createdAt', header: 'Created instant', enableSorting: false },
];
export function TransferListPage() {
  const access = useAccess(),
    api = useCatalogApi(),
    navigate = useNavigate(),
    list = useReadList(transferPolicy);
  const params = list.applied ? transferApiParams(list.applied) : null;
  const query = useQuery({
    queryKey: ['transfers', access.epoch, params?.toString()],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) => api.listTransfers(params!, signal),
  });
  const filters = list.applied?.filters ?? {};
  const filter = (key: string, value: string | null) => {
    const next = { ...filters };
    if (value) next[key] = value;
    else delete next[key];
    list.apply({ filters: next });
  };
  return (
    <section className="surface stack">
      <h1>Transfers</h1>
      {access.me?.workspace.plan === 'pro' ? (
        <Link to="/app/transfers/new">New transfer Draft</Link>
      ) : (
        <p>
          New transfer work requires Pro. Existing authorized history remains readable.{' '}
          <Link to="/app/settings">Review plan</Link>
        </p>
      )}
      <p>
        Draft and In Transit are unfinished work. Transit is unavailable at both warehouses.
        Created-date filters use {access.me?.workspace.timezone}.
      </p>
      <label>
        Search transfer reference
        <input {...list.searchInput} disabled={!list.applied} />
      </label>
      {list.applied && (
        <div className="list-toolbar">
          {(['sourceWarehouseId', 'destinationWarehouseId'] as const).map((side) => (
            <MasterPicker
              key={side}
              family="warehouse"
              label={
                side === 'sourceWarehouseId'
                  ? 'Source warehouse filter'
                  : 'Destination warehouse filter'
              }
              inputId={side}
              state="all"
              selection={
                filters[side] ? { id: filters[side], label: `Warehouse ${filters[side]}` } : null
              }
              onPick={(r) => filter(side, r.id)}
              clear={() => filter(side, null)}
            />
          ))}
          <MasterPicker
            family="product"
            label="Product filter"
            inputId="transfer-product-filter"
            state="all"
            selection={
              filters.productId
                ? { id: filters.productId, label: `Product ${filters.productId}` }
                : null
            }
            onPick={(r) => filter('productId', r.id)}
            clear={() => filter('productId', null)}
          />
          <fieldset>
            <legend>Statuses</legend>
            {TRANSFER_FILTER_STATUSES.map((s) => (
              <label key={s}>
                <input
                  type="checkbox"
                  checked={filters.status?.split(',').includes(s) ?? false}
                  onChange={(e) => {
                    const set = new Set(filters.status?.split(',') ?? []);
                    if (e.target.checked) set.add(s);
                    else set.delete(s);
                    filter(
                      'status',
                      TRANSFER_FILTER_STATUSES.filter((s) => set.has(s)).join(',') || null,
                    );
                  }}
                />
                {s}
              </label>
            ))}
          </fieldset>
          {['from', 'to'].map((key) => (
            <label key={key}>
              Created date {key}
              <input
                type="date"
                value={filters[key] ?? ''}
                onChange={(e) => filter(key, e.target.value || null)}
              />
            </label>
          ))}
        </div>
      )}
      <button onClick={() => navigate('/app/transfers')}>Clear filters</button>
      {!params && <p role="alert">Invalid filters. Clear them to load results.</p>}
      <ServerTable
        caption="Transfers"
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
