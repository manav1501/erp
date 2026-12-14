import type { ChangeEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
import type { InventoryRow } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { ServerTable } from '../../../components/tables/ServerTable';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { inventoryPolicy, stockApiParams } from '../../../features/inventory/readPolicy';
import { ReportHeader } from '../../../features/reports/ReportHeader';
import { StockFilters } from '../../../features/inventory/StockFilters';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { SectionCard } from '../../../components/ui/card';
import { PageHeader } from '../../../components/ui/page-header';
import { FilterBar } from '../../../components/filters/FilterBar';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

const recordLink = 'font-medium no-underline hover:underline';
const summaryItem =
  'rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-3 py-2';

const columns: ColumnDef<InventoryRow>[] = [
  {
    id: 'sku',
    header: 'SKU',
    cell: ({ row }) => (
      <Link className={recordLink} to={`/app/products/${row.original.product.productId}`}>
        {row.original.product.sku}
      </Link>
    ),
  },
  { id: 'name', header: 'Product', cell: ({ row }) => row.original.product.name },
  {
    id: 'warehouse',
    header: 'Warehouse',
    cell: ({ row }) => (
      <Link className={recordLink} to={`/app/warehouses/${row.original.warehouse.warehouseId}`}>
        {row.original.warehouse.code}
      </Link>
    ),
  },
  {
    id: 'bin',
    header: 'Bin',
    cell: ({ row }) =>
      row.original.bin ? (
        <Link
          className={recordLink}
          to={`/app/warehouses/${row.original.warehouse.warehouseId}/bins/${row.original.bin.binId}`}
        >
          {row.original.bin.code}
        </Link>
      ) : (
        <span className="text-[var(--sr-color-foreground-muted)]">No bin balances</span>
      ),
  },
  { id: 'on-hand', accessorKey: 'onHand', header: 'On hand' },
  { accessorKey: 'reserved', header: 'Reserved' },
  { accessorKey: 'available', header: 'Available' },
  {
    id: 'unit',
    header: 'Unit',
    enableSorting: false,
    cell: ({ row }) => row.original.product.unit,
  },
  {
    id: 'context',
    header: 'History',
    enableSorting: false,
    cell: ({ row }) => (
      <span className="inline-flex flex-wrap items-center gap-2">
        {row.original.kind !== 'balance' && (
          <Badge tone="neutral" icon={false}>
            Known zero
          </Badge>
        )}
        <Link
          className={recordLink}
          to={`/app/movements?${new URLSearchParams({ productId: row.original.product.productId, warehouseId: row.original.warehouse.warehouseId, ...(row.original.bin ? { binId: row.original.bin.binId } : {}) })}`}
        >
          Movements
        </Link>
      </span>
    ),
  },
];
export function InventoryPage({ report = false }: { report?: boolean }) {
  const access = useAccess();
  const api = useCatalogApi();
  const list = useReadList(inventoryPolicy);
  const params = list.applied ? stockApiParams(list.applied, false) : null;
  const query = useQuery({
    queryKey: [
      report ? 'reports' : 'inventory',
      access.epoch,
      report ? 'current-inventory' : 'stock',
      params?.toString(),
    ],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) =>
      report ? api.listInventoryReport(params!, signal) : api.listInventory(params!, signal),
  });
  const state = !params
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
  return (
    <div className="grid gap-[var(--sr-space-4)]">
      <PageHeader
        title={report ? 'Current inventory report' : 'Inventory'}
        description="Available = on hand − reserved. Incoming purchases and stock in transit are shown separately."
      />
      {report && <ReportHeader kind="current-inventory" params={params} />}
      {query.data?.meta.observation && (
        <InlineNotice tone="info">
          Observed {query.data.meta.observation.observedAt} ({query.data.meta.observation.timezone}
          ); one response snapshot.
        </InlineNotice>
      )}
      <SectionCard title="Balances">
        <div className="grid gap-4">
          <FilterBar
            searchId="inventory-search"
            searchLabel="Search inventory"
            searchValue={list.searchInput.value}
            searchPlaceholder="Search inventory"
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
                      id: 'inventory-status',
                      label: 'Status',
                      value: list.applied.filters.state ?? 'active',
                      options: [
                        { value: 'active', label: 'Active' },
                        { value: 'archived', label: 'Archived records' },
                        { value: 'all', label: 'All' },
                      ],
                      onChange: (value) => {
                        if (!list.applied) return;
                        list.apply({ filters: { ...list.applied.filters, state: value } });
                      },
                    },
                    {
                      id: 'inventory-level',
                      label: 'Stock level',
                      value: list.applied.filters.lowStock ?? '',
                      options: [
                        { value: '', label: 'All levels' },
                        { value: 'true', label: 'Low stock' },
                        { value: 'false', label: 'Above threshold' },
                      ],
                      onChange: (value) => {
                        if (!list.applied) return;
                        const filters = { ...list.applied.filters };
                        if (value) filters.lowStock = value;
                        else delete filters.lowStock;
                        list.apply({ filters });
                      },
                    },
                  ]
                : []
            }
            onClear={list.clear}
          />
          {list.applied && (
            <StockFilters applied={list.applied} change={(filters) => list.apply({ filters })} />
          )}
          {!params && (
            <InlineNotice tone="danger">
              This inventory URL contains invalid or incompatible filters.{' '}
              <Button type="button" variant="outline" size="compact" onClick={list.clear}>
                Clear filters
              </Button>
            </InlineNotice>
          )}
          <ServerTable
            caption="Inventory balances"
            rows={query.data?.data ?? []}
            columns={columns}
            rowId={(row) => row.displayKey}
            state={state}
            page={list.applied?.page ?? 1}
            pageSize={list.applied?.pageSize ?? 25}
            totalRows={query.data?.meta.page?.totalRows ?? 0}
            sorting={
              list.applied
                ? [{ id: list.applied.sort.replace(/^-/, ''), desc: list.applied.sort.startsWith('-') }]
                : []
            }
            onPage={(page, size) => list.apply({ page, pageSize: size as 25 | 50 | 100 })}
            onSort={(next) => {
              if (next[0]) list.apply({ sort: `${next[0].desc ? '-' : ''}${next[0].id}` });
            }}
            retry={() => {
              void query.refetch();
            }}
          />
        </div>
      </SectionCard>
      {query.data?.meta.summary && (
        <SectionCard title="Totals for products on this page">
          <p className="mb-3 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            {query.data.meta.summary.distinctProducts} matching products. Each total covers all
            matching pages for that product and unit.
          </p>
          <ul className="grid gap-2">
            {query.data.meta.summary.groups.map((group) => (
              <li key={`${group.key.productId}:${group.key.unit}`} className={summaryItem}>
                {
                  query.data!.data.find((row) => row.product.productId === group.key.productId)
                    ?.product.sku
                }{' '}
                ({group.key.unit}): on hand {group.onHand}, reserved {group.reserved}, available{' '}
                {group.available}
              </li>
            ))}
          </ul>
        </SectionCard>
      )}
      {query.data?.meta.summary && (
        <SectionCard
          title="Warehouse context"
          description="Product and warehouse totals; these quantities are not bin stock."
        >
          <ul className="grid gap-2">
            {query.data.meta.summary.warehouseContext.map((context) => {
              const row = query.data!.data.find(
                (item) =>
                  item.product.productId === context.productId &&
                  item.warehouse.warehouseId === context.warehouseId,
              );
              return (
                <li key={`${context.productId}:${context.warehouseId}`} className={summaryItem}>
                  {row?.product.sku} / {row?.warehouse.code}: incoming purchases{' '}
                  {context.incomingPurchases}; transit inbound {context.inboundTransit}, outbound{' '}
                  {context.outboundTransit}
                </li>
              );
            })}
          </ul>
        </SectionCard>
      )}
    </div>
  );
}
