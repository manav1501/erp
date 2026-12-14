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
import { ChartCard } from '../../../components/ui/chart-card';
import { KpiCard } from '../../../components/ui/kpi-card';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { PageHeader } from '../../../components/ui/page-header';
import { FilterBar } from '../../../components/filters/FilterBar';
import { useFilterDraft } from '../../../components/filters/useFilterDraft';
import { countFilters } from '../../../components/filters/filterCounts';
import { Select } from '../../../components/ui/select';
import { Checkbox } from '../../../components/ui/checkbox';
import { GroupBarChart } from '../../../components/charts';
type Kind = 'low-stock' | 'outstanding-purchases';

type ReportDraft = {
  filters: Record<string, string>;
  sort: string;
};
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
    policy = reportPolicies[kind],
    list = useReadList(policy),
    params = list.applied ? reportApiParams(list.applied, kind) : null;
  const appliedBundle: ReportDraft | null = list.applied
    ? { filters: list.applied.filters, sort: list.applied.sort }
    : null;
  const { draft, setDraft, resetFromApplied } = useFilterDraft(appliedBundle);
  const appliedFilters = list.applied?.filters;
  const filterCount = countFilters(appliedFilters, {});
  const sortActive = Boolean(list.applied && list.applied.sort !== policy.defaultSort);
  const activeFilterCount = filterCount + (sortActive ? 1 : 0);
  const filtersActive = activeFilterCount > 0 || Boolean(list.applied?.search);
  const draftBundle = draft ?? appliedBundle;
  const draftFilters = draftBundle?.filters ?? {};
  const draftSort = draftBundle?.sort ?? policy.defaultSort;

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
  });

  const patchDraftFilter = (key: string, value: string | null) => {
    const next = { ...draftFilters };
    if (value) next[key] = value;
    else delete next[key];
    if (key === 'warehouseId') delete next.warehouseScope;
    if (key === 'warehouseScope') delete next.warehouseId;
    setDraft({ filters: next, sort: draftSort });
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
            filterModalSize="lg"
            filterContent={
              list.applied ? (
                <div className="grid gap-4">
                  <div className="grid gap-1.5">
                    <Label htmlFor="report-sort">Sort</Label>
                    <Select
                      id="report-sort"
                      value={draftSort}
                      onChange={(event) =>
                        setDraft({ filters: draftFilters, sort: event.target.value })
                      }
                    >
                      {policy.sorts.map((s) => (
                        <option key={s} value={s}>
                          {s.startsWith('-') ? `${s.slice(1)} descending` : `${s} ascending`}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <MasterPicker
                    family="warehouse"
                    inputId="report-draft-warehouse"
                    label="Warehouse filter"
                    state={kind === 'low-stock' ? 'active' : 'all'}
                    selection={
                      draftFilters.warehouseId
                        ? { id: draftFilters.warehouseId, label: draftFilters.warehouseId }
                        : null
                    }
                    onPick={(r) => patchDraftFilter('warehouseId', r.id)}
                    clear={() => patchDraftFilter('warehouseId', null)}
                  />
                  {kind === 'low-stock' && (
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="report-all-active"
                        checked={draftFilters.warehouseScope === 'active'}
                        onCheckedChange={(checked) =>
                          patchDraftFilter('warehouseScope', checked === true ? 'active' : null)
                        }
                      />
                      <Label htmlFor="report-all-active">Explicit All active warehouses</Label>
                    </div>
                  )}
                  <MasterPicker
                    family="product"
                    inputId="report-draft-product"
                    label="Product filter"
                    state={kind === 'low-stock' ? 'active' : 'all'}
                    selection={
                      draftFilters.productId
                        ? { id: draftFilters.productId, label: draftFilters.productId }
                        : null
                    }
                    onPick={(r) => patchDraftFilter('productId', r.id)}
                    clear={() => patchDraftFilter('productId', null)}
                  />
                  {kind === 'outstanding-purchases' && (
                    <>
                      <MasterPicker
                        family="supplier"
                        inputId="report-draft-supplier"
                        label="Supplier filter"
                        state="all"
                        selection={
                          draftFilters.supplierId
                            ? { id: draftFilters.supplierId, label: draftFilters.supplierId }
                            : null
                        }
                        onPick={(r) => patchDraftFilter('supplierId', r.id)}
                        clear={() => patchDraftFilter('supplierId', null)}
                      />
                      {['from', 'to'].map((k) => (
                        <div key={k} className="grid gap-1.5">
                          <Label htmlFor={`report-date-${k}`}>Expected delivery date {k}</Label>
                          <Input
                            id={`report-date-${k}`}
                            type="date"
                            value={draftFilters[k] ?? ''}
                            onChange={(e) => patchDraftFilter(k, e.target.value || null)}
                          />
                        </div>
                      ))}
                    </>
                  )}
                </div>
              ) : null
            }
            activeFilterCount={activeFilterCount}
            onOpenFilters={resetFromApplied}
            onApplyFilters={() => {
              if (draft && list.applied) {
                list.apply({ filters: draft.filters, sort: draft.sort });
              }
            }}
            onClearFilters={list.clear}
            clearDisabled={activeFilterCount === 0}
          />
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
    meta: { align: 'right' as const, variant: 'numeric' as const },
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
    meta: { align: 'right' as const, variant: 'numeric' as const },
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
        <div className="grid gap-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <KpiCard label="Matching product/warehouse pairs" value={s.matchingPairs} />
            <KpiCard label="Distinct SKUs" value={s.distinctProducts} />
          </div>
          {s.groups.length > 0 && (
            <ChartCard
              title="Low-stock by group"
              description="Available stock for matching groups across the full filter match, not only the visible table page."
            >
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
            </ChartCard>
          )}
          <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            Totals for displayed groups across all matching results. Each row is one complete
            warehouse group; expected supply is separate from available stock.
          </p>
        </div>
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
        <div className="grid gap-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <KpiCard label="Matching PO lines" value={s.matchingLines} />
            <KpiCard label="Distinct orders" value={s.distinctPurchaseOrders} />
          </div>
          <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            Totals for displayed groups across all matching results.
          </p>
          {s.groups.length > 0 && (
            <ChartCard
              title="Outstanding purchases by group"
              description="Ordered versus open receivable quantities across the full filter match."
            >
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
            </ChartCard>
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
        </div>
      )}
    />
  );
}
