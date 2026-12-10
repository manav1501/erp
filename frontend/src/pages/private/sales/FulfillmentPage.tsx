import { useQuery } from '@tanstack/react-query';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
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
      <section className="surface">
        <h1>Fulfillment</h1>
        <p role="alert">Invalid fulfillment view.</p>
        <Link to="/app/shipments">Clear filters</Link>
      </section>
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
          rows: result.data.map((r): Row => ({
            id: r.id,
            reference: r.reference,
            customer: r.customer.businessName,
            warehouse: r.warehouse.code,
            date: r.postedAt,
            sourceId: r.salesOrderId,
            sourceReference: r.salesOrderReference,
            tracking: r.trackingReference,
          })),
        };
      }
      const result = await api.listFulfillment(params!, signal);
      return {
        meta: result.meta,
        rows: result.data.map((r): Row => ({
          id: r.id,
          reference: r.reference,
          customer: r.customer.businessName,
          warehouse: r.warehouse.code,
          date: r.shipDate,
          sourceId: r.id,
          sourceReference: r.reference,
          tracking: null,
        })),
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
          to={
            history ? `/app/shipments/${row.original.id}` : `/app/sales-orders/${row.original.id}`
          }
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
          <>
            <Link
              to={`/app/sales-orders/${row.original.id}/${view === 'to-pick' ? 'pick-list' : 'ship'}`}
            >
              {view === 'to-pick' ? 'Open full pick list' : 'Review full shipment'}
            </Link>{' '}
            · <Link to={`/app/sales-orders/${row.original.id}/cancel`}>Cancellation review</Link>
          </>
        ),
    },
  ];
  return (
    <section className="surface stack">
      <h1>
        {history ? 'Posted shipment history' : view === 'to-pick' ? 'To pick' : 'Ready to ship'}
      </h1>
      <nav aria-label="Fulfillment views">
        <Link to="/app/shipments">To pick</Link> ·{' '}
        <Link to="/app/shipments?view=ready-to-ship">Ready to ship</Link> ·{' '}
        <Link to="/app/shipments?view=history">Posted history</Link>
      </nav>
      <p>
        {history
          ? `Immutable shipment facts. Date filters use ${access.me?.workspace.timezone}.`
          : 'Queues reflect current order state. Loading a queue holds no stock and performs no physical handling.'}
      </p>
      <label>
        Search{' '}
        {history
          ? 'shipment or sales-order reference'
          : 'sales-order reference or recorded customer'}
        <input {...list.searchInput} disabled={!list.applied} />
      </label>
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
            <label key={key}>
              {history ? 'Posted date' : 'Ship date'} {key}
              <input
                type="date"
                value={filters[key] ?? ''}
                onChange={(e) => filter(key, e.target.value || null)}
              />
            </label>
          ))}
          {filters.salesOrderId && (
            <p>
              History for{' '}
              <Link to={`/app/sales-orders/${filters.salesOrderId}`}>this sales order</Link>
              <button onClick={() => filter('salesOrderId', null)}>Remove order filter</button>
            </p>
          )}
        </div>
      )}
      <button
        onClick={() =>
          navigate(view === 'to-pick' ? '/app/shipments' : `/app/shipments?view=${view}`)
        }
      >
        Clear filters
      </button>
      {!params && <p role="alert">Invalid or incompatible filters. Clear them to load results.</p>}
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
    </section>
  );
}
