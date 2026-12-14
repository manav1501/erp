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
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { FilterBar } from '../../../components/filters/FilterBar';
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
  const filters = list.applied?.filters ?? {};
  const filter = (key: string, value: string | null) => {
    const next = { ...filters };
    if (value) next[key] = value;
    else delete next[key];
    list.apply({ filters: next });
  };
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
      <SectionCard title="Filters" description="Search the current fulfillment view.">
        <div className="grid gap-[var(--sr-space-4)]">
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
            onClear={() =>
              navigate(view === 'to-pick' ? '/app/shipments' : `/app/shipments?view=${view}`)
            }
          />
          {list.applied && (
            <div className="list-toolbar">
              <MasterPicker
                family="customer"
                label="Customer filter"
                inputId="fulfillment-customer"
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
                inputId="fulfillment-warehouse"
                state="all"
                selection={
                  filters.warehouseId
                    ? { id: filters.warehouseId, label: `Warehouse ${filters.warehouseId}` }
                    : null
                }
                onPick={(r) => filter('warehouseId', r.id)}
                clear={() => filter('warehouseId', null)}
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
                    value={filters[key] ?? ''}
                    onChange={(e) => filter(key, e.target.value || null)}
                  />
                </div>
              ))}
              {filters.salesOrderId && (
                <p className="flex flex-wrap items-center gap-2">
                  History for{' '}
                  <Link to={`/app/sales-orders/${filters.salesOrderId}`}>this sales order</Link>
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    onClick={() => filter('salesOrderId', null)}
                  >
                    Remove order filter
                  </Button>
                </p>
              )}
            </div>
          )}
        </div>
      </SectionCard>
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
