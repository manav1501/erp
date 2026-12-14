import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { Link, NavLink, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
import { z } from 'zod';
import * as C from '@stockroom/contracts';
import { ServerTable } from '../../components/tables/ServerTable';
import { IdentitySelect } from '../../components/forms/IdentitySelect';
import { useReadList } from '../../lib/query/useReadList';
import type { ReadRoutePolicy } from '../../lib/query/readUrl';
import { formatMoney, formatQuantity, formatDateOnly } from '../../lib/formatters';
import { DemoProvider } from './DemoProvider';
import { useDemo } from './demoContext';
import {
  asRecord,
  demoEnvelope,
  demoResources,
  queryObject,
  type ReadRecord,
  type DemoResource,
} from './demoResources';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select } from '../../components/ui/select';

const label = (key: string) =>
  ({
    productId: 'Current product',
    warehouseId: 'Current warehouse',
    binId: 'Current bin',
    supplierId: 'Supplier',
    customerId: 'Customer',
    purchaseOrderId: 'Purchase order',
    salesOrderId: 'Sales order',
    sourceWarehouseId: 'Source warehouse',
    destinationWarehouseId: 'Destination warehouse',
    onHand: 'On hand',
    openReceivable: 'Outstanding quantity',
    contactDetailsOmitted: 'Contact details omitted',
    detailsOmitted: 'Address details omitted',
    currency: 'Workspace currency',
    csvAvailable: 'CSV available',
    groups: 'Totals for displayed groups across all matching results',
    warehouseContext: 'Separate incoming and transit context',
    recentMovements: 'Recent movements (latest 10 at most)',
    initialSnapshot: 'Originally captured stock',
    snapshot: 'Reviewed stock snapshot',
    shippingAddress: 'Recorded shipping address',
    product: 'Recorded product',
    supplier: 'Recorded supplier',
    customer: 'Recorded customer',
  })[key] ?? key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());
