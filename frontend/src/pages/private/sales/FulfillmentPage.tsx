import type { ChangeEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
import { Ban, ClipboardList, Truck } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { ServerTable } from '../../../components/tables/ServerTable';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import {
  fulfillmentPolicy,
  fulfillmentApiParams,
  type FulfillmentView,
} from '../../../features/sales/fulfillmentPolicy';
import { Button } from '../../../components/ui/button';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { FilterBar } from '../../../components/filters/FilterBar';
import { useFilterDraft } from '../../../components/filters/useFilterDraft';
import { countFilters } from '../../../components/filters/filterCounts';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

type Row = {
  id: string;
  reference: string;
  customer: string;
  warehouse: string;
  date: string;
  sourceId: string;
  sourceReference: string;
  tracking: string | null;
};

export function FulfillmentPage() {
  const location = useLocation();
  const raw = new URLSearchParams(location.search).get('view') ?? 'to-pick';
  if (!['to-pick', 'ready-to-ship', 'history'].includes(raw))
    return (
      <div className="stack sr-enter">
        <PageHeader title="Fulfillment" />
        <InlineNotice tone="danger">Invalid fulfillment view.</InlineNotice>
        <Button asChild variant="outline" className="w-fit">
          <Link to="/app/shipments">Clear filters</Link>
        </Button>
      </div>
    );
  return <FulfillmentList key={raw} view={raw as FulfillmentView} />;
}

function FulfillmentList({ view }: { view: FulfillmentView }) {
  const access = useAccess(),
    api = useCatalogApi(),
    navigate = useNavigate();
  const list = useReadList(fulfillmentPolicy(view));
  const params = list.applied ? fulfillmentApiParams(list.applied, view) : null;
  const history = view === 'history';
  const query = useQuery({
    queryKey: ['fulfillment', access.epoch, view, params?.toString()],
    enabled: access.phase === 'private' && params !== null,
    queryFn: async ({ signal }) => {
      if (history) {
        const result = await api.listShipments(params!, signal);
        return {
          meta: result.meta,
          rows: result.data.map(
            (r): Row => ({
              id: r.id,
              reference: r.reference,
              customer: r.customer.businessName,
              warehouse: r.warehouse.code,
              date: r.postedAt,
              sourceId: r.salesOrderId,
              sourceReference: r.salesOrderReference,
              tracking: r.trackingReference,
            }),
          ),
        };
      }
      const result = await api.listFulfillment(params!, signal);
      return {
        meta: result.meta,
        rows: result.data.map(
          (r): Row => ({
            id: r.id,
            reference: r.reference,
            customer: r.customer.businessName,
            warehouse: r.warehouse.code,
            date: r.shipDate,
            sourceId: r.id,
            sourceReference: r.reference,
            tracking: null,
          }),
        ),
      };
    },
  });
  const { draft, setDraft, resetFromApplied } = useFilterDraft(list.applied?.filters);
  const appliedFilters = list.applied?.filters;
  const activeFilterCount = countFilters(appliedFilters, {});
  const filtersActive = activeFilterCount > 0 || Boolean(list.applied?.search);
  const draftFilters = draft ?? appliedFilters ?? {};
  const patchDraftFilter = (key: string, value: string | null) => {
    const next = { ...draftFilters };
    if (value) next[key] = value;
    else delete next[key];
    setDraft(next);
  };
  const clearFilters = () =>
    navigate(view === 'to-pick' ? '/app/shipments' : `/app/shipments?view=${view}`);
  const columns: ColumnDef<Row>[] = [
    {
      id: 'reference',
      header: history ? 'Shipment' : 'Sales order',
      enableSorting: false,
      cell: ({ row }) => (
        <Link
          className="font-medium no-underline hover:underline"
          to={history ? `/app/shipments/${row.original.id}` : `/app/sales-orders/${row.original.id}`}
        >
          {row.original.reference}
        </Link>
      ),
    },
    { id: 'customer', header: 'Recorded customer', accessorKey: 'customer', enableSorting: false },
    {
      id: 'warehouse',
      header: 'Recorded warehouse',
      accessorKey: 'warehouse',
      enableSorting: false,
    },
    {
      id: history ? 'posted-at' : 'ship-date',
      header: history ? 'Posted instant' : 'Planned ship date',
      accessorKey: 'date',
      enableSorting: false,
    },
    {
      id: 'status',
      header: 'Status',
      enableSorting: false,
      cell: () => (
        <StatusBadge
          label={history ? 'shipped' : view === 'to-pick' ? 'confirmed' : 'picked'}
          className="capitalize"
        />
      ),
    },
    {
      id: 'context',
      header: history ? 'Source / tracking' : 'Preparation',
      enableSorting: false,
      cell: ({ row }) =>
        history ? (
          <>
            <Link to={`/app/sales-orders/${row.original.sourceId}`}>
              {row.original.sourceReference}
            </Link>{' '}
            · {row.original.tracking ?? 'No tracking reference'}
          </>
        ) : (
          <div className="flex flex-wrap gap-2">
            <Button asChild size="compact" variant={view === 'to-pick' ? 'secondary' : 'default'}>
              <Link
                to={`/app/sales-orders/${row.original.id}/${view === 'to-pick' ? 'pick-list' : 'ship'}`}
              >
                {view === 'to-pick' ? (
                  <ClipboardList className="size-4" aria-hidden />
                ) : (
                  <Truck className="size-4" aria-hidden />
                )}
                {view === 'to-pick' ? 'Open full pick list' : 'Review full shipment'}
              </Link>
            </Button>
            <Button asChild size="compact" variant="destructive">
              <Link to={`/app/sales-orders/${row.original.id}/cancel`}>
                <Ban className="size-4" aria-hidden />
                Cancellation review
              </Link>
            </Button>
          </div>
        ),
    },
  ];
  const title = history ? 'Posted shipment history' : view === 'to-pick' ? 'To pick' : 'Ready to ship';
  return (
    <div className="stack sr-enter">
      <PageHeader
        title={title}
        description={
          history
            ? `Immutable shipment facts. Date filters use ${access.me?.workspace.timezone}.`
            : 'Queues reflect current order state. Loading a queue holds no stock and performs no physical handling.'
        }
      />
      <nav aria-label="Fulfillment views" className="flex flex-wrap gap-2">
        <Button asChild variant={view === 'to-pick' ? 'secondary' : 'outline'} size="compact">
          <Link to="/app/shipments" aria-current={view === 'to-pick' ? 'page' : undefined}>
            To pick
          </Link>
        </Button>
        <Button asChild variant={view === 'ready-to-ship' ? 'secondary' : 'outline'} size="compact">
          <Link
            to="/app/shipments?view=ready-to-ship"
            aria-current={view === 'ready-to-ship' ? 'page' : undefined}
          >
            Ready to ship
          </Link>
        </Button>
        <Button asChild variant={history ? 'secondary' : 'outline'} size="compact">
          <Link
            to="/app/shipments?view=history"
            aria-current={history ? 'page' : undefined}
          >
            Posted history
          </Link>
        </Button>
      </nav>
      <FilterBar
        searchId="fulfillment-search"
        searchLabel={`Search ${
          history
            ? 'shipment or sales-order reference'
            : 'sales-order reference or recorded customer'
        }`}
        searchValue={list.searchInput.value}
        searchPlaceholder={
          history
            ? 'Search shipment or sales-order reference'
            : 'Search sales-order reference or recorded customer'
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
              <MasterPicker
                family="customer"
                label="Customer filter"
                inputId="fulfillment-draft-customer"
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
                inputId="fulfillment-draft-warehouse"
                state="all"
                selection={
                  draftFilters.warehouseId
                    ? { id: draftFilters.warehouseId, label: `Warehouse ${draftFilters.warehouseId}` }
                    : null
                }
                onPick={(r) => patchDraftFilter('warehouseId', r.id)}
                clear={() => patchDraftFilter('warehouseId', null)}
              />
              {['from', 'to'].map((key) => (
                <div key={key} className="grid gap-1.5">
                  <Label htmlFor={`fulfillment-date-${key}`}>
                    {history ? 'Posted date' : 'Ship date'} {key}
                  </Label>
                  <Input
                    id={`fulfillment-date-${key}`}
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
        onClearFilters={clearFilters}
        clearDisabled={activeFilterCount === 0 && !list.applied?.search}
      />
      {appliedFilters?.salesOrderId && (
        <p className="flex flex-wrap items-center gap-2 text-[length:var(--sr-type-small-size)]">
          History for{' '}
          <Link to={`/app/sales-orders/${appliedFilters.salesOrderId}`}>this sales order</Link>
          <Button
            type="button"
            variant="outline"
            size="compact"
            onClick={() => {
              if (list.applied) {
                const next = { ...list.applied.filters };
                delete next.salesOrderId;
                list.apply({ filters: next });
              }
            }}
          >
            Remove order filter
          </Button>
        </p>
      )}
      {!params && (
        <InlineNotice tone="danger">
          Invalid or incompatible filters. Clear them to load results.
        </InlineNotice>
      )}
      <ServerTable
        caption={
          history
            ? 'Posted shipments'
            : view === 'to-pick'
              ? 'Confirmed orders to pick'
              : 'Picked orders ready to ship'
        }
        columns={columns}
        rows={query.data?.rows ?? []}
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
  );
}
