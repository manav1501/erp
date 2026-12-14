import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, PackageOpen, RefreshCw, Truck } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { dashboardParams } from '../../../features/reports/readPolicy';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, SectionCard } from '../../../components/ui/card';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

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
    <div className="stack sr-enter">
      <PageHeader
        title="Dashboard"
        description={
          warehouseId
            ? `Applied scope: single active warehouse ${warehouseId}. Cards share one response observation; drilldowns obtain a new observation.`
            : 'Applied scope: All active warehouses. Cards share one response observation; drilldowns obtain a new observation.'
        }
        actions={
          <Button
            type="button"
            variant="outline"
            disabled={!params}
            onClick={() => {
              void query.refetch();
            }}
          >
            <RefreshCw className="size-4" aria-hidden />
            Refresh dashboard
          </Button>
        }
      />

      <SectionCard title="Warehouse scope" description="Narrow metrics to one active warehouse or all active warehouses.">
        <div className="flex flex-wrap items-end gap-3">
          <Button type="button" variant="secondary" onClick={() => setSearch({ warehouseScope: 'active' })}>
            All active warehouses
          </Button>
          <div className="min-w-[16rem] flex-1">
            <MasterPicker
              family="warehouse"
              label="Choose one active warehouse"
              inputId="dashboard-warehouse"
              selection={warehouseId ? { id: warehouseId, label: warehouseId } : null}
              onPick={(w) => setSearch({ warehouseId: w.id })}
            />
          </div>
        </div>
      </SectionCard>

      {!params && (
        <InlineNotice tone="danger">
          Invalid dashboard scope. Choose All active warehouses or an active warehouse to continue.
        </InlineNotice>
      )}
      {query.isPending && params && (
        <InlineNotice tone="info">
          {query.isPaused ? 'Reconnect to load the dashboard.' : 'Loading dashboard…'}
        </InlineNotice>
      )}
      {query.isPaused && r && (
        <InlineNotice tone="warning">Reconnect to refresh. The last observation is shown.</InlineNotice>
      )}
      {query.isError && (
        <InlineNotice tone="danger">
          {r
            ? 'The last observation is shown; refresh failed.'
            : 'Dashboard unavailable. A removed or archived selector is not replaced with All active automatically.'}
        </InlineNotice>
      )}
      {query.data?.meta.observation && (
        <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          Observed {query.data.meta.observation.observedAt}, timezone{' '}
          {query.data.meta.observation.timezone}.
        </p>
      )}

      {r && (
        <>
          {r.warehouseScope.warehouseIds.length === 0 ? (
            <InlineNotice tone="warning">
              No active warehouses are configured.{' '}
              <Link to="/app/warehouses">Set up warehouses</Link>
            </InlineNotice>
          ) : (
            <>
              <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                {r.warehouseScope.warehouseIds.length} selected active warehouse(s).
              </p>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <Card className="sr-lift">
                  <CardHeader>
                    <div className="mb-1 inline-flex size-9 items-center justify-center rounded-[var(--sr-radius-md)] bg-[var(--sr-color-warning-surface)] text-[var(--sr-color-warning-foreground)]">
                      <AlertTriangle className="size-4" aria-hidden />
                    </div>
                    <CardDescription>Low-stock SKUs</CardDescription>
                    <CardTitle className="text-[length:var(--sr-type-metric-size)] tabular-nums">
                      {r.lowStockSkuCount}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="link" size="compact">
                      <Link to={to('/app/reports/low-stock')}>View low-stock report</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="sr-lift">
                  <CardHeader>
                    <div className="mb-1 inline-flex size-9 items-center justify-center rounded-[var(--sr-radius-md)] bg-[var(--sr-color-info-surface)] text-[var(--sr-color-info-foreground)]">
                      <PackageOpen className="size-4" aria-hidden />
                    </div>
                    <CardDescription>Open receipt orders</CardDescription>
                    <CardTitle className="text-[length:var(--sr-type-metric-size)] tabular-nums">
                      {r.openReceiptOrderCount}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="link" size="compact">
                      <Link to={to('/app/receipts', { view: 'receivable' })}>View receivable queue</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="sr-lift">
                  <CardHeader>
                    <div className="mb-1 inline-flex size-9 items-center justify-center rounded-[var(--sr-radius-md)] bg-[var(--sr-color-selection)] text-[var(--sr-color-primary)]">
                      <Truck className="size-4" aria-hidden />
                    </div>
                    <CardDescription>Orders awaiting dispatch</CardDescription>
                    <CardTitle className="text-[length:var(--sr-type-metric-size)] tabular-nums">
                      {r.awaitingDispatchOrderCount}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="link" size="compact">
                      <Link to={`${to('/app/sales-orders', { status: 'confirmed' })}&status=picked`}>
                        View sales orders
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
              <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                SKU count is distinct across warehouses; open receipts count orders, rather than their
                lines.
              </p>
            </>
          )}

          <SectionCard
            title="Recent physical movements — latest 10"
            actions={
              <Button asChild variant="outline" size="compact">
                <Link to={to('/app/movements')}>All matching movement history</Link>
              </Button>
            }
          >
            {r.recentMovements.length === 0 ? (
              <p className="text-[var(--sr-color-foreground-muted)]">
                No recorded physical movements in this warehouse scope.
              </p>
            ) : (
              <ul className="divide-y divide-[var(--sr-color-border-subtle)]">
                {r.recentMovements.map((m, index) => (
                  <li
                    key={m.id}
                    className="py-3 first:pt-0 last:pb-0 sr-stagger"
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    <Link
                      className="no-underline hover:underline font-medium"
                      to={`/app/movements/${m.id}`}
                    >
                      {m.product.sku}: {m.quantityDelta > 0 ? '+' : ''}
                      {m.quantityDelta} {m.product.unit}
                    </Link>
                    <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                      {m.warehouse.code}/{m.bin.code} · {m.type} · {m.postedAt}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </SectionCard>
        </>
      )}
    </div>
  );
}
