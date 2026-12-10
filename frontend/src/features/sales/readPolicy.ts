import { DaySchema, IdSchema, SOQuerySchema, SO_STATUSES } from '@stockroom/contracts';
import { readUrl, writeReadUrl, type ReadRoutePolicy, type ReadUrl } from '../../lib/query/readUrl';
const id = (value: string) => IdSchema.safeParse(value).success;
const day = (value: string) => DaySchema.safeParse(value).success;
const common = {
  customerId: id,
  warehouseId: id,
  warehouseScope: (value: string) => value === 'active',
  from: day,
  to: day,
};
export const salesPolicy: ReadRoutePolicy = {
  defaultSort: 'ship-date',
  sorts: ['ship-date', '-ship-date', 'reference', '-reference'],
  multiFilters: ['status'],
  filters: { ...common, status: (value) => SO_STATUSES.some((status) => status === value) },
};

export function salesApiParams(applied: ReadUrl) {
  const params = writeReadUrl(applied, salesPolicy);
  params.set('sort', applied.sort.replace(/^-/, ''));
  params.set('order', applied.sort.startsWith('-') ? 'desc' : 'asc');
  const values: Record<string, string | string[]> = {};
  for (const [key, value] of params) values[key] = key === 'status' ? params.getAll(key) : value;
  return SOQuerySchema.safeParse(values).success ? params : null;
}
export function validSalesDestination(params: URLSearchParams) {
  const applied = readUrl(params, salesPolicy);
  return applied !== null && salesApiParams(applied) !== null;
}
