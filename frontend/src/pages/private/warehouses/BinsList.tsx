import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import type { ColumnDef } from '@tanstack/react-table';
import type { Bin } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { ServerTable } from '../../../components/tables/ServerTable';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';

const policy = {
  defaultSort: 'code',
  sorts: ['code', '-code', 'name', '-name'],
  filters: { state: (value: string) => ['active', 'archived', 'all'].includes(value) },
};

export function BinsList({ warehouseId }: { warehouseId: string }) {
  const access = useAccess();
  const api = useCatalogApi();
  const list = useReadList(policy);
  const applied = list.applied;
  const query = useQuery({
    queryKey: ['bins', access.epoch, warehouseId, applied],
    enabled: access.phase === 'private' && applied !== null,
    queryFn: ({ signal }) =>
      api.listBins(
        warehouseId,
        new URLSearchParams({
          page: String(applied!.page),
          pageSize: String(applied!.pageSize),
          ...(applied!.search ? { q: applied!.search } : {}),
          sort: applied!.sort.replace(/^-/, ''),
          order: applied!.sort.startsWith('-') ? 'desc' : 'asc',
          state: applied!.filters.state ?? 'active',
        }),
        signal,
      ),
  });
  const columns = useMemo<ColumnDef<Bin>[]>(
    () => [
      {
        accessorKey: 'code',
        header: 'Code',
        cell: ({ row }) => (
          <Link to={`/app/warehouses/${warehouseId}/bins/${row.original.id}`}>
            {row.original.code}
          </Link>
        ),
      },
      { accessorKey: 'name', header: 'Name' },
      { accessorKey: 'status', header: 'Status', enableSorting: false },
    ],
    [warehouseId],
  );
  return (
    <section aria-label="Warehouse bins">
      <div className="list-toolbar">
        <label>
          Search bins <input {...list.searchInput} />
        </label>
        <label>
          Status{' '}
          <select
            disabled={!applied}
            value={applied?.filters.state ?? 'active'}
            onChange={(event) => list.apply({ filters: { state: event.target.value } })}
          >
            <option value="active">Active</option>
            <option value="archived">Archived</option>
            <option value="all">All</option>
          </select>
        </label>
      </div>
      {!applied && (
        <p role="alert">
          Invalid bin filters.{' '}
          <button type="button" onClick={list.clear}>
            Clear filters
          </button>
        </p>
      )}
      <ServerTable
        caption="Bins"
        rows={query.data?.data ?? []}
        columns={columns}
        rowId={(row) => row.id}
        state={
          !applied
            ? 'gated'
            : query.isPending
              ? query.fetchStatus === 'paused'
                ? 'paused'
                : 'loading'
              : query.isError
                ? query.data
                  ? 'stale'
                  : 'failed'
                : query.isFetching
                  ? 'refreshing'
                  : 'ready'
        }
        page={applied?.page ?? 1}
        pageSize={applied?.pageSize ?? 25}
        totalRows={query.data?.meta.page?.totalRows ?? 0}
        sorting={
          applied
            ? [{ id: applied.sort.replace(/^-/, ''), desc: applied.sort.startsWith('-') }]
            : []
        }
        onPage={(page, pageSize) => list.apply({ page, pageSize: pageSize as 25 | 50 | 100 })}
        onSort={(sorting) =>
          list.apply({
            sort: sorting[0] ? `${sorting[0].desc ? '-' : ''}${sorting[0].id}` : 'code',
          })
        }
        retry={() => void query.refetch()}
      />
    </section>
  );
}
