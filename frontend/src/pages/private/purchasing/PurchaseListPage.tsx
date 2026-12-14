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
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';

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
  { accessorKey: 'status', header: 'Status', enableSorting: false, cell: ({ row }) => <StatusBadge label={String(row.original.status)} /> },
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
            <Link to={`/app/purchase-orders/${row.original.id}/receive`}>
              Receive arriving stock
            </Link>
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
      <header className="page-header">
        <h1>{title}</h1>
        <Link to="/app/purchase-orders/new">New purchase Draft</Link>
      </header>
      <nav aria-label="Purchasing views">
        <Link to="/app/purchase-orders">Purchase orders</Link> ·{' '}
        <Link to="/app/receipts">Receiving queue</Link> ·{' '}
        <Link to="/app/receipts?view=history">Posted history</Link>
      </nav>
      <p>
        {history
          ? `Posted history is immutable. Dates use ${access.me?.workspace.timezone}.`
          : view === 'receivable'
            ? 'Issued and partially received orders with positive open quantities. Review actual arriving stock before posting.'
            : 'Draft and cancelled orders do not contribute incoming supply.'}
      </p>
      <label>
        Search {title.toLowerCase()}
        <input {...list.searchInput} disabled={!list.applied} />
      </label>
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
            <label>
              <input
                type="checkbox"
                checked={filters.warehouseScope === 'active'}
                onChange={(event) =>
                  updateFilter('warehouseScope', event.target.checked ? 'active' : null)
                }
              />{' '}
              Active warehouses only
            </label>
          )}
          <label>
            From
            <input
              type="date"
              value={filters.from ?? ''}
              onChange={(event) => updateFilter('from', event.target.value || null)}
            />
          </label>
          <label>
            Through
            <input
              type="date"
              value={filters.to ?? ''}
              onChange={(event) => updateFilter('to', event.target.value || null)}
            />
          </label>
          {view === 'orders' && (
            <fieldset>
              <legend>Statuses</legend>
              {PO_STATUSES.map((status) => (
                <label key={status}>
                  <input
                    type="checkbox"
                    checked={filters.status?.split(',').includes(status) ?? false}
                    onChange={(event) => {
                      const selected = new Set(filters.status?.split(',') ?? []);
                      if (event.target.checked) selected.add(status);
                      else selected.delete(status);
                      updateFilter(
                        'status',
                        PO_STATUSES.filter((value) => selected.has(value)).join(',') || null,
                      );
                    }}
                  />{' '}
                  {status}
                </label>
              ))}
            </fieldset>
          )}
          {filters.purchaseOrderId && (
            <p>
              History for{' '}
              <Link to={`/app/purchase-orders/${filters.purchaseOrderId}`}>
                this purchase order
              </Link>{' '}
              <button type="button" onClick={() => updateFilter('purchaseOrderId', null)}>
                Remove order filter
              </button>
            </p>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={() =>
          navigate(
            view === 'orders'
              ? '/app/purchase-orders'
              : history
                ? '/app/receipts?view=history'
                : '/app/receipts',
          )
        }
      >
        Clear filters
      </button>
      {!params && (
        <p role="alert">
          This URL contains invalid or incompatible filters. Clear them to load results.
        </p>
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
