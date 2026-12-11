import {
  LowQuerySchema,
  OutstandingQuerySchema,
  DashboardQuerySchema,
  IdSchema,
  DaySchema,
  LOW_SORTS,
  OUTSTANDING_SORTS,
  type ReportKind,
} from '@stockroom/contracts';
import { readUrl, type ReadRoutePolicy, type ReadUrl } from '../../lib/query/readUrl';
import { inventoryPolicy, movementPolicy, stockApiParams } from '../inventory/readPolicy';
const id = (v: string) => IdSchema.safeParse(v).success;
export const lowPolicy: ReadRoutePolicy = {
  defaultSort: 'sku',
  sorts: LOW_SORTS.flatMap((s) => [s, `-${s}`]),
  filters: { productId: id, warehouseId: id, warehouseScope: (v) => v === 'active' },
};
export const outstandingPolicy: ReadRoutePolicy = {
  defaultSort: 'expected-date',
  sorts: OUTSTANDING_SORTS.flatMap((s) => [s, `-${s}`]),
  filters: {
    productId: id,
    warehouseId: id,
    supplierId: id,
    from: (v) => DaySchema.safeParse(v).success,
    to: (v) => DaySchema.safeParse(v).success,
  },
};
export const reportPolicies = {
  'current-inventory': inventoryPolicy,
  'low-stock': lowPolicy,
  'outstanding-purchases': outstandingPolicy,
  movements: movementPolicy,
} as const;
export function reportApiParams(v: ReadUrl, kind: ReportKind) {
  if (kind === 'current-inventory' || kind === 'movements')
    return stockApiParams(v, kind === 'movements');
  const raw = {
    page: String(v.page),
    pageSize: String(v.pageSize),
    ...(v.search ? { q: v.search } : {}),
    ...v.filters,
    sort: v.sort.replace(/^-/, ''),
    order: v.sort.startsWith('-') ? 'desc' : 'asc',
  };
  const validated = (kind === 'low-stock' ? LowQuerySchema : OutstandingQuerySchema).safeParse(raw);
  if (!validated.success) return null;
  const params = new URLSearchParams(raw);
  if (validated.data.q) params.set('q', validated.data.q);
  else params.delete('q');
  return params;
}
export function validReportDestination(params: URLSearchParams, kind: ReportKind) {
  const v = readUrl(params, reportPolicies[kind]);
  return v !== null && reportApiParams(v, kind) !== null;
}
export function dashboardParams(params: URLSearchParams) {
  const entries = [...params];
  if (new Set(entries.map(([k]) => k)).size !== entries.length) return null;
  const parsed = DashboardQuerySchema.safeParse(Object.fromEntries(entries));
  return parsed.success
    ? new URLSearchParams(
        parsed.data.warehouseId
          ? { warehouseId: parsed.data.warehouseId }
          : { warehouseScope: 'active' },
      )
    : null;
}

export const reportNames = {
  'current-inventory': 'Current inventory',
  'low-stock': 'Low stock',
  'outstanding-purchases': 'Outstanding purchases',
  movements: 'Movements',
} as const;
