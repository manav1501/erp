import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { dashboardParams } from '../../../features/reports/readPolicy';
export function DashboardPage() {
  const access = useAccess(),
    api = useCatalogApi(),
    [search, setSearch] = useSearchParams(),
    params = dashboardParams(search);
  const query = useQuery({
      queryKey: ['dashboard', access.epoch, 'private', access.me?.workspace.id, params?.toString()],
      enabled: access.phase === 'private' && params !== null,
      queryFn: ({ signal }) => api.getDashboard(params!, signal),
    }),
    r = query.data?.data;
  const warehouseId = params?.get('warehouseId');
  const to = (path: string, extras: Record<string, string> = {}) =>
    `${path}?${new URLSearchParams({ ...Object.fromEntries(params ?? []), ...extras })}`;
  return (
    <section className="surface stack">
      <h1>Dashboard</h1>
      <p>
        Applied scope:{' '}
        {warehouseId ? `single active warehouse ${warehouseId}` : 'All active warehouses'}. Cards
        share one response observation; drilldowns obtain a new observation.
      </p>
      <button type="button" onClick={() => setSearch({ warehouseScope: 'active' })}>
        All active warehouses
      </button>
      <MasterPicker
        family="warehouse"
        label="Choose one active warehouse"
        inputId="dashboard-warehouse"
        selection={warehouseId ? { id: warehouseId, label: warehouseId } : null}
        onPick={(w) => setSearch({ warehouseId: w.id })}
      />
      {!params && (
        <p role="alert">
          Invalid dashboard scope. Choose All active warehouses or an active warehouse to continue.
        </p>
      )}
      {query.isPending && params && (
        <p role="status">
          {query.isPaused ? 'Reconnect to load the dashboard.' : 'Loading dashboard…'}
        </p>
      )}
      {query.isPaused && r && (
        <p role="alert">Reconnect to refresh. The last observation is shown.</p>
      )}
      {query.isError && (
        <p role="alert">
          {r
            ? 'The last observation is shown; refresh failed.'
            : 'Dashboard unavailable. A removed or archived selector is not replaced with All active automatically.'}
        </p>
      )}
      <button
        type="button"
        disabled={!params}
        onClick={() => {
          void query.refetch();
        }}
      >
        Refresh dashboard
      </button>
      {query.data?.meta.observation && (
        <p>
          Observed {query.data.meta.observation.observedAt}, timezone{' '}
          {query.data.meta.observation.timezone}.
        </p>
      )}
      {r && (
        <>
          {r.warehouseScope.warehouseIds.length === 0 ? (
            <p>
              No active warehouses are configured.{' '}
              <Link to="/app/warehouses">Set up warehouses</Link>
            </p>
          ) : (
            <>
              <p>{r.warehouseScope.warehouseIds.length} selected active warehouse(s).</p>
              <div className="list-toolbar">
                <Link to={to('/app/reports/low-stock')}>Low-stock SKUs: {r.lowStockSkuCount}</Link>
                <Link to={to('/app/receipts', { view: 'receivable' })}>
                  Open receipt orders: {r.openReceiptOrderCount}
                </Link>
                <Link to={`${to('/app/sales-orders', { status: 'confirmed' })}&status=picked`}>
                  Orders awaiting dispatch: {r.awaitingDispatchOrderCount}
                </Link>
              </div>
              <p>
                SKU count is distinct across warehouses; open receipts count orders, rather than
                their lines.
              </p>
            </>
          )}
          <h2>Recent physical movements — latest 10</h2>
          <Link to={to('/app/movements')}>All matching movement history</Link>
          {r.recentMovements.length === 0 ? (
            <p>No recorded physical movements in this warehouse scope.</p>
          ) : (
            <ul>
              {r.recentMovements.map((m) => (
                <li key={m.id}>
                  <Link to={`/app/movements/${m.id}`}>
                    {m.product.sku}: {m.quantityDelta > 0 ? '+' : ''}
                    {m.quantityDelta} {m.product.unit} · {m.warehouse.code}/{m.bin.code} · {m.type}{' '}
                    · {m.postedAt}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
