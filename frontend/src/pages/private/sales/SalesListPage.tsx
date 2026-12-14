import type { ChangeEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
import { Plus } from 'lucide-react';
import { SO_STATUSES, type SOListRow } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { ServerTable } from '../../../components/tables/ServerTable';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { salesPolicy, salesApiParams } from '../../../features/sales/readPolicy';
import { formatMoney } from '../../../lib/formatters';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Checkbox } from '../../../components/ui/checkbox';
import { FilterBar } from '../../../components/filters/FilterBar';
import { useFilterDraft } from '../../../components/filters/useFilterDraft';
import { countFilters } from '../../../components/filters/filterCounts';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

const columns: ColumnDef<SOListRow>[] = [
  {
    id: 'reference',
    header: 'Reference',
    cell: ({ row }) => (
      <Link
        className="font-medium no-underline hover:underline"
        to={`/app/sales-orders/${row.original.id}`}
      >
        {row.original.reference}
      </Link>
    ),
  },
  {
    id: 'customer',
    header: 'Recorded customer',
    enableSorting: false,
    cell: ({ row }) => row.original.customer.businessName,
  },
  {
    id: 'warehouse',
    header: 'Recorded warehouse',
    enableSorting: false,
    cell: ({ row }) => row.original.warehouse.code,
  },
  { id: 'ship-date', header: 'Ship date', accessorKey: 'shipDate' },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: false,
    cell: ({ row }) => <StatusBadge label={row.original.status} className="capitalize" />,
  },
  {
    id: 'amount',
    header: 'Amount',
    enableSorting: false,
    meta: { align: 'right', variant: 'numeric' },
    cell: ({ row }) => formatMoney(row.original.totalAmountMinor, row.original.currency),
  },
];

export function SalesListPage() {
  const access = useAccess(),
    api = useCatalogApi(),
    list = useReadList(salesPolicy);
  const { draft, setDraft, resetFromApplied } = useFilterDraft(list.applied?.filters);
  const appliedFilters = list.applied?.filters;
  const activeFilterCount = countFilters(appliedFilters, {});
  const filtersActive = activeFilterCount > 0 || Boolean(list.applied?.search);
  const draftFilters = draft ?? appliedFilters ?? {};

  const params = list.applied ? salesApiParams(list.applied) : null;
  const query = useQuery({
    queryKey: ['sales-orders', access.epoch, params?.toString()],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) => api.listSalesOrders(params!, signal),
  });

  const patchDraftFilter = (key: string, value: string | null) => {
    const next = { ...draftFilters };
    if (value) next[key] = value;
    else delete next[key];
    if (key === 'warehouseId') delete next.warehouseScope;
    setDraft(next);
  };

  return (
    <div className="stack sr-enter">
      <PageHeader
        title="Sales orders"
        description="Recorded orders by customer, warehouse, status, and ship date."
        actions={
          <Button asChild>
            <Link to="/app/sales-orders/new">
              <Plus className="size-4" aria-hidden />
              New sales Draft
            </Link>
          </Button>
        }
      />
      <FilterBar
        searchId="sales-search"
        searchLabel="Search reference or customer"
        searchValue={list.searchInput.value}
        searchPlaceholder="Search reference or customer"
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
                family="customer"
                label="Customer filter"
                inputId="sales-draft-customer"
                state="all"
                selection={
                  draftFilters.customerId
                    ? { id: draftFilters.customerId, label: `Customer ${draftFilters.customerId}` }
                    : null
                }
                onPick={(r) => patchDraftFilter('customerId', r.id)}
                clear={() => patchDraftFilter('customerId', null)}
              />
              <MasterPicker
                family="warehouse"
                label="Warehouse filter"
                inputId="sales-draft-warehouse"
                state="all"
                selection={
                  draftFilters.warehouseId
                    ? { id: draftFilters.warehouseId, label: `Warehouse ${draftFilters.warehouseId}` }
                    : null
                }
                onPick={(r) => patchDraftFilter('warehouseId', r.id)}
                clear={() => patchDraftFilter('warehouseId', null)}
              />
              {!draftFilters.warehouseId && (
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="sales-active-warehouses"
                    checked={draftFilters.warehouseScope === 'active'}
                    onCheckedChange={(checked) =>
                      patchDraftFilter('warehouseScope', checked === true ? 'active' : null)
                    }
                  />
                  <Label htmlFor="sales-active-warehouses">Active warehouses only</Label>
                </div>
              )}
              <fieldset className="grid min-w-[16rem] gap-2 border-0 p-0">
                <legend className="text-[length:var(--sr-type-label-size)] font-medium">
                  Statuses
                </legend>
                <div className="flex flex-wrap gap-2">
                  {SO_STATUSES.map((s) => (
                    <label
                      key={s}
                      className="inline-flex items-center gap-2 rounded-[var(--sr-radius-sm)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] px-2 py-1"
                    >
                      <input
                        type="checkbox"
                        className="size-4 shrink-0 p-0 accent-[var(--sr-color-primary)]"
                        checked={draftFilters.status?.split(',').includes(s) ?? false}
                        onChange={(e) => {
                          const set = new Set(draftFilters.status?.split(',') ?? []);
                          if (e.target.checked) set.add(s);
                          else set.delete(s);
                          patchDraftFilter(
                            'status',
                            SO_STATUSES.filter((status) => set.has(status)).join(',') || null,
                          );
                        }}
                      />
                      <StatusBadge label={s} className="capitalize" />
                    </label>
                  ))}
                </div>
              </fieldset>
              {['from', 'to'].map((key) => (
                <div key={key} className="grid gap-1.5">
                  <Label htmlFor={`sales-ship-${key}`}>Ship date {key}</Label>
                  <Input
                    id={`sales-ship-${key}`}
                    type="date"
                    className="w-auto"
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
        caption="Sales orders"
        rows={query.data?.data ?? []}
        columns={columns}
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
        sorting={
          list.applied
            ? [{ id: list.applied.sort.replace(/^-/, ''), desc: list.applied.sort.startsWith('-') }]
            : []
        }
        onPage={(page, pageSize) => list.apply({ page, pageSize: pageSize as 25 | 50 | 100 })}
        onSort={(sort) => {
          if (sort[0]) list.apply({ sort: `${sort[0].desc ? '-' : ''}${sort[0].id}` });
        }}
        retry={() => {
          void query.refetch();
        }}
      />
    </div>
  );
}