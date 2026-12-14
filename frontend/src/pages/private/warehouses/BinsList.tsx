import { useMemo } from 'react';
import type { ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import type { ColumnDef } from '@tanstack/react-table';
import type { Bin } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { ServerTable } from '../../../components/tables/ServerTable';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { FilterBar } from '../../../components/filters/FilterBar';
import { useFilterDraft } from '../../../components/filters/useFilterDraft';
import { countFilters } from '../../../components/filters/filterCounts';
import { Label } from '../../../components/ui/label';
import { Select } from '../../../components/ui/select';

const policy = {
  defaultSort: 'code',
  sorts: ['code', '-code', 'name', '-name'],
  filters: { state: (value: string) => ['active', 'archived', 'all'].includes(value) },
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

export function BinsList({ warehouseId }: { warehouseId: string }) {
  const access = useAccess();
  const api = useCatalogApi();
  const list = useReadList(policy);
  const applied = list.applied;
  const { draft, setDraft, resetFromApplied } = useFilterDraft(applied?.filters);
  const appliedFilters = applied?.filters;
  const activeFilterCount = countFilters(appliedFilters);
  const filtersActive = activeFilterCount > 0 || Boolean(applied?.search);
  const draftFilters = draft ?? appliedFilters ?? { state: 'active' };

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
          <Link
            className="font-medium no-underline hover:underline"
            to={`/app/warehouses/${warehouseId}/bins/${row.original.id}`}
          >
            {row.original.code}
          </Link>
        ),
      },
      { accessorKey: 'name', header: 'Name' },
      {
        accessorKey: 'status',
        header: 'Status',
        enableSorting: false,
        cell: ({ row }) => <StatusBadge label={presentStatus(row.original.status)} />,
      },
    ],
    [warehouseId],
  );
  return (
    <SectionCard title="Bins" aria-label="Warehouse bins">
      <div className="grid gap-4">
        <FilterBar
          searchId={`bin-search-${warehouseId}`}
          searchLabel="Search bins"
          searchValue={list.searchInput.value}
          searchPlaceholder="Search bins"
          onSearchChange={(value) =>
            list.searchInput.onChange({
              target: { value },
              nativeEvent: {},
            } as unknown as ChangeEvent<HTMLInputElement>)
          }
          filterContent={
            applied ? (
              <div className="grid gap-1.5">
                <Label htmlFor={`bin-status-${warehouseId}`}>Status</Label>
                <Select
                  id={`bin-status-${warehouseId}`}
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
            if (draft && applied) list.apply({ filters: draft });
          }}
          onClearFilters={list.clear}
          clearDisabled={activeFilterCount === 0}
        />
        {!applied && (
          <InlineNotice tone="danger" role="alert">
            Invalid bin filters.{' '}
            <Button type="button" variant="outline" size="compact" onClick={list.clear}>
              Clear filters
            </Button>
          </InlineNotice>
        )}
        <ServerTable
          caption="Bins"
          rows={query.data?.data ?? []}
          columns={columns}
          rowId={(row) => row.id}
          filtersActive={filtersActive}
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
      </div>
    </SectionCard>
  );
}