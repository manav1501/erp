import { useMemo } from 'react';
import type { ChangeEvent } from 'react';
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
import { FilterBar } from '../../../components/filters/FilterBar';
import { useFilterDraft } from '../../../components/filters/useFilterDraft';
import { countFilters } from '../../../components/filters/filterCounts';
import { Label } from '../../../components/ui/label';
import { Select } from '../../../components/ui/select';

const policy = {
  defaultSort: 'code',
  sorts: ['code', '-code', 'name', '-name'] as const,
  filters: {
    state: (value: string) => ['active', 'archived', 'all'].includes(value),
  },
};

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'archived', label: 'Archived' },
  { value: 'all', label: 'All' },
] as const;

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
  const { draft, setDraft, resetFromApplied } = useFilterDraft(list.applied?.filters);
  const appliedFilters = list.applied?.filters;
  const activeFilterCount = countFilters(appliedFilters);
  const filtersActive = activeFilterCount > 0 || Boolean(list.applied?.search);
  const draftFilters = draft ?? appliedFilters ?? {};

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
      <FilterBar
        className="mb-4"
        searchId="warehouses-search"
        searchLabel="Search"
        searchValue={list.searchInput.value}
        searchPlaceholder="Search warehouses"
        onSearchChange={(value) =>
          list.searchInput.onChange({
            target: { value },
            nativeEvent: {},
          } as unknown as ChangeEvent<HTMLInputElement>)
        }
        filterContent={
          list.applied ? (
            <div className="grid gap-1.5">
              <Label htmlFor="warehouses-status">Status</Label>
              <Select
                id="warehouses-status"
                value={draftFilters.state ?? 'active'}
                onChange={(event) =>
                  setDraft({ ...draftFilters, state: event.target.value })
                }
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </div>
          ) : null
        }
        activeFilterCount={activeFilterCount}
        onOpenFilters={resetFromApplied}
        onApplyFilters={() => {
          if (draft && list.applied) list.apply({ filters: draft });
        }}
        onClearFilters={list.clear}
        clearDisabled={activeFilterCount === 0}
      />
      <ServerTable
        caption="Warehouses"
        rows={query.data?.data ?? []}
        columns={columns}
        rowId={(row) => row.id}
        filtersActive={filtersActive}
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