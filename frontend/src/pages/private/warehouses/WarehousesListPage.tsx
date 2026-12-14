import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { ColumnDef, SortingState } from '@tanstack/react-table';
import type { Warehouse } from '@stockroom/contracts';
import { Plus } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { ServerTable } from '../../../components/tables/ServerTable';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { writeReadUrl } from '../../../lib/query/readUrl';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge, Badge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { Input } from '../../../components/ui/input';
import { Select } from '../../../components/ui/select';
import { Label } from '../../../components/ui/label';

const policy = {
  defaultSort: 'code',
  sorts: ['code', '-code', 'name', '-name'] as const,
  filters: {
    state: (value: string) => ['active', 'archived', 'all'].includes(value),
  },
};

function presentStatus(status: string) {
  if (status === 'active') return 'Active';
  if (status === 'archived') return 'Archived';
  return status;
}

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
          <Link
            className="font-medium no-underline hover:underline"
            to={`/app/warehouses/${row.original.id}`}
          >
            {row.original.code}
          </Link>
        ),
      },
      { accessorKey: 'name', header: 'Name' },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => <StatusBadge label={presentStatus(row.original.status)} />,
      },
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
    <SectionCard className="sr-enter">
      <PageHeader
        title="Warehouses"
        description="Active warehouse usage counts toward the current plan limit."
        actions={
          <Button asChild className="no-underline hover:text-[var(--sr-color-on-primary)]">
            <Link to="/app/warehouses/new">
              <Plus className="size-4" aria-hidden />
              New warehouse
            </Link>
          </Button>
        }
      />
      {summary && (
        <Badge tone="info" className="mb-4" icon={false}>
          Active warehouses: {summary.activeWarehouses} / {summary.warehouseLimit}
        </Badge>
      )}
      <div className="list-toolbar mb-4">
        <div className="grid gap-1.5 min-w-[12rem] flex-1">
          <Label htmlFor="warehouses-search">Search</Label>
          <Input id="warehouses-search" aria-label="Search warehouses" {...list.searchInput} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="warehouses-status">Status</Label>
          <Select
            id="warehouses-status"
            value={list.applied?.filters.state ?? 'active'}
            disabled={!list.applied}
            onChange={(event) =>
              list.apply({ filters: { ...list.applied!.filters, state: event.target.value } })
            }
          >
            <option value="active">Active</option>
            <option value="archived">Archived</option>
            <option value="all">All</option>
          </Select>
        </div>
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
    </SectionCard>
  );
}