function destination(key: string, value: string, context: ReadRecord): string | null {
  const routes: Record<string, string> = {
    productId: 'products',
    warehouseId: 'warehouses',
    purchaseOrderId: 'purchase-orders',
    salesOrderId: 'sales-orders',
    receiptId: 'receipts',
    shipmentId: 'shipments',
    transferId: 'transfers',
    stockCountId: 'counts',
  };
  if (routes[key]) return `/demo/${routes[key]}/${value}`;
  if (key === 'partyId')
    return `/demo/${context.family === 'supplier' ? 'suppliers' : 'customers'}/${value}`;
  if (key === 'binId' && typeof context.warehouseId === 'string')
    return `/demo/warehouses/${context.warehouseId}/bins/${value}`;
  if (key === 'id' && typeof context.type === 'string') {
    const source: Record<string, string> = {
      purchaseOrder: 'purchase-orders',
      receipt: 'receipts',
      salesOrder: 'sales-orders',
      shipment: 'shipments',
      transfer: 'transfers',
      stockCount: 'counts',
    };
    return source[context.type] ? `/demo/${source[context.type]}/${value}` : null;
  }
  return null;
}
function Facts({
  value,
  field = '',
  context = {},
}: {
  value: unknown;
  field?: string;
  context?: ReadRecord;
}): ReactNode {
  const demo = useDemo();
  if (value === null || value === undefined) return <span>Not recorded</span>;
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'number') {
    if (field.toLowerCase().endsWith('minor'))
      return formatMoney(
        value,
        context.currency === 'USD'
          ? { code: 'USD', minorUnit: 2 }
          : C.CurrencySchema.safeParse(context.currency).success
            ? C.CurrencySchema.parse(context.currency)
            : demo.context.workspace.currency,
      );
    const signed = /delta|variance/i.test(field) || value < 0;
    return formatQuantity(value, signed);
  }
  if (typeof value === 'string') {
    if (/^\d{4}-\d{2}-\d{2}T/.test(value) && Number.isFinite(Date.parse(value)))
      return (
        <time dateTime={value}>
          {new Intl.DateTimeFormat('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short',
            timeZone: demo.context.workspace.timezone,
          }).format(new Date(value))}{' '}
          ({demo.context.workspace.timezone})
        </time>
      );
    if (/^\d{4}-\d{2}-\d{2}$/.test(value))
      return <time dateTime={value}>{formatDateOnly(value)}</time>;
    const url = destination(field, value, context);
    if (url)
      return (
        <Link to={url}>
          {String(
            context.reference ??
              context.sku ??
              context.code ??
              context.businessName ??
              context.name ??
              label(field),
          )}
        </Link>
      );
    if (/Id$/.test(field) || field === 'id' || field === 'displayKey') return null;
    return <span>{value}</span>;
  }
  if (Array.isArray(value))
    return value.length ? (
      <ol className="space-y-3">
        {value.map((item, i) => (
          <li key={i}>
            <Facts value={item} field={field} context={context} />
          </li>
        ))}
      </ol>
    ) : (
      <span>None</span>
    );
  const record = asRecord(value),
    merged = {
      ...context,
      ...record,
      ...(field.startsWith('supplier')
        ? { family: 'supplier' }
        : field === 'customer'
          ? { family: 'customer' }
          : {}),
    };
  const sourceLink = typeof record.id === 'string' ? destination('id', record.id, record) : null;
  return (
    <>
      <span>
        {sourceLink ? (
          <Link to={sourceLink}>View recorded source</Link>
        ) : record.quantityDelta !== undefined && typeof record.id === 'string' ? (
          <Link to={`/demo/movements/${record.id}`}>Movement detail</Link>
        ) : null}
      </span>
      <dl className="grid gap-2 sm:grid-cols-2">
        {Object.entries(record)
          .filter(
            ([k]) =>
              ![
                'id',
                'lineId',
                'allocationId',
                'placementId',
                'salesOrderLineId',
                'purchaseOrderLineId',
                'sourceLineId',
                'contributionId',
                'displayKey',
                'currency',
              ].includes(k),
          )
          .map(([k, v]) => (
            <div key={k}>
              <dt className="font-semibold">{label(k)}</dt>
              <dd>
                <Facts value={v} field={k} context={merged} />
              </dd>
            </div>
          ))}
      </dl>
    </>
  );
}
function ReadStatus({
  pending,
  error,
  refreshing,
  retry,
}: {
  pending: boolean;
  error: boolean;
  refreshing?: boolean;
  retry: () => void;
}) {
  return pending ? (
    <InlineNotice tone="info">Loading sample records…</InlineNotice>
  ) : error ? (
    <InlineNotice tone="danger">
      This sample view is unavailable.{' '}
      <Button variant="outline" size="compact" type="button" onClick={retry}>
        Retry
      </Button>
    </InlineNotice>
  ) : refreshing ? (
    <InlineNotice tone="info">Refreshing sample records…</InlineNotice>
  ) : null;
}
function DemoLayout() {
  const demo = useDemo();
  const location = useLocation();
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    main.current?.focus();
  }, [location.pathname]);
  return (
    <div className="app-shell">
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to sample content
      </a>
      <header className="shadow-[var(--sr-shadow-sm)] rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] p-[var(--sr-space-4)] sr-enter">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="sr-brand-mark" aria-hidden>
              S
            </span>
            <div>
              <Link to="/" className="no-underline text-[var(--sr-color-foreground)] font-semibold">
                Stockroom
              </Link>
              <h1 className="text-[length:var(--sr-type-section-size)]">
                {demo.context.workspace.name}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="info">Read-only</Badge>
            <Link to="/login" className="text-[length:var(--sr-type-small-size)]">
              Sign in to your workspace
            </Link>
          </div>
        </div>
        <p
          role="note"
          className="mt-3 rounded-[var(--sr-radius-md)] border border-[var(--sr-color-info-border)] bg-[var(--sr-color-info-surface)] px-3 py-2 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-info-foreground)]"
        >
          Demo · read-only · synthetic Pro sample. Contact and address details are omitted. No
          changes or exports are available.
        </p>
        <p className="mt-2 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          {demo.context.workspace.currency.code} · {demo.context.workspace.timezone}
        </p>
      </header>
      <nav
        className="flex flex-wrap gap-3 shadow-[var(--sr-shadow-sm)] rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] p-[var(--sr-space-4)]"
        aria-label="Sample workspace"
      >
        {[
          ['', 'Dashboard'],
          ['products', 'Products'],
          ['suppliers', 'Suppliers'],
          ['customers', 'Customers'],
          ['warehouses', 'Warehouses'],
          ['inventory', 'Inventory'],
          ['movements', 'Movements'],
          ['purchase-orders', 'Purchasing'],
          ['receipts', 'Receiving'],
          ['sales-orders', 'Sales'],
          ['shipments', 'Fulfillment'],
          ['transfers', 'Transfers'],
          ['counts', 'Counts'],
          ['reports', 'Reports'],
          ['settings', 'Workspace'],
          ['settings/billing', 'Plans'],
        ].map(([path, title]) => (
          <NavLink
            key={path}
            to={`/demo${path ? '/' + path : ''}`}
            end
            className={({ isActive }) =>
              `inline-flex items-center rounded-full border px-3 py-1 text-[length:var(--sr-type-small-size)] !no-underline ${
                isActive
                  ? 'border-[var(--sr-color-primary)] bg-[var(--sr-color-selection)] text-[var(--sr-color-selection-foreground)]'
                  : 'border-[var(--sr-color-border-subtle)]'
              }`
            }
          >
            {title}
          </NavLink>
        ))}
      </nav>
      <main
        ref={main}
        id="main-content"
        className="rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] shadow-[var(--sr-shadow-sm)] p-[var(--sr-space-4)] sr-enter"
        tabIndex={-1}
      >
        <Outlet />
      </main>
    </div>
  );
}
function PublicSelector({
  field,
  value,
  warehouseId,
  choose,
}: {
  field: string;
  value?: string;
  warehouseId?: string;
  choose: (id: string | null) => void;
}) {
  const demo = useDemo(),
    [search, setSearch] = useState('');
  const resource =
    field === 'productId'
      ? 'products'
      : field === 'supplierId'
        ? 'suppliers'
        : field === 'customerId'
          ? 'customers'
          : field === 'purchaseOrderId'
            ? 'purchase-orders'
            : field === 'salesOrderId'
              ? 'sales-orders'
              : field === 'binId'
                ? 'bins'
                : 'warehouses';
  const config = demoResources[resource]!,
    enabled = resource !== 'bins' || !!warehouseId,
    path = resource === 'bins' ? `warehouses/${warehouseId}/bins` : config.api;
  const result = useInfiniteQuery({
    queryKey: ['demo', demo.scope, 'selector', path, search],
    enabled,
    initialPageParam: 1,
    queryFn: async ({ pageParam, signal }) =>
      demo.read(
        `/${path}?${new URLSearchParams({ ...(['purchase-orders', 'sales-orders'].includes(resource) ? {} : { state: 'all' }), page: String(pageParam), ...(search ? { q: search } : {}) })}`,
        demoEnvelope(z.array(config.row).max(100), config.applied, config.summary ?? z.null()),
        signal,
      ),
    getNextPageParam: (last) => (last.meta.page?.hasNext ? last.meta.page.number + 1 : undefined),
  });
  const options =
    result.data?.pages.flatMap((p) =>
      (p.data as unknown[]).map((v) => {
        const r = asRecord(v);
        return {
          id: String(r.id),
          label: `${String(r.reference ?? r.sku ?? r.code ?? r.businessName ?? r.name)}${r.name ? ' · ' + String(r.name) : ''}${r.status === 'archived' ? ' (archived)' : ''}`,
        };
      }),
    ) ?? [];
  return (
    <IdentitySelect
      label={label(field)}
      selection={
        value
          ? (options.find((r) => r.id === value) ?? { id: value, label: 'Selected sample record' })
          : null
      }
      search={search}
      options={options}
      state={
        !enabled
          ? 'gated'
          : result.isPaused
            ? 'paused'
            : result.isPending
              ? 'loading'
              : result.isError
                ? 'failed'
                : 'ready'
      }
      onSearch={setSearch}
      onPick={(r) => choose(r.id)}
      clear={() => choose(null)}
      {...(result.hasNextPage && !result.isFetchingNextPage
        ? { loadMore: () => void result.fetchNextPage() }
        : {})}
    />
  );
}
function policy(config: DemoResource): ReadRoutePolicy {
  return {
    defaultSort:
      (config.fixedOrder
        ? config.fixedOrder === 'desc'
          ? '-'
          : ''
        : ['posted-at', 'created-at'].includes(config.sorts[0]!)
          ? '-'
          : '') + config.sorts[0]!,
    sorts: config.sorts.flatMap((s) =>
      config.fixedOrder ? [config.fixedOrder === 'desc' ? `-${s}` : s] : [s, `-${s}`],
    ),
    multiFilters: ['status', 'movementType'],
    filters: Object.fromEntries(
      config.filters.map((f) => [
        f,
        (v: string) =>
          f.endsWith('Id')
            ? C.IdSchema.safeParse(v).success
            : f === 'from' || f === 'to'
              ? C.DaySchema.safeParse(v).success
              : f === 'state'
                ? ['active', 'archived', 'all'].includes(v)
                : f === 'status'
                  ? !!config.statuses?.includes(v)
                  : f === 'movementType'
                    ? C.MOVEMENT_TYPES.some((t) => t === v)
                    : f === 'lowStock'
                      ? ['true', 'false'].includes(v)
                      : f === 'view'
                        ? ['history', 'receivable', 'to-pick', 'ready-to-ship'].includes(v)
                        : false,
      ]),
    ),
  };
}
function rowTarget(resource: string, row: ReadRecord, parent?: string): string | null {
  if (resource === 'receipts')
    return typeof row.id === 'string' ? `/demo/purchase-orders/${row.id}` : null;
  if (resource === 'shipments')
    return typeof row.id === 'string' ? `/demo/sales-orders/${row.id}` : null;
  const route =
    resource === 'receipt-history'
      ? 'receipts'
      : resource === 'shipment-history'
        ? 'shipments'
        : resource;
  if (resource === 'bins') return `/demo/warehouses/${parent}/bins/${String(row.id)}`;
  if (resource.startsWith('reports/') || resource === 'inventory') return null;
  return typeof row.id === 'string' ? `/demo/${route}/${row.id}` : null;
}
function DemoList({ resource: baseResource }: { resource: string }) {
  const location = useLocation(),
    view = new URLSearchParams(location.search).get('view');
  const resource =
    baseResource === 'receipts' && view === 'history'
      ? 'receipt-history'
      : baseResource === 'shipments' && view === 'history'
        ? 'shipment-history'
        : baseResource;
  const demo = useDemo(),
    params = useParams(),
    config = demoResources[resource]!,
    list = useReadList(policy(config));
  const apiPath = resource === 'bins' ? `warehouses/${params.warehouseId}/bins` : config.api;
  const query = list.applied
    ? new URLSearchParams({
        page: String(list.applied.page),
        pageSize: String(list.applied.pageSize),
        sort: list.applied.sort.replace(/^-/, ''),
        order: list.applied.sort.startsWith('-') ? 'desc' : 'asc',
        ...(list.applied.search ? { q: list.applied.search } : {}),
      })
    : null;
  if (query && list.applied) {
    for (const [k, v] of Object.entries(list.applied.filters)) {
      if (['status', 'movementType'].includes(k)) v.split(',').forEach((x) => query.append(k, x));
      else query.set(k, v);
    }
    if (resource === 'receipt-history' || resource === 'shipment-history')
      query.set('view', 'history');
    if (resource === 'shipments')
      query.set('view', view === 'ready-to-ship' ? 'ready-to-ship' : 'to-pick');
  }
  const valid = query && config.query.safeParse(queryObject(query)).success;
  const result = useQuery({
    queryKey: ['demo', demo.scope, apiPath, resource, query?.toString()],
    enabled: !!valid,
    queryFn: ({ signal }) =>
      demo.read(
        `/${apiPath}?${query!}`,
        demoEnvelope(z.array(config.row).max(100), config.applied, config.summary ?? z.null()),
        signal,
      ),
  });
  const rows = (result.data?.data as unknown[] | undefined)?.map(asRecord) ?? [];
  const fields = rows[0]
    ? Object.keys(rows[0]).filter(
        (k) => !['id', 'createdAt', 'updatedAt', 'archived', 'displayKey', 'currency'].includes(k),
      )
    : [];
  const columns: ColumnDef<ReadRecord>[] = [
    ...(resource === 'inventory' || resource.startsWith('reports/')
      ? []
      : [
          {
            id: 'record',
            header: 'Record',
            enableSorting: false,
            cell: ({ row }: { row: { original: ReadRecord } }) => {
              const r = row.original,
                to = rowTarget(resource, r, params.warehouseId);
              return to ? (
                <Link to={to}>
                  {String(
                    r.reference ?? r.sku ?? r.businessName ?? r.code ?? r.name ?? 'View record',
                  )}
                </Link>
              ) : null;
            },
          },
        ]),
    ...fields.map((key) => ({
      id: key,
      header: label(key),
      enableSorting: false,
      cell: ({ row }: { row: { original: ReadRecord } }) => (
        <Facts value={row.original[key]} field={key} context={row.original} />
      ),
    })),
  ];
  const setFilter = (key: string, value: string | null) => {
    if (!list.applied) return;
    const filters = { ...list.applied.filters };
    if (value) filters[key] = value;
    else delete filters[key];
    if (key === 'warehouseId') delete filters.binId;
    list.apply({ filters });
  };
  return (
    <section>
      <h2>{config.title}</h2>
      {resource === 'receipts' || resource === 'receipt-history' ? (
        <p>
          <Link to="/demo/receipts">Receiving queue</Link> ·{' '}
          <Link to="/demo/receipts?view=history">Posted receipt history</Link>
        </p>
      ) : null}
      {resource === 'shipments' || resource === 'shipment-history' ? (
        <p>
          <Link to="/demo/shipments">To pick</Link> ·{' '}
          <Link to="/demo/shipments?view=ready-to-ship">To ship</Link> ·{' '}
          <Link to="/demo/shipments?view=history">Shipment history</Link>
        </p>
      ) : null}
      {!valid ? (
        <InlineNotice tone="danger">
          These filters are invalid.{' '}
          <Button variant="outline" size="compact" type="button" onClick={list.clear}>
            Clear filters
          </Button>
        </InlineNotice>
      ) : null}
      <div className="grid max-w-md gap-1">
        <Label htmlFor={`demo-search-${resource}`}>Search published sample records</Label>
        <Input id={`demo-search-${resource}`} type="search" {...list.searchInput} />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {config.filters
          .filter((f) => f !== 'view')
          .map((f) =>
            f.endsWith('Id') ? (
              <PublicSelector
                key={f}
                field={f}
                {...(list.applied?.filters[f] ? { value: list.applied.filters[f] } : {})}
                {...(list.applied?.filters.warehouseId
                  ? { warehouseId: list.applied.filters.warehouseId }
                  : {})}
                choose={(id) => setFilter(f, id)}
              />
            ) : f === 'from' || f === 'to' ? (
              <div key={f} className="grid gap-1">
                <Label htmlFor={`demo-filter-${resource}-${f}`}>{label(f)} (workspace dates)</Label>
                <Input
                  id={`demo-filter-${resource}-${f}`}
                  type="date"
                  value={list.applied?.filters[f] ?? ''}
                  onChange={(e) => setFilter(f, e.target.value || null)}
                />
              </div>
            ) : (
              <div key={f} className="grid gap-1">
                <Label htmlFor={`demo-filter-${resource}-${f}`}>{label(f)}</Label>
                <Select
                  id={`demo-filter-${resource}-${f}`}
                  value={list.applied?.filters[f] ?? ''}
                  onChange={(e) => setFilter(f, e.target.value || null)}
                >
                  <option value="">Default</option>
                  {(f === 'state'
                    ? ['active', 'archived', 'all']
                    : f === 'status'
                      ? (config.statuses ?? [])
                      : f === 'movementType'
                        ? C.MOVEMENT_TYPES
                        : f === 'view'
                          ? baseResource === 'receipts'
                            ? ['receivable', 'history']
                            : ['to-pick', 'ready-to-ship', 'history']
                          : ['true', 'false']
                  ).map((v) => (
                    <option key={v} value={v}>
                      {label(v)}
                    </option>
                  ))}
                </Select>
              </div>
            ),
          )}
      </div>
      <div className="grid max-w-md gap-1">
        <Label htmlFor={`demo-sort-${resource}`}>Sort</Label>
        <Select
          id={`demo-sort-${resource}`}
          value={list.applied?.sort ?? ''}
          onChange={(e) => list.apply({ sort: e.target.value })}
        >
          {policy(config).sorts.map((s) => (
            <option key={s} value={s}>
              {label(s.replace(/^-/, ''))} · {s.startsWith('-') ? 'descending' : 'ascending'}
            </option>
          ))}
        </Select>
      </div>{' '}
      <Button variant="outline" type="button" onClick={list.clear}>
        Clear filters
      </Button>
      {result.data?.meta.observation ? (
        <p>
          Observed {result.data.meta.observation.observedAt} ·{' '}
          {result.data.meta.observation.timezone}
        </p>
      ) : null}
      <ServerTable
        caption={config.title}
        rows={rows}
        columns={columns}
        rowId={(r) =>
          String(
            r.id ??
              r.displayKey ??
              `${String(asRecord(r.product ?? {}).productId)}:${String(asRecord(r.warehouse ?? {}).warehouseId)}`,
          )
        }
        state={
          !valid
            ? 'gated'
            : result.isPaused
              ? 'paused'
              : result.isPending
                ? 'loading'
                : result.isError
                  ? result.data
                    ? 'stale'
                    : 'failed'
                  : result.isFetching
                    ? 'refreshing'
                    : 'ready'
        }
        page={list.applied?.page ?? 1}
        pageSize={list.applied?.pageSize ?? 25}
        totalRows={result.data?.meta.page?.totalRows ?? 0}
        sorting={[]}
        onPage={(page, pageSize) => list.apply({ page, pageSize: pageSize as 25 | 50 | 100 })}
        onSort={() => {}}
        retry={() => void result.refetch()}
      />
      {result.data?.meta.summary ? (
        <section>
          <h3>Matching totals and stock context</h3>
          <Facts value={result.data.meta.summary} />
        </section>
      ) : null}
    </section>
  );
}
function DemoRecord({
  resource,
  api,
  schema,
}: {
  resource?: string;
  api?: string;
  schema?: z.ZodType;
}) {
  const demo = useDemo(),
    params = useParams(),
    config = resource ? demoResources[resource] : undefined;
  const path =
    api ??
    (resource === 'bins'
      ? `warehouses/${params.warehouseId}/bins/${params.id}`
      : `${config!.api}/${params.id}`);
  const result = useQuery({
    queryKey: ['demo', demo.scope, path],
    queryFn: ({ signal }) => demo.read(`/${path}`, demoEnvelope(schema ?? config!.detail!), signal),
  });
  return (
    <section>
      <h2>{config?.title ?? label(path)}</h2>
      {path === 'billing' ? (
        <InlineNotice tone="info">
          Simulated private plans. USD prices are illustrative; no payment is collected. Public
          visitors cannot change plans or export CSV.
        </InlineNotice>
      ) : null}
      <ReadStatus
        pending={result.isPending}
        error={result.isError && !result.data}
        refreshing={result.isFetching && !result.isPending}
        retry={() => void result.refetch()}
      />
      {result.isError && result.data ? (
        <InlineNotice tone="warning" role="status">
          Showing earlier results; refresh failed.{' '}
          <Button
            type="button"
            variant="outline"
            size="compact"
            onClick={() => void result.refetch()}
          >
            Retry
          </Button>
        </InlineNotice>
      ) : null}
      {result.data ? (
        <>
          <p>
            {resource &&
            ['products', 'suppliers', 'customers', 'warehouses', 'bins'].includes(resource)
              ? 'Current sample master metadata.'
              : 'Recorded document and snapshots. Current master links open today’s sample metadata.'}
          </p>
          <Facts value={result.data.data} />
          {resource === 'warehouses' ? (
            <p>
              <Link to={`/demo/warehouses/${params.id}/bins`}>Browse bins</Link> ·{' '}
              <Link to={`/demo/inventory?warehouseId=${params.id}`}>Warehouse inventory</Link>
            </p>
          ) : null}
          {resource === 'products' ? (
            <p>
              <Link to={`/demo/inventory?productId=${params.id}`}>Current stock</Link> ·{' '}
              <Link to={`/demo/movements?productId=${params.id}`}>Recorded movements</Link>
            </p>
          ) : null}
          {resource === 'purchase-orders' ? (
            <p>
              <Link to={`/demo/receipts?view=history&purchaseOrderId=${params.id}`}>
                Recorded receipts
              </Link>
            </p>
          ) : null}
          {resource === 'bins' ? (
            <p>
              <Link to={`/demo/inventory?warehouseId=${params.warehouseId}&binId=${params.id}`}>
                Current bin stock
              </Link>{' '}
              ·{' '}
              <Link to={`/demo/movements?warehouseId=${params.warehouseId}&binId=${params.id}`}>
                Recorded bin movements
              </Link>
            </p>
          ) : null}
          {resource === 'sales-orders' ? (
            <p>
              <Link to={`/demo/sales-orders/${params.id}/pick-list`}>Recorded pick list</Link> ·{' '}
              <Link to={`/demo/sales-orders/${params.id}/events`}>Order timeline</Link> ·{' '}
              <Link to={`/demo/shipments?view=history&salesOrderId=${params.id}`}>
                Recorded shipments
              </Link>
            </p>
          ) : null}
        </>
      ) : null}
    </section>
  );
}
function Timeline() {
  const demo = useDemo(),
    { id } = useParams(),
    list = useReadList({
      defaultSort: 'created-at',
      sorts: ['created-at', '-created-at'],
      filters: {},
    });
  const p = list.applied,
    q = new URLSearchParams({
      page: String(p?.page ?? 1),
      pageSize: String(p?.pageSize ?? 25),
      order: p?.sort.startsWith('-') ? 'desc' : 'asc',
    });
  const result = useQuery({
    queryKey: ['demo', demo.scope, 'events', id, q.toString()],
    enabled: !!p,
    queryFn: ({ signal }) =>
      demo.read(
        `/sales-orders/${id}/events?${q}`,
        demoEnvelope(z.array(C.DemoSchemas.event).max(100), C.SalesEventAppliedQuerySchema),
        signal,
      ),
  });
  const rows = (result.data?.data as unknown[] | undefined)?.map(asRecord) ?? [];
  return (
    <ServerTable
      caption="Recorded sales timeline"
      rows={rows}
      columns={[
        {
          id: 'event',
          header: 'Event',
          enableSorting: false,
          cell: ({ row }) => <Facts value={row.original} />,
        },
      ]}
      rowId={(r) => String(r.id)}
      state={result.isPending ? 'loading' : result.isError ? 'failed' : 'ready'}
      page={p?.page ?? 1}
      pageSize={p?.pageSize ?? 25}
      totalRows={result.data?.meta.page?.totalRows ?? 0}
      sorting={[]}
      onPage={(page, pageSize) => list.apply({ page, pageSize: pageSize as 25 | 50 | 100 })}
      onSort={() => {}}
      retry={() => void result.refetch()}
    />
  );
}
function PickList() {
  const { id } = useParams();
  return <DemoRecord api={`sales-orders/${id}/pick-list`} schema={C.DemoSchemas.pickList} />;
}
function Dashboard() {
  const demo = useDemo(),
    [warehouse, setWarehouse] = useState<string | null>(null);
  const result = useQuery({
    queryKey: ['demo', demo.scope, 'dashboard', warehouse],
    queryFn: ({ signal }) =>
      demo.read(
        `/dashboard${warehouse ? '?warehouseId=' + warehouse : ''}`,
        demoEnvelope(C.DemoSchemas.dashboard),
        signal,
      ),
  });
  const data = result.data ? asRecord(result.data.data) : null;
  return (
    <section>
      <h2>Sample dashboard</h2>
      <PublicSelector
        field="warehouseId"
        {...(warehouse ? { value: warehouse } : {})}
        choose={setWarehouse}
      />
      <ReadStatus
        pending={result.isPending}
        error={result.isError}
        retry={() => void result.refetch()}
      />
      {data ? (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ['lowStockSkuCount', 'Low-stock products', 'reports/low-stock'],
              ['openReceiptOrderCount', 'Orders awaiting receipt', 'receipts'],
              ['awaitingDispatchOrderCount', 'Sales awaiting dispatch', 'sales-orders'],
            ].map(([key, title, path]) => (
              <Card key={key}>
                <CardHeader>
                  <p className="text-[length:var(--sr-type-metric-size)] font-semibold tabular-nums">
                    {String(data[key!])}
                  </p>
                  <CardDescription>{title}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="link" size="compact">
                    <Link
                      to={`/demo/${path}?${new URLSearchParams([
                        ...(warehouse ? [['warehouseId', warehouse]] : []),
                        ...(key === 'awaitingDispatchOrderCount'
                          ? [
                              ['status', 'confirmed'],
                              ['status', 'picked'],
                            ]
                          : []),
                      ])}`}
                    >
                      View {title}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card>
            <CardHeader>
              <h3>Recent movements (latest 10 at most)</h3>
            </CardHeader>
            <CardContent>
              <Facts value={data.recentMovements} />
            </CardContent>
          </Card>
        </>
      ) : null}
    </section>
  );
}
function Reports() {
  return (
    <section className="stack">
      <h2>Sample reports</h2>
      <InlineNotice tone="info">
        Read-only JSON views. CSV is unavailable in the public sample.
      </InlineNotice>
      <div className="grid gap-3 sm:grid-cols-2">
        {C.REPORT_KINDS.map((k) => (
          <Card key={k}>
            <CardContent>
              <Link to={`/demo/reports/${k}`}>{demoResources[`reports/${k}`]!.title}</Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
export function DemoApp() {
  const location = useLocation();
  const resourceKey = location.pathname + location.search;
  return (
    <DemoProvider>
      <Routes>
        <Route element={<DemoLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="reports" element={<Reports />} />
          {Object.entries(demoResources)
            .filter(([r]) => r !== 'bins')
            .map(([r]) => (
              <Route key={r} path={r} element={<DemoList key={resourceKey} resource={r} />} />
            ))}
          {Object.entries(demoResources)
            .filter(
              ([r, c]) =>
                c.detail &&
                !r.startsWith('reports/') &&
                !['receipt-history', 'shipment-history', 'inventory', 'bins'].includes(r),
            )
            .map(([r]) => (
              <Route key={r} path={`${r}/:id`} element={<DemoRecord resource={r} />} />
            ))}
          <Route path="warehouses/:warehouseId/bins" element={<DemoList resource="bins" />} />
          <Route path="warehouses/:warehouseId/bins/:id" element={<DemoRecord resource="bins" />} />
          <Route path="sales-orders/:id/pick-list" element={<PickList />} />
          <Route path="sales-orders/:id/events" element={<Timeline />} />
          <Route
            path="settings"
            element={<DemoRecord api="workspace" schema={C.DemoWorkspaceSchema} />}
          />
          <Route
            path="settings/billing"
            element={<DemoRecord api="billing" schema={C.DemoBillingSchema} />}
          />
          <Route
            path="*"
            element={
              <section className="stack">
                <h2>Sample page not found</h2>
                <Button asChild variant="outline">
                  <Link to="/demo">Sample dashboard</Link>
                </Button>
              </section>
            }
          />
        </Route>
      </Routes>
    </DemoProvider>
  );
}
