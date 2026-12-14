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
  { accessorKey: 'lineCount', header: 'Products', enableSorting: false },
  { accessorKey: 'createdAt', header: 'Created instant', enableSorting: false },
];
export function CountListPage() {
  const access = useAccess(),
    api = useCatalogApi(),
    list = useReadList(countPolicy),
    params = list.applied ? countApiParams(list.applied) : null;
  const query = useQuery({
    queryKey: ['counts', access.epoch, params?.toString()],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) => api.listCounts(params!, signal),
  });
  const filters = list.applied?.filters ?? {};
  const filter = (key: string, value: string | null) => {
    const next = { ...filters };
    if (value) next[key] = value;
    else delete next[key];
    if (key === 'warehouseId') delete next.binId;
    list.apply({ filters: next });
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
        onClear={list.clear}
      />
      {list.applied && (
        <div className="list-toolbar">
          <MasterPicker
            family="warehouse"
            label="Warehouse filter"
            inputId="count-warehouse-filter"
            state="all"
            selection={
              filters.warehouseId ? { id: filters.warehouseId, label: filters.warehouseId } : null
            }
            onPick={(r) => filter('warehouseId', r.id)}
            clear={() => filter('warehouseId', null)}
          />
          {filters.warehouseId && (
            <MasterPicker
              family="bin"
              warehouseId={filters.warehouseId}
              label="Bin filter"
              inputId="count-bin-filter"
              state="all"
              selection={filters.binId ? { id: filters.binId, label: filters.binId } : null}
              onPick={(r) => filter('binId', r.id)}
              clear={() => filter('binId', null)}
            />
          )}
          <MasterPicker
            family="product"
            label="Product filter"
            inputId="count-product-filter"
            state="all"
            selection={
              filters.productId ? { id: filters.productId, label: filters.productId } : null
            }
            onPick={(r) => filter('productId', r.id)}
            clear={() => filter('productId', null)}
          />
          <fieldset className="grid gap-2">
            <legend className="text-[length:var(--sr-type-label-size)] font-medium">Statuses</legend>
            <div className="flex flex-wrap gap-3">
              {COUNT_STATUSES.map((s) => (
                <label key={s} className="inline-flex items-center gap-2">
                  <input
                    className="size-4 shrink-0 p-0 accent-[var(--sr-color-primary)]"
                    type="checkbox"
                    checked={filters.status?.split(',').includes(s) ?? false}
                    onChange={(e) => {
                      const set = new Set(filters.status?.split(',') ?? []);
                      if (e.target.checked) set.add(s);
                      else set.delete(s);
                      filter(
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
                value={filters[k] ?? ''}
                onChange={(e) => filter(k, e.target.value || null)}
              />
            </div>
          ))}
        </div>
      )}
      {!params && (
        <InlineNotice tone="danger">Invalid filters. Clear them to load counts.</InlineNotice>
      )}
      <ServerTable
        caption="Stock counts"
        columns={columns}
        rows={query.data?.data ?? []}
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
