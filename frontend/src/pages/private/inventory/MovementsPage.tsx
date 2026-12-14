import type { ChangeEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
import { type Movement } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { ServerTable } from '../../../components/tables/ServerTable';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import {
  movementPolicy,
  stockApiParams,
  MOVEMENT_SLUGS,
} from '../../../features/inventory/readPolicy';
import { ReportHeader } from '../../../features/reports/ReportHeader';
import { StockFilters } from '../../../features/inventory/StockFilters';
import { formatQuantity } from '../../../lib/formatters';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge, type BadgeTone } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { FilterBar } from '../../../components/filters/FilterBar';
import { useFilterDraft } from '../../../components/filters/useFilterDraft';
import { countFilters } from '../../../components/filters/filterCounts';
import { Input } from '../../../components/ui/input';
import { Select } from '../../../components/ui/select';
import { Label } from '../../../components/ui/label';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

const recordLink = 'font-medium no-underline hover:underline';
const summaryItem =
  'rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-3 py-2';

const movementPresentation: Record<string, { label: string; tone: BadgeTone }> = {
  opening: { label: 'Opening', tone: 'neutral' },
  purchaseReceipt: { label: 'Purchase receipt', tone: 'success' },
  salesShipment: { label: 'Sales shipment', tone: 'info' },
  transferDispatch: { label: 'Transfer dispatch', tone: 'info' },
  transferReceipt: { label: 'Transfer receipt', tone: 'success' },
  countAdjustment: { label: 'Count adjustment', tone: 'warning' },
};

const movementFilterLabel: Record<string, string> = {
  opening: 'Opening',
  'purchase-receipt': 'Purchase receipt',
  'sales-shipment': 'Sales shipment',
  'transfer-dispatch': 'Transfer dispatch',
  'transfer-receipt': 'Transfer receipt',
  'count-adjustment': 'Count adjustment',
};

const columns: ColumnDef<Movement>[] = [
  {
    id: 'posted-at',
    header: 'Posted',
    cell: ({ row }) => (
      <Link className={recordLink} to={`/app/movements/${row.original.id}`}>
        {row.original.postedAt}
      </Link>
    ),
  },
  {
    id: 'type',
    header: 'Type',
    enableSorting: false,
    cell: ({ row }) => {
      const presentation = movementPresentation[row.original.type];
      return (
        <StatusBadge
          label={presentation?.label ?? row.original.type}
          {...(presentation ? { tone: presentation.tone } : {})}
        />
      );
    },
  },
  {
    id: 'product',
    header: 'Recorded product',
    enableSorting: false,
    cell: ({ row }) => (
      <>
        {row.original.product.sku} — {row.original.product.name}
      </>
    ),
  },
  {
    id: 'location',
    header: 'Recorded location',
    enableSorting: false,
    cell: ({ row }) => `${row.original.warehouse.code} / ${row.original.bin.code}`,
  },
  {
    id: 'source',
    header: 'Reference',
    enableSorting: false,
    cell: ({ row }) => row.original.source.reference,
  },
  {
    id: 'delta',
    header: 'Change',
    enableSorting: false,
    meta: { align: 'right', variant: 'numeric' },
    cell: ({ row }) =>
      `${formatQuantity(row.original.quantityDelta, true)} ${row.original.product.unit}`,
  },
];

