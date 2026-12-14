import type { ChangeEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router-dom';
import type {
  LowRow,
  LowSummary,
  OutstandingRow,
  OutstandingSummary,
  Page,
  Observation,
} from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { ServerTable } from '../../../components/tables/ServerTable';
import { reportPolicies, reportApiParams, reportNames } from '../../../features/reports/readPolicy';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { ReportHeader } from '../../../features/reports/ReportHeader';
import { Card, CardContent } from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { PageHeader } from '../../../components/ui/page-header';
import { FilterBar } from '../../../components/filters/FilterBar';
import { GroupBarChart } from '../../../components/charts';
type Kind = 'low-stock' | 'outstanding-purchases';
type Result<T, S> = {
  data: T[];
  meta: { page: Page | null; summary: S | null; observation: Observation | null };
};
function ReportScreen<T, S>({
  kind,
  read,
  columns,
  rowId,
  summary,
}: {
  kind: Kind;
  read: (p: URLSearchParams, signal: AbortSignal) => Promise<Result<T, S>>;
  columns: ColumnDef<T>[];
  rowId: (r: T) => string;
  summary: (s: S) => React.ReactNode;
}) {
  const access = useAccess(),
    list = useReadList(reportPolicies[kind]),
    params = list.applied ? reportApiParams(list.applied, kind) : null;
  const query = useQuery({
      queryKey: [
        'reports',
        access.epoch,
        'private',
        access.me?.workspace.id,
        kind,
        params?.toString(),
      ],
      enabled: access.phase === 'private' && params !== null,
      queryFn: ({ signal }) => read(params!, signal),
    }),
    filters = list.applied?.filters ?? {};
  const filter = (key: string, value: string | null) => {
    const next = { ...filters };
    if (value) next[key] = value;
    else delete next[key];
    if (key === 'warehouseId') delete next.warehouseScope;
    if (key === 'warehouseScope') delete next.warehouseId;
    list.apply({ filters: next });
  };
  return (
    <section className="stack sr-enter">
      <PageHeader
        title={reportNames[kind]}
        description={
          kind === 'low-stock'
            ? 'Active product/warehouse pairs at or below threshold, based on full warehouse available stock. Expected purchases and transit remain separate.'
            : 'Positive receivable lines from Issued or Partially Received purchase orders, using recorded commercial snapshots. Expected dates are calendar days, not posting instants.'
        }
      />
      <ReportHeader kind={kind} params={params} />
      {query.data?.meta.observation && (
        <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          Observed {query.data.meta.observation.observedAt}; timezone{' '}
          {query.data.meta.observation.timezone}. One response snapshot.
        </p>
      )}
      <Card>
        <CardContent className="grid gap-4">
          <FilterBar
            searchId="report-search"
            searchLabel={`Search ${kind === 'low-stock' ? 'product SKU/name' : 'recorded PO reference or product'}`}
            searchValue={list.searchInput.value}
            searchPlaceholder={
              kind === 'low-stock' ? 'Search product SKU/name' : 'Search recorded PO reference or product'
            }
            onSearchChange={(value) =>
              list.searchInput.onChange({
                target: { value },
                nativeEvent: {},
              } as unknown as ChangeEvent<HTMLInputElement>)
            }
            filters={
              list.applied
                ? [
                    {
                      id: 'report-sort',
                      label: 'Sort',
                      value: list.applied.sort,
                      options: reportPolicies[kind].sorts.map((s) => ({
                        value: s,
                        label: s.startsWith('-') ? `${s.slice(1)} descending` : `${s} ascending`,
                      })),
                      onChange: (value) => list.apply({ sort: value }),
                    },
                  ]
                : []
            }
            onClear={list.clear}
          />
          {list.applied && (
            <div className="grid gap-4 md:grid-cols-2">
              <MasterPicker
                family="warehouse"
                inputId="report-warehouse"
                label="Warehouse filter"
                state={kind === 'low-stock' ? 'active' : 'all'}
                selection={
                  filters.warehouseId ? { id: filters.warehouseId, label: filters.warehouseId } : null
                }
                onPick={(r) => filter('warehouseId', r.id)}
                clear={() => filter('warehouseId', null)}
              />
              {kind === 'low-stock' && (
                <div className="flex items-center gap-2">
                  <input
                    id="report-all-active"
                    type="checkbox"
                    checked={filters.warehouseScope === 'active'}
                    onChange={(e) => filter('warehouseScope', e.target.checked ? 'active' : null)}
                  />
                  <Label htmlFor="report-all-active">Explicit All active warehouses</Label>
                </div>
              )}
              <MasterPicker
                family="product"
                inputId="report-product"
                label="Product filter"
                state={kind === 'low-stock' ? 'active' : 'all'}
                selection={
                  filters.productId ? { id: filters.productId, label: filters.productId } : null
                }
                onPick={(r) => filter('productId', r.id)}
                clear={() => filter('productId', null)}
              />
              {kind === 'outstanding-purchases' && (
                <>
                  <MasterPicker
                    family="supplier"
                    inputId="report-supplier"
                    label="Supplier filter"
                    state="all"
                    selection={
                      filters.supplierId ? { id: filters.supplierId, label: filters.supplierId } : null
                    }
                    onPick={(r) => filter('supplierId', r.id)}
                    clear={() => filter('supplierId', null)}
                  />
                  {['from', 'to'].map((k) => (
                    <div key={k} className="grid gap-1">
                      <Label htmlFor={`report-date-${k}`}>Expected delivery date {k}</Label>
                      <Input
                        id={`report-date-${k}`}
                        type="date"
                        value={filters[k] ?? ''}
                        onChange={(e) => filter(k, e.target.value || null)}
                      />
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
        </CardContent>
      </Card>
      {!params && (
        <InlineNotice tone="danger">The applied filters are invalid. Clear them to load results.</InlineNotice>
      )}
      {query.data?.meta.summary && summary(query.data.meta.summary)}
      <ServerTable
        caption={reportNames[kind]}
        columns={columns}
        rows={query.data?.data ?? []}
        rowId={rowId}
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
    </section>
  );
}
const lowColumns: ColumnDef<LowRow>[] = [
  {
    id: 'sku',
    header: 'SKU / current product',
    enableSorting: false,
    cell: ({ row }) => (
      <Link to={`/app/products/${row.original.product.productId}`}>
        {row.original.product.sku} — {row.original.product.name}
      </Link>
    ),
  },
  {
    id: 'warehouse',
    header: 'Warehouse',
    enableSorting: false,
    cell: ({ row }) => (
      <Link to={`/app/warehouses/${row.original.warehouse.warehouseId}`}>
        {row.original.warehouse.code}
      </Link>
    ),
  },
  {
    id: 'unit',
    header: 'Unit',
    enableSorting: false,
    cell: ({ row }) => row.original.product.unit,
  },
  ...(
    [
      'threshold',
      'onHand',
      'reserved',
      'available',
      'incomingPurchases',
      'inboundTransit',
      'outboundTransit',
    ] as const
  ).map((key) => ({
    accessorKey: key,
    header: {
      threshold: 'Threshold',
      onHand: 'On hand',
      reserved: 'Reserved',
      available: 'Available',
      incomingPurchases: 'Expected purchases',
      inboundTransit: 'Inbound transit',
      outboundTransit: 'Outbound transit',
    }[key],
    enableSorting: false,
  })),
  {
    id: 'stock',
    header: 'Context',
    enableSorting: false,
    cell: ({ row }) => (
      <Link
        to={`/app/inventory?${new URLSearchParams({ warehouseId: row.original.warehouse.warehouseId, productId: row.original.product.productId })}`}
      >
        Current bin stock
      </Link>
    ),
  },
];
const outstandingColumns: ColumnDef<OutstandingRow>[] = [
  {
    id: 'reference',
    header: 'Recorded PO',
    enableSorting: false,
    cell: ({ row }) => (
      <Link to={`/app/purchase-orders/${row.original.purchaseOrderId}`}>
        {row.original.reference}
      </Link>
    ),
  },
  {
    id: 'supplier',
    header: 'Recorded supplier',
    enableSorting: false,
    cell: ({ row }) => (
      <Link to={`/app/suppliers/${row.original.supplier.partyId}`}>
        {row.original.supplier.businessName}
      </Link>
    ),
  },
  {
    id: 'product',
    header: 'Recorded product / unit',
    enableSorting: false,
    cell: ({ row }) =>
      `${row.original.product.sku} — ${row.original.product.name} (${row.original.product.unit})`,
  },
  {
    id: 'warehouse',
    header: 'Recorded receiving warehouse',
    enableSorting: false,
    cell: ({ row }) => row.original.warehouse.code,
  },
  { accessorKey: 'expectedDate', header: 'Expected delivery day', enableSorting: false },
  ...(['ordered', 'received', 'closedRemainder', 'openReceivable'] as const).map((key) => ({
    accessorKey: key,
    header: {
      ordered: 'Ordered',
      received: 'Received',
      closedRemainder: 'Closed remainder',
      openReceivable: 'Open receivable',
    }[key],
    enableSorting: false,
  })),
];
export function LowReportPage() {
  const api = useCatalogApi();
  return (
    <ReportScreen<LowRow, LowSummary>
      kind="low-stock"
      read={api.listLowStock}
      columns={lowColumns}
      rowId={(r) => `${r.product.productId}:${r.warehouse.warehouseId}`}
      summary={(s) => (
        <Card>
          <CardContent className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[length:var(--sr-type-metric-size)] font-semibold tabular-nums">
                  {s.matchingPairs}
                </p>
                <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Matching product/warehouse pairs
                </p>
              </div>
              <div>
                <p className="text-[length:var(--sr-type-metric-size)] font-semibold tabular-nums">
                  {s.distinctProducts}
                </p>
                <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Distinct SKUs
                </p>
              </div>
            </div>
            {s.groups.length > 0 && (
              <GroupBarChart
                ariaLabel="Low-stock available quantities by group"
                summary="Available stock for matching low-stock groups across the full filter match, not only the visible table page."
                data={s.groups.slice(0, 12).map((g, index) => ({
                  label: `G${index + 1}`,
                  available: g.available,
                  onHand: g.onHand,
                  reserved: g.reserved,
                }))}
                series={[
                  { key: 'available', label: 'Available' },
                  { key: 'onHand', label: 'On hand' },
                  { key: 'reserved', label: 'Reserved' },
                ]}
              />
            )}
            <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
              Totals for displayed groups across all matching results. Each row is one complete
              warehouse group; expected supply is separate from available stock.
            </p>
          </CardContent>
        </Card>
      )}
    />
  );
}
export function OutstandingReportPage() {
  const api = useCatalogApi();
  return (
    <ReportScreen<OutstandingRow, OutstandingSummary>
      kind="outstanding-purchases"
      read={api.listOutstanding}
      columns={outstandingColumns}
      rowId={(r) => `${r.purchaseOrderId}:${r.purchaseOrderLineId}`}
      summary={(s) => (
        <Card>
          <CardContent className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[length:var(--sr-type-metric-size)] font-semibold tabular-nums">
                  {s.matchingLines}
                </p>
                <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Matching PO lines
                </p>
              </div>
              <div>
                <p className="text-[length:var(--sr-type-metric-size)] font-semibold tabular-nums">
                  {s.distinctPurchaseOrders}
                </p>
                <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                  Distinct orders
                </p>
              </div>
            </div>
            <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
              Totals for displayed groups across all matching results.
            </p>
            {s.groups.length > 0 && (
              <GroupBarChart
                ariaLabel="Outstanding purchase quantities by group"
                summary="Ordered versus open receivable quantities for matching outstanding purchase groups across the full filter match."
                data={s.groups.slice(0, 12).map((g, index) => ({
                  label: `G${index + 1}`,
                  ordered: g.ordered,
                  openReceivable: g.openReceivable,
                  received: g.received,
                }))}
                series={[
                  { key: 'ordered', label: 'Ordered' },
                  { key: 'received', label: 'Received' },
                  { key: 'openReceivable', label: 'Open' },
                ]}
              />
            )}
            <ul className="grid gap-2">
              {s.groups.map((g) => (
                <li
                  key={`${g.key.productId}:${g.key.unit}:${g.key.warehouseId}`}
                  className="rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] px-3 py-2 text-[length:var(--sr-type-small-size)]"
                >
                  Product {g.key.productId}, warehouse {g.key.warehouseId}: ordered {g.ordered},
                  received {g.received}, closed {g.closedRemainder}, open {g.openReceivable}{' '}
                  {g.key.unit}.
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    />
  );
}
