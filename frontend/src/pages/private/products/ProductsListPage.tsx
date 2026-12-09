import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { ColumnDef, SortingState } from '@tanstack/react-table';
import type { Product } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { ServerTable } from '../../../components/tables/ServerTable';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { writeReadUrl } from '../../../lib/query/readUrl';
import { formatMoney } from '../../../lib/formatters';

const policy = {
  defaultSort: 'sku',
  sorts: ['sku', '-sku', 'name', '-name'] as const,
  filters: {
    state: (value: string) => ['active', 'archived', 'all'].includes(value),
  },
};

function toApiParams(applied: NonNullable<ReturnType<typeof useReadList>['applied']>) {
  const params = writeReadUrl(
    {
      ...applied,
      sort: applied.sort.replace(/^-/, ''),
    },
    {
      defaultSort: 'sku',
      sorts: ['sku', 'name'],
      filters: policy.filters,
    },
  );
  if (applied.sort.startsWith('-')) params.set('order', 'desc');
  else if (applied.sort !== policy.defaultSort) params.set('order', 'asc');
  if (applied.filters.state && applied.filters.state !== 'active')
    params.set('state', applied.filters.state);
  return params;
}

export function ProductsListPage() {
  const access = useAccess();
  const api = useCatalogApi();
  const list = useReadList(policy);
  const queryKey = ['products', access.epoch, list.applied];
  const query = useQuery({
    queryKey,
    enabled: access.phase === 'private' && list.applied !== null,
    queryFn: ({ signal }) => api.listProducts(toApiParams(list.applied!), signal),
  });

  const columns = useMemo<ColumnDef<Product>[]>(
    () => [
      {
        accessorKey: 'sku',
        header: 'SKU',
        cell: ({ row }) => <Link to={`/app/products/${row.original.id}`}>{row.original.sku}</Link>,
      },
      { accessorKey: 'name', header: 'Name' },
      { accessorKey: 'category', header: 'Category', cell: ({ getValue }) => getValue() ?? '—' },
      { accessorKey: 'unit', header: 'Unit' },
      {
        id: 'sales',
        header: 'Default sale',
        cell: ({ row }) =>
          formatMoney(row.original.defaultSalesPriceMinor, row.original.currency),
      },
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
        <h1>Products</h1>
        <Link to="/app/products/new">New product</Link>
      </header>
      <div className="list-toolbar">
        <label>
          Search
          <input aria-label="Search products" {...list.searchInput} />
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
        caption="Products"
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