export function MovementsPage({ report = false }: { report?: boolean }) {
  const access = useAccess();
  const api = useCatalogApi();
  const list = useReadList(movementPolicy);
  const { draft, setDraft, resetFromApplied } = useFilterDraft(list.applied?.filters);
  const appliedFilters = list.applied?.filters;
  const activeFilterCount = countFilters(appliedFilters, {});
  const filtersActive = activeFilterCount > 0 || Boolean(list.applied?.search);
  const draftFilters = draft ?? appliedFilters ?? {};

  const params = list.applied ? stockApiParams(list.applied, true) : null;
  const query = useQuery({
    queryKey: [
      report ? 'reports' : 'movements',
      access.epoch,
      report ? 'movements' : 'stock',
      params?.toString(),
    ],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) =>
      report ? api.listMovementReport(params!, signal) : api.listMovements(params!, signal),
  });

  const patchDraftFilter = (key: string, value: string | null) => {
    const next = { ...draftFilters };
    if (value) next[key] = value;
    else delete next[key];
    setDraft(next);
  };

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
        title={report ? 'Movement report' : 'Stock movements'}
        description={`Immutable physical stock changes. Dates use ${access.me?.workspace.timezone}; the end date includes the complete local day.`}
      />
      {report && <ReportHeader kind="movements" params={params} />}
      {query.data?.meta.observation && (
        <InlineNotice tone="info">
          Observed {query.data.meta.observation.observedAt} ({query.data.meta.observation.timezone}
          ); one response snapshot.
        </InlineNotice>
      )}
      <SectionCard title="History">
        <div className="grid gap-4">
          <FilterBar
            searchId="movement-search"
            searchLabel="Search movement history"
            searchValue={list.searchInput.value}
            searchPlaceholder="Search movement history"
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
                  <StockFilters filters={draftFilters} onChange={(filters) => setDraft(filters)} />
                  <div className="grid min-w-[14rem] gap-1.5">
                    <Label htmlFor="movement-type">Movement type</Label>
                    <Select
                      id="movement-type"
                      className="min-h-28"
                      multiple
                      value={draftFilters.movementType?.split(',') ?? []}
                      onChange={(event) =>
                        patchDraftFilter(
                          'movementType',
                          Array.from(event.target.selectedOptions, (o) => o.value).join(',') || null,
                        )
                      }
                    >
                      {MOVEMENT_SLUGS.map((type) => (
                        <option key={type} value={type}>
                          {movementFilterLabel[type] ?? type}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                      <Label htmlFor="movement-from">From</Label>
                      <Input
                        id="movement-from"
                        type="date"
                        value={draftFilters.from ?? ''}
                        onChange={(event) => patchDraftFilter('from', event.target.value || null)}
                      />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="movement-to">Through</Label>
                      <Input
                        id="movement-to"
                        type="date"
                        value={draftFilters.to ?? ''}
                        onChange={(event) => patchDraftFilter('to', event.target.value || null)}
                      />
                    </div>
                  </div>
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
            <InlineNotice tone="danger">
              This history URL contains invalid or incompatible filters.{' '}
              <Button type="button" variant="outline" size="compact" onClick={list.clear}>
                Clear filters
              </Button>
            </InlineNotice>
          )}
          <ServerTable
            caption="Movement history"
            rows={query.data?.data ?? []}
            columns={columns}
            rowId={(row) => row.id}
            filtersActive={filtersActive}
            state={state}
            page={list.applied?.page ?? 1}
            pageSize={list.applied?.pageSize ?? 25}
            totalRows={query.data?.meta.page?.totalRows ?? 0}
            sorting={list.applied ? [{ id: 'posted-at', desc: list.applied.sort.startsWith('-') }] : []}
            onPage={(page, size) => list.apply({ page, pageSize: size as 25 | 50 | 100 })}
            onSort={(next) => {
              if (next[0]) list.apply({ sort: next[0].desc ? '-posted-at' : 'posted-at' });
            }}
            retry={() => {
              void query.refetch();
            }}
          />
        </div>
      </SectionCard>
      {query.data?.meta.summary && (
        <SectionCard title="Net changes for groups on this page">
          <p className="mb-3 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            Totals include all matching pages, grouped by recorded product, unit and affected
            warehouse.
          </p>
          <ul className="grid gap-2">
            {query.data.meta.summary.groups.map((group) => {
              const row = query.data!.data.find(
                (movement) =>
                  movement.product.productId === group.key.productId &&
                  movement.product.unit === group.key.unit &&
                  movement.warehouse.warehouseId === group.key.warehouseId,
              );
              return (
                <li
                  key={`${group.key.productId}:${group.key.unit}:${group.key.warehouseId}`}
                  className={summaryItem}
                >
                  {row?.product.sku} / {row?.warehouse.code}: {group.netChange > 0 ? '+' : ''}
                  {group.netChange} {group.key.unit}
                </li>
              );
            })}
          </ul>
        </SectionCard>
      )}
    </div>
  );
}