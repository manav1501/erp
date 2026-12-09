import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { ColumnDef, SortingState } from '@tanstack/react-table';
import type { Warehouse } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { ServerTable } from '../../../components/tables/ServerTable';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { writeReadUrl } from '../../../lib/query/readUrl';

const policy = {
  defaultSort: 'code',
  sorts: ['code', '-code', 'name', '-name'] as const,
  filters: {
    state: (value: string) => ['active', 'archived', 'all'].includes(value),
  },
};

function toApiParams(applied: NonNullable<ReturnType<typeof useReadList>['applied']>) {
  const params = writeReadUrl(
    { ...applied, sort: applied.sort.replace(/^-/, '') },
    { defaultSort: 'code', sorts: ['code', 'name'], filters: policy.filters },
  );
  if (applied.sort.startsWith('-')) params.set('order', 'desc');
  if (applied.filters.state && applied.filters.state !== 'active')
    params.set('state', applied.filters.state);
  return params;
}

export function WarehousesListPage() {
  const access = useAccess();
  const api = useCatalogApi();
  const list = useReadList(policy);
  const query = useQuery({
    queryKey: ['warehouses', access.epoch, list.applied],
    enabled: access.phase === 'private' && list.applied !== null,
    queryFn: ({ signal }) => api.listWarehouses(toApiParams(list.applied!), signal),
  });
  const summary = query.data?.meta.summary;

  const columns = useMemo<ColumnDef<Warehouse>[]>(
    () => [
      {
        accessorKey: 'code',
        header: 'Code',
        cell: ({ row }) => (
          <Link to={`/app/warehouses/${row.original.id}`}>{row.original.code}</Link>
        ),
      },
      { accessorKey: 'name', header: 'Name' },
      { accessorKey: 'status', header: 'Status' },
    ],
    [],
  );

  const sorting: SortingState = list.applied
    ? [
        {
          id: list.applied.sort.replace(/^-/, ''),
          desc: list.applied.sort.startsWith('-'),
        },
      ]
    : [];

  return (
    <section className="surface">
      <header className="page-header">
        <h1>Warehouses</h1>
        <Link to="/app/warehouses/new">New warehouse</Link>
      </header>
      {summary && (
        <p>
          Active warehouses: {summary.activeWarehouses} / {summary.warehouseLimit}
        </p>
      )}
      <div className="list-toolbar">
        <label>
          Search
          <input aria-label="Search warehouses" {...list.searchInput} />
        </label>
        <label>
          Status
          <select
            value={list.applied?.filters.state ?? 'active'}
            disabled={!list.applied}
            onChange={(event) =>
              list.apply({ filters: { ...list.applied!.filters, state: event.target.value } })
            }
          >
            <option value="active">Active</option>
            <option value="archived">Archived</option>
            <option value="all">All</option>
          </select>
        </label>
      </div>
      <ServerTable
        caption="Warehouses"
        rows={query.data?.data ?? []}
        columns={columns}
        rowId={(row) => row.id}
        state={
          !list.applied
            ? 'gated'
            : query.isPending
              ? 'loading'
              : query.isError
                ? 'failed'
                : query.isFetching
                  ? 'refreshing'
                  : 'ready'
        }
        page={list.applied?.page ?? 1}
        pageSize={list.applied?.pageSize ?? 25}
        totalRows={query.data?.meta.page?.totalRows ?? 0}
        sorting={sorting}
        onPage={(page, pageSize) => list.apply({ page, pageSize: pageSize as 25 | 50 | 100 })}
        onSort={(next) => {
          const sort = next[0];
          if (!sort) return;
          list.apply({ sort: sort.desc ? `-${sort.id}` : sort.id });
        }}
        retry={() => void query.refetch()}
      />
    </section>
  );
}
