import type { ChangeEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { COUNT_STATUSES, type CountRow } from '@stockroom/contracts';
import type { ColumnDef } from '@tanstack/react-table';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { ServerTable } from '../../../components/tables/ServerTable';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { countPolicy, countApiParams } from '../../../features/counts/readPolicy';
import { Plus } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { FilterBar } from '../../../components/filters/FilterBar';
import { useFilterDraft } from '../../../components/filters/useFilterDraft';
import { countFilters } from '../../../components/filters/filterCounts';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { countStatusLabel } from '../../../features/counts/CountFacts';

const columns: ColumnDef<CountRow>[] = [
  {
    id: 'reference',
    header: 'Reference',
    enableSorting: false,
    cell: ({ row }) => (
      <Link className="font-medium no-underline hover:underline" to={`/app/counts/${row.original.id}`}>
        {row.original.reference}
      </Link>
    ),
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
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: false,
    cell: ({ row }) => <StatusBadge label={countStatusLabel(row.original.status)} />,
  },
  {
    accessorKey: 'lineCount',
    header: 'Products',
    enableSorting: false,
    meta: { align: 'right', variant: 'numeric' },
  },
  { accessorKey: 'createdAt', header: 'Created instant', enableSorting: false },
];

export function CountListPage() {
  const access = useAccess(),
    api = useCatalogApi(),
    list = useReadList(countPolicy),
    params = list.applied ? countApiParams(list.applied) : null;
  const { draft, setDraft, resetFromApplied } = useFilterDraft(list.applied?.filters);
  const appliedFilters = list.applied?.filters;
  const activeFilterCount = countFilters(appliedFilters, {});
  const filtersActive = activeFilterCount > 0 || Boolean(list.applied?.search);
  const draftFilters = draft ?? appliedFilters ?? {};

  const query = useQuery({
    queryKey: ['counts', access.epoch, params?.toString()],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) => api.listCounts(params!, signal),
  });

  const patchDraftFilter = (key: string, value: string | null) => {
    const next = { ...draftFilters };
    if (value) next[key] = value;
    else delete next[key];
    if (key === 'warehouseId') delete next.binId;
    setDraft(next);
  };

  return (
    <SectionCard className="sr-enter">
      <div className="stack">
        <PageHeader
          title="Stock counts"
          description={`Count physical stock in one bin. Capture and review do not freeze stock. Created dates use ${access.me?.workspace.timezone}.`}
          actions={
            <Button asChild>
              <Link to="/app/counts/new">
                <Plus className="size-4" aria-hidden />
                Capture a new fixed count
              </Link>
            </Button>
          }
        />
        <FilterBar
          searchId="count-search"
          searchLabel="Search count reference"
          searchValue={list.searchInput.value}
          searchPlaceholder="Search count reference"
          onSearchChange={(value) =>
            list.searchInput.onChange({
              target: { value },
              nativeEvent: {},
            } as unknown as ChangeEvent<HTMLInputElement>)
          }
          filterModalSize="lg"
          filterContent={
            list.applied ? (
              <div className="grid gap-4">
                <MasterPicker
                  family="warehouse"
                  label="Warehouse filter"
                  inputId="count-draft-warehouse"
                  state="all"
                  selection={
                    draftFilters.warehouseId
                      ? { id: draftFilters.warehouseId, label: draftFilters.warehouseId }
                      : null
                  }
                  onPick={(r) => patchDraftFilter('warehouseId', r.id)}
                  clear={() => patchDraftFilter('warehouseId', null)}
                />
                {draftFilters.warehouseId && (
                  <MasterPicker
                    family="bin"
                    warehouseId={draftFilters.warehouseId}
                    label="Bin filter"
                    inputId="count-draft-bin"
                    state="all"
                    selection={
                      draftFilters.binId ? { id: draftFilters.binId, label: draftFilters.binId } : null
                    }
                    onPick={(r) => patchDraftFilter('binId', r.id)}
                    clear={() => patchDraftFilter('binId', null)}
                  />
                )}
                <MasterPicker
                  family="product"
                  label="Product filter"
                  inputId="count-draft-product"
                  state="all"
                  selection={
                    draftFilters.productId
                      ? { id: draftFilters.productId, label: draftFilters.productId }
                      : null
                  }
                  onPick={(r) => patchDraftFilter('productId', r.id)}
                  clear={() => patchDraftFilter('productId', null)}
                />
                <fieldset className="grid gap-2 border-0 p-0">
                  <legend className="text-[length:var(--sr-type-label-size)] font-medium">
                    Statuses
                  </legend>
                  <div className="flex flex-wrap gap-3">
                    {COUNT_STATUSES.map((s) => (
                      <label key={s} className="inline-flex items-center gap-2">
                        <input
                          className="size-4 shrink-0 p-0 accent-[var(--sr-color-primary)]"
                          type="checkbox"
                          checked={draftFilters.status?.split(',').includes(s) ?? false}
                          onChange={(e) => {
                            const set = new Set(draftFilters.status?.split(',') ?? []);
                            if (e.target.checked) set.add(s);
                            else set.delete(s);
                            patchDraftFilter(
                              'status',
                              COUNT_STATUSES.filter((status) => set.has(status)).join(',') || null,
                            );
                          }}
                        />
                        <StatusBadge label={countStatusLabel(s)} />
                      </label>
                    ))}
                  </div>
                </fieldset>
                {['from', 'to'].map((k) => (
                  <div key={k} className="grid gap-1.5">
                    <Label htmlFor={`count-created-${k}`}>Created date {k}</Label>
                    <Input
                      id={`count-created-${k}`}
                      type="date"
                      value={draftFilters[k] ?? ''}
                      onChange={(e) => patchDraftFilter(k, e.target.value || null)}
                    />
                  </div>
                ))}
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
        {!params && (
          <InlineNotice tone="danger">Invalid filters. Clear them to load counts.</InlineNotice>
        )}
        <ServerTable
          caption="Stock counts"
          columns={columns}
          rows={query.data?.data ?? []}
          rowId={(r) => r.id}
          filtersActive={filtersActive}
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
      </div>
    </SectionCard>
  );
}