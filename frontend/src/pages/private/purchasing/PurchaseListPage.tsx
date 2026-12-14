import { useQuery } from '@tanstack/react-query';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
import { PO_STATUSES, type POListRow, type PostedReceiptRow } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { ServerTable } from '../../../components/tables/ServerTable';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import {
  purchasePolicy,
  receivablePolicy,
  receiptHistoryPolicy,
  purchaseApiParams,
} from '../../../features/purchasing/readPolicy';
import { formatMoney } from '../../../lib/formatters';
import { Plus } from 'lucide-react';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { StatusBadge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Checkbox } from '../../../components/ui/checkbox';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { PageHeader } from '../../../components/ui/page-header';
import { SectionCard } from '../../../components/ui/card';
import { FilterBar } from '../../../components/filters/FilterBar';
import { purchaseStatusLabel } from '../../../features/purchasing/POFacts';
import type { ChangeEvent } from 'react';

const linkOutline = 'no-underline hover:no-underline hover:text-[var(--sr-color-foreground)]';
const linkDefault = 'no-underline hover:no-underline hover:text-[var(--sr-color-on-primary)]';

const orderColumns = (receivable: boolean): ColumnDef<POListRow>[] => [
  {
    id: 'reference',
    header: 'Reference',
    cell: ({ row }) => (
      <Link to={`/app/purchase-orders/${row.original.id}`}>{row.original.reference}</Link>
    ),
  },
  {
    id: 'supplier',
    header: 'Recorded supplier',
    enableSorting: false,
    cell: ({ row }) => row.original.supplier.businessName,
  },
  {
    id: 'warehouse',
    header: 'Receiving warehouse',
    enableSorting: false,
    cell: ({ row }) => row.original.warehouse.code,
  },
  { id: 'expected-date', header: 'Expected date', accessorKey: 'expectedDate' },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: false,
    cell: ({ row }) => <StatusBadge label={purchaseStatusLabel(row.original.status)} />,
  },
  { accessorKey: 'lineCount', header: 'Lines', enableSorting: false },
  {
    id: 'amount',
    header: 'Order amount',
    enableSorting: false,
    cell: ({ row }) => formatMoney(row.original.totalAmountMinor, row.original.currency),
  },
  ...(receivable
    ? [
        {
          id: 'receive',
          header: 'Arrival',
          enableSorting: false,
          cell: ({ row }: { row: { original: POListRow } }) => (
            <Button asChild size="compact" className={linkDefault}>
              <Link to={`/app/purchase-orders/${row.original.id}/receive`}>
                Receive arriving stock
              </Link>
            </Button>
          ),
        },
      ]
    : []),
];
const historyColumns: ColumnDef<PostedReceiptRow>[] = [
  {
    id: 'reference',
    header: 'Receipt',
    enableSorting: false,
    cell: ({ row }) => (
      <Link to={`/app/receipts/${row.original.id}`}>{row.original.reference}</Link>
    ),
  },
  {
    id: 'status',
    header: 'Status',
    enableSorting: false,
    cell: () => <StatusBadge label="Posted" />,
  },
  {
    id: 'purchase-order',
    header: 'Purchase order',
    enableSorting: false,
    cell: ({ row }) => (
      <Link to={`/app/purchase-orders/${row.original.purchaseOrderId}`}>
        {row.original.purchaseOrderReference}
      </Link>
    ),
  },
  {
    id: 'supplier',
    header: 'Recorded supplier',
    enableSorting: false,
    cell: ({ row }) => row.original.supplier.businessName,
  },
  {
    id: 'warehouse',
    header: 'Recorded warehouse',
    enableSorting: false,
    cell: ({ row }) => row.original.warehouse.code,
  },
  { id: 'posted-at', header: 'Posted', cell: ({ row }) => row.original.postedAt },
  {
    id: 'actor',
    header: 'Posted by',
    enableSorting: false,
    cell: ({ row }) => row.original.postedBy.displayName,
  },
];
export function PurchaseListPage({ receipts = false }: { receipts?: boolean }) {
  const location = useLocation();
  const view = receipts
    ? new URLSearchParams(location.search).get('view') === 'history'
      ? 'history'
      : 'receivable'
    : 'orders';
  return <PurchaseList key={view} view={view} />;
}
function PurchaseList({ view }: { view: 'orders' | 'receivable' | 'history' }) {
  const access = useAccess();
  const api = useCatalogApi();
  const navigate = useNavigate();
  const history = view === 'history';
  const policy =
    view === 'orders' ? purchasePolicy : history ? receiptHistoryPolicy : receivablePolicy;
  const list = useReadList(policy);
  const params = list.applied ? purchaseApiParams(list.applied, view) : null;
  const query = useQuery({
    queryKey: [
      view === 'orders' ? 'purchase-orders' : history ? 'receipt-history' : 'receivable-orders',
      access.epoch,
      params?.toString(),
    ],
    enabled: access.phase === 'private' && params !== null,
    queryFn: async ({ signal }) => {
      if (history) {
        const response = await api.listReceipts(params!, signal);
        return { data: response.data as (POListRow | PostedReceiptRow)[], meta: response.meta };
      }
      const response =
        view === 'orders'
          ? await api.listPurchaseOrders(params!, signal)
          : await api.listReceivableOrders(params!, signal);
      return { data: response.data as (POListRow | PostedReceiptRow)[], meta: response.meta };
    },
  });
  const updateFilter = (key: string, value: string | null) => {
    const filters = { ...list.applied!.filters };
    if (value) filters[key] = value;
    else delete filters[key];
    if (key === 'warehouseId') delete filters.warehouseScope;
    list.apply({ filters });
  };
  const filters = list.applied?.filters ?? {};
  const title =
    view === 'orders' ? 'Purchase orders' : history ? 'Posted receipt history' : 'Receiving queue';
  const tableState = !params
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
            : 'ready';
  const tableProps = {
    state: tableState,
    page: list.applied?.page ?? 1,
    pageSize: list.applied?.pageSize ?? 25,
    totalRows: query.data?.meta.page?.totalRows ?? 0,
    sorting: list.applied
      ? [{ id: list.applied.sort.replace(/^-/, ''), desc: list.applied.sort.startsWith('-') }]
      : [],
    onPage: (page: number, size: number) => list.apply({ page, pageSize: size as 25 | 50 | 100 }),
    onSort: (next: { id: string; desc: boolean }[]) => {
      if (next[0]) list.apply({ sort: `${next[0].desc ? '-' : ''}${next[0].id}` });
    },
    retry: () => {
      void query.refetch();
    },
  } as const;
  return (
    <SectionCard className="sr-enter stack">
      <PageHeader
        title={title}
        description={
          history
            ? `Posted history is immutable. Dates use ${access.me?.workspace.timezone}.`
            : view === 'receivable'
              ? 'Issued and partially received orders with positive open quantities. Review actual arriving stock before posting.'
              : 'Draft and cancelled orders do not contribute incoming supply.'
        }
        actions={
          <Button asChild className={linkDefault}>
            <Link to="/app/purchase-orders/new">
              <Plus className="size-4" aria-hidden />
              New purchase Draft
            </Link>
          </Button>
        }
      />
      <nav aria-label="Purchasing views" className="flex flex-wrap gap-2">
        {(
          [
            ['orders', '/app/purchase-orders', 'Purchase orders'],
            ['receivable', '/app/receipts', 'Receiving queue'],
            ['history', '/app/receipts?view=history', 'Posted history'],
          ] as const
        ).map(([id, to, label]) => (
          <Button
            key={id}
            asChild
            size="compact"
            variant={view === id ? 'default' : 'outline'}
            className={view === id ? linkDefault : linkOutline}
          >
            <Link to={to} aria-current={view === id ? 'page' : undefined}>
              {label}
            </Link>
          </Button>
        ))}
      </nav>
      <FilterBar
        searchId="purchase-search"
        searchLabel={`Search ${title.toLowerCase()}`}
        searchValue={list.searchInput.value}
        searchPlaceholder={`Search ${title.toLowerCase()}`}
        onSearchChange={(value) =>
          list.searchInput.onChange({
            target: { value },
            nativeEvent: {},
          } as unknown as ChangeEvent<HTMLInputElement>)
        }
        onClear={() =>
          navigate(
            view === 'orders'
              ? '/app/purchase-orders'
              : history
                ? '/app/receipts?view=history'
                : '/app/receipts',
          )
        }
      />
      {list.applied && (
        <div className="list-toolbar">
          {!history && (
            <MasterPicker
              family="supplier"
              label="Supplier filter"
              inputId="purchase-supplier-filter"
              state="all"
              selection={
                filters.supplierId
                  ? { id: filters.supplierId, label: `Supplier ${filters.supplierId}` }
                  : null
              }
              onPick={(row) => updateFilter('supplierId', row.id)}
              clear={() => updateFilter('supplierId', null)}
            />
          )}
          <MasterPicker
            family="warehouse"
            label="Warehouse filter"
            inputId="purchase-warehouse-filter"
            state="all"
            selection={
              filters.warehouseId
                ? { id: filters.warehouseId, label: `Warehouse ${filters.warehouseId}` }
                : null
            }
            onPick={(row) => updateFilter('warehouseId', row.id)}
            clear={() => updateFilter('warehouseId', null)}
          />
          {!history && !filters.warehouseId && (
            <div className="flex min-h-[var(--sr-control-min-block)] items-center gap-2">
              <Checkbox
                id="purchase-active-warehouses"
                checked={filters.warehouseScope === 'active'}
                onCheckedChange={(checked) =>
                  updateFilter('warehouseScope', checked === true ? 'active' : null)
                }
              />
              <Label htmlFor="purchase-active-warehouses">Active warehouses only</Label>
            </div>
          )}
          <div className="grid w-full max-w-[12rem] gap-1.5">
            <Label htmlFor="purchase-from">From</Label>
            <Input
              id="purchase-from"
              type="date"
              value={filters.from ?? ''}
              onChange={(event) => updateFilter('from', event.target.value || null)}
            />
          </div>
          <div className="grid w-full max-w-[12rem] gap-1.5">
            <Label htmlFor="purchase-through">Through</Label>
            <Input
              id="purchase-through"
              type="date"
              value={filters.to ?? ''}
              onChange={(event) => updateFilter('to', event.target.value || null)}
            />
          </div>
          {view === 'orders' && (
            <fieldset className="grid w-full gap-2 border-0 p-0">
              <legend className="text-[length:var(--sr-type-label-size)] font-medium">
                Statuses
              </legend>
              <div className="flex flex-wrap gap-3">
                {PO_STATUSES.map((status) => (
                  <div key={status} className="flex items-center gap-2">
                    <Checkbox
                      id={`purchase-status-${status}`}
                      checked={filters.status?.split(',').includes(status) ?? false}
                      onCheckedChange={(checked) => {
                        const selected = new Set(filters.status?.split(',') ?? []);
                        if (checked === true) selected.add(status);
                        else selected.delete(status);
                        updateFilter(
                          'status',
                          PO_STATUSES.filter((value) => selected.has(value)).join(',') || null,
                        );
                      }}
                    />
                    <Label htmlFor={`purchase-status-${status}`}>
                      <StatusBadge label={purchaseStatusLabel(status)} />
                    </Label>
                  </div>
                ))}
              </div>
            </fieldset>
          )}
          {filters.purchaseOrderId && (
            <p>
              History for{' '}
              <Link to={`/app/purchase-orders/${filters.purchaseOrderId}`}>
                this purchase order
              </Link>{' '}
              <Button type="button" onClick={() => updateFilter('purchaseOrderId', null)}>
                Remove order filter
              </Button>
            </p>
          )}
        </div>
      )}
      {!params && (
        <InlineNotice tone="danger">
          This URL contains invalid or incompatible filters. Clear them to load results.
        </InlineNotice>
      )}
      {history ? (
        <ServerTable
          {...tableProps}
          caption="Posted receipts"
          rows={(query.data?.data ?? []) as PostedReceiptRow[]}
          columns={historyColumns}
          rowId={(row) => row.id}
        />
      ) : (
        <ServerTable
          {...tableProps}
          caption={title}
          rows={(query.data?.data ?? []) as POListRow[]}
          columns={orderColumns(view === 'receivable')}
          rowId={(row) => row.id}
        />
      )}
    </SectionCard>
  );
}
