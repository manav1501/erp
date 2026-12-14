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
import { FilterBar } from '../../../components/filters/FilterBar';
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
    cell: ({ row }) => formatMoney(row.original.totalAmountMinor, row.original.currency),
  },
];

export function SalesListPage() {
  const access = useAccess(),
    api = useCatalogApi(),
    list = useReadList(salesPolicy);
  const params = list.applied ? salesApiParams(list.applied) : null;
  const query = useQuery({
    queryKey: ['sales-orders', access.epoch, params?.toString()],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) => api.listSalesOrders(params!, signal),
  });
  const filters = list.applied?.filters ?? {};
  const filter = (key: string, value: string | null) => {
    const next = { ...filters };
    if (value) next[key] = value;
    else delete next[key];
    if (key === 'warehouseId') delete next.warehouseScope;
    list.apply({ filters: next });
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
      <SectionCard title="Filters" description="Search and narrow the sales order list.">
        <div className="grid gap-[var(--sr-space-4)]">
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
            onClear={list.clear}
          />
          {list.applied && (
            <div className="list-toolbar">
              <MasterPicker
                family="customer"
                label="Customer filter"
                inputId="sales-customer-filter"
                state="all"
                selection={
                  filters.customerId
                    ? { id: filters.customerId, label: `Customer ${filters.customerId}` }
                    : null
                }
                onPick={(r) => filter('customerId', r.id)}
                clear={() => filter('customerId', null)}
              />
              <MasterPicker
                family="warehouse"
                label="Warehouse filter"
                inputId="sales-warehouse-filter"
                state="all"
                selection={
                  filters.warehouseId
                    ? { id: filters.warehouseId, label: `Warehouse ${filters.warehouseId}` }
                    : null
                }
                onPick={(r) => filter('warehouseId', r.id)}
                clear={() => filter('warehouseId', null)}
              />
              {!filters.warehouseId && (
                <label className="inline-flex items-center gap-2 text-[length:var(--sr-type-small-size)]">
                  <input
                    type="checkbox"
                    className="size-4 shrink-0 p-0 accent-[var(--sr-color-primary)]"
                    checked={filters.warehouseScope === 'active'}
                    onChange={(e) => filter('warehouseScope', e.target.checked ? 'active' : null)}
                  />
                  Active warehouses only
                </label>
              )}
              <fieldset className="grid min-w-[16rem] gap-2">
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
                        checked={filters.status?.split(',').includes(s) ?? false}
                        onChange={(e) => {
                          const set = new Set(filters.status?.split(',') ?? []);
                          if (e.target.checked) set.add(s);
                          else set.delete(s);
                          filter('status', SO_STATUSES.filter((s) => set.has(s)).join(',') || null);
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
                    value={filters[key] ?? ''}
                    onChange={(e) => filter(key, e.target.value || null)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </SectionCard>
      {!params && (
        <InlineNotice tone="danger">Invalid filters. Clear them to load results.</InlineNotice>
      )}
      <ServerTable
        caption="Sales orders"
        rows={query.data?.data ?? []}
        columns={columns}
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
