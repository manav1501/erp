import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, PackageOpen, RefreshCw, Truck } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { dashboardParams } from '../../../features/reports/readPolicy';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, SectionCard } from '../../../components/ui/card';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { Select } from '../../../components/ui/select';
import { Label } from '../../../components/ui/label';
import { BreakdownDonutChart, TrendAreaChart } from '../../../components/charts';

const RANGE_OPTIONS = [
  { value: '7', label: 'Last 7 days' },
  { value: '14', label: 'Last 14 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
] as const;

export function DashboardPage() {
  const access = useAccess(),
    api = useCatalogApi(),
    [search, setSearch] = useSearchParams(),
    params = dashboardParams(search);
  const [range, setRange] = useState<'7' | '14' | '30' | '90'>('14');
  const query = useQuery({
      queryKey: ['dashboard', access.epoch, 'private', access.me?.workspace.id, params?.toString()],
      enabled: access.phase === 'private' && params !== null,
      queryFn: ({ signal }) => api.getDashboard(params!, signal),
    }),
    r = query.data?.data;
  const trendParams = useMemo(() => {
    if (!params) return null;
    const next = new URLSearchParams(params);
    next.set('range', range);
    return next;
  }, [params, range]);
  const trends = useQuery({
    queryKey: [
      'dashboard-trends',
      access.epoch,
      'private',
      access.me?.workspace.id,
      trendParams?.toString(),
    ],
    enabled: access.phase === 'private' && trendParams !== null,
    queryFn: ({ signal }) => api.getDashboardTrends(trendParams!, signal),
  });
  const warehouseId = params?.get('warehouseId');
  const to = (path: string, extras: Record<string, string> = {}) =>
    `${path}?${new URLSearchParams({ ...Object.fromEntries(params ?? []), ...extras })}`;

  const movementDonut = useMemo(() => {
    const counts = new Map<string, number>();
    for (const movement of r?.recentMovements ?? []) {
      counts.set(movement.type, (counts.get(movement.type) ?? 0) + 1);
    }
    return [...counts.entries()].map(([name, value]) => ({ name, value }));
  }, [r?.recentMovements]);

  const trendData = trends.data?.data.operationSeries ?? [];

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
            size="compact"
            disabled={!params}
            onClick={() => {
              void query.refetch();
              void trends.refetch();
            }}
          >
            <RefreshCw className="size-4" aria-hidden />
            Refresh
          </Button>
        }
      />

      <SectionCard title="Warehouse scope" description="Narrow metrics to one active warehouse or all active warehouses.">
        <div className="flex flex-wrap items-end gap-3">
          <Button type="button" variant="secondary" size="compact" onClick={() => setSearch({ warehouseScope: 'active' })}>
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
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                <Card className="sr-lift">
                  <CardHeader>
                    <div className="mb-1 inline-flex size-8 items-center justify-center rounded-[var(--sr-radius-md)] bg-[var(--sr-color-warning-surface)] text-[var(--sr-color-warning-foreground)]">
                      <AlertTriangle className="size-4" aria-hidden />
                    </div>
                    <CardDescription>Low-stock SKUs</CardDescription>
                    <p className="text-[length:var(--sr-type-metric-size)] font-semibold tabular-nums">
                      {r.lowStockSkuCount}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="link" size="compact">
                      <Link to={to('/app/reports/low-stock')}>View low-stock report</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="sr-lift">
                  <CardHeader>
                    <div className="mb-1 inline-flex size-8 items-center justify-center rounded-[var(--sr-radius-md)] bg-[var(--sr-color-info-surface)] text-[var(--sr-color-info-foreground)]">
                      <PackageOpen className="size-4" aria-hidden />
                    </div>
                    <CardDescription>Open receipt orders</CardDescription>
                    <p className="text-[length:var(--sr-type-metric-size)] font-semibold tabular-nums">
                      {r.openReceiptOrderCount}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="link" size="compact">
                      <Link to={to('/app/receipts', { view: 'receivable' })}>View receivable queue</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="sr-lift">
                  <CardHeader>
                    <div className="mb-1 inline-flex size-8 items-center justify-center rounded-[var(--sr-radius-md)] bg-[var(--sr-color-selection)] text-[var(--sr-color-primary)]">
                      <Truck className="size-4" aria-hidden />
                    </div>
                    <CardDescription>Orders awaiting dispatch</CardDescription>
                    <p className="text-[length:var(--sr-type-metric-size)] font-semibold tabular-nums">
                      {r.awaitingDispatchOrderCount}
                    </p>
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

              <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                <SectionCard
                  title="Operational activity"
                  description="Accepted posting actions in the selected range. Operation counts are workspace-wide (not warehouse-filtered)."
                  actions={
                    <div className="grid gap-1">
                      <Label htmlFor="dashboard-range" className="sr-only">
                        Trend range
                      </Label>
                      <Select
                        id="dashboard-range"
                        className="w-auto min-w-36"
                        value={range}
                        onChange={(event) =>
                          setRange(event.target.value as '7' | '14' | '30' | '90')
                        }
                      >
                        {RANGE_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </Select>
                    </div>
                  }
                >
                  {trends.isPending && (
                    <InlineNotice tone="info">Loading activity trend…</InlineNotice>
                  )}
                  {trends.isError && (
                    <InlineNotice tone="danger">
                      Activity trend unavailable.{' '}
                      <Button type="button" variant="outline" size="compact" onClick={() => void trends.refetch()}>
                        Retry
                      </Button>
                    </InlineNotice>
                  )}
                  {trends.data && (
                    <TrendAreaChart
                      data={trendData}
                      xKey="date"
                      ariaLabel={`Operational activity over ${range} days`}
                      summary={`Workspace posting activity for the last ${range} days.`}
                      series={[
                        { key: 'purchaseReceive', label: 'Receives' },
                        { key: 'salesShip', label: 'Shipments' },
                        { key: 'transferDispatch', label: 'Transfer dispatch' },
                        { key: 'transferReceive', label: 'Transfer receive' },
                        { key: 'countPost', label: 'Count posts' },
                      ]}
                    />
                  )}
                </SectionCard>
                <SectionCard
                  title="Recent movement mix"
                  description="Breakdown of the latest 10 physical movements in this warehouse scope (not the full trend range)."
                >
                  <BreakdownDonutChart
                    data={movementDonut}
                    ariaLabel="Latest ten movements by type"
                    summary="Composition of the most recent ten physical movements returned with the dashboard."
                  />
                </SectionCard>
              </div>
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
                {r.recentMovements.map((m) => (
                  <li key={m.id} className="py-2.5 first:pt-0 last:pb-0">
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
