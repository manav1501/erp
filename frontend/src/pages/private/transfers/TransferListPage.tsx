import type { ChangeEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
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
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { FilterBar } from '../../../components/filters/FilterBar';
import { useFilterDraft } from '../../../components/filters/useFilterDraft';
import { countFilters } from '../../../components/filters/filterCounts';
import { Plus } from 'lucide-react';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { transferStatusLabel } from '../../../features/transfers/TransferFacts';

const columns: ColumnDef<TransferRow>[] = [
  {
    id: 'reference',
    header: 'Reference',
    enableSorting: false,
    cell: ({ row }) => (
      <Link className="font-medium no-underline hover:underline" to={`/app/transfers/${row.original.id}`}>
        {row.original.reference}
      </Link>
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
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: false,
    cell: ({ row }) => <StatusBadge label={transferStatusLabel(row.original.status)} />,
  },
  {
    accessorKey: 'lineCount',
    header: 'Product lines',
    enableSorting: false,
    meta: { align: 'right', variant: 'numeric' },
  },
  { accessorKey: 'createdAt', header: 'Created instant', enableSorting: false },
];

export function TransferListPage() {
  const access = useAccess(),
    api = useCatalogApi(),
    list = useReadList(transferPolicy);
  const { draft, setDraft, resetFromApplied } = useFilterDraft(list.applied?.filters);
  const appliedFilters = list.applied?.filters;
  const activeFilterCount = countFilters(appliedFilters, {});
  const filtersActive = activeFilterCount > 0 || Boolean(list.applied?.search);
  const draftFilters = draft ?? appliedFilters ?? {};

  const params = list.applied ? transferApiParams(list.applied) : null;
  const query = useQuery({
    queryKey: ['transfers', access.epoch, params?.toString()],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) => api.listTransfers(params!, signal),
  });

  const patchDraftFilter = (key: string, value: string | null) => {
    const next = { ...draftFilters };
    if (value) next[key] = value;
    else delete next[key];
    setDraft(next);
  };

  return (
    <SectionCard className="sr-enter">
      <div className="stack">
        <PageHeader
          title="Transfers"
          description={`Draft and In Transit are unfinished work. Transit is unavailable at both warehouses. Created-date filters use ${access.me?.workspace.timezone}.`}
          actions={
            access.me?.workspace.plan === 'pro' ? (
              <Button asChild>
                <Link to="/app/transfers/new">
                  <Plus className="size-4" aria-hidden />
                  New transfer Draft
                </Link>
              </Button>
            ) : undefined
          }
        />
        {access.me?.workspace.plan !== 'pro' && (
          <InlineNotice tone="info">
            New transfer work requires Pro. Existing authorized history remains readable.{' '}
            <Link to="/app/settings">Review plan</Link>
          </InlineNotice>
        )}
        <FilterBar
          searchId="transfer-search"
          searchLabel="Search transfer reference"
          searchValue={list.searchInput.value}
          searchPlaceholder="Search transfer reference"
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
                {(['sourceWarehouseId', 'destinationWarehouseId'] as const).map((side) => (
                  <MasterPicker
                    key={side}
                    family="warehouse"
                    label={
                      side === 'sourceWarehouseId'
                        ? 'Source warehouse filter'
                        : 'Destination warehouse filter'
                    }
                    inputId={`transfer-draft-${side}`}
                    state="all"
                    selection={
                      draftFilters[side]
                        ? { id: draftFilters[side], label: `Warehouse ${draftFilters[side]}` }
                        : null
                    }
                    onPick={(r) => patchDraftFilter(side, r.id)}
                    clear={() => patchDraftFilter(side, null)}
                  />
                ))}
                <MasterPicker
                  family="product"
                  label="Product filter"
                  inputId="transfer-draft-product"
                  state="all"
                  selection={
                    draftFilters.productId
                      ? { id: draftFilters.productId, label: `Product ${draftFilters.productId}` }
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
                    {TRANSFER_FILTER_STATUSES.map((s) => (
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
                              TRANSFER_FILTER_STATUSES.filter((status) => set.has(status)).join(
                                ',',
                              ) || null,
                            );
                          }}
                        />
                        <StatusBadge label={transferStatusLabel(s)} />
                      </label>
                    ))}
                  </div>
                </fieldset>
                {['from', 'to'].map((key) => (
                  <div key={key} className="grid gap-1.5">
                    <Label htmlFor={`transfer-created-${key}`}>Created date {key}</Label>
                    <Input
                      id={`transfer-created-${key}`}
                      type="date"
                      value={draftFilters[key] ?? ''}
                      onChange={(e) => patchDraftFilter(key, e.target.value || null)}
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
          <InlineNotice tone="danger">Invalid filters. Clear them to load results.</InlineNotice>
        )}
        <ServerTable
          caption="Transfers"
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