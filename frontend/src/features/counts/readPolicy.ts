import { CountQuerySchema, IdSchema, DaySchema } from '@stockroom/contracts';
import { readUrl, writeReadUrl, type ReadRoutePolicy, type ReadUrl } from '../../lib/query/readUrl';
export const countPolicy: ReadRoutePolicy = {
  defaultSort: '-created-at',
  sorts: ['-created-at'],
  multiFilters: ['status'],
  filters: {
    status: (v) => ['draft', 'reviewed', 'posted', 'cancelled'].includes(v),
    warehouseId: (v) => IdSchema.safeParse(v).success,
    binId: (v) => IdSchema.safeParse(v).success,
    productId: (v) => IdSchema.safeParse(v).success,
    from: (v) => DaySchema.safeParse(v).success,
    to: (v) => DaySchema.safeParse(v).success,
  },
};
export function countApiParams(applied: ReadUrl) {
  const params = writeReadUrl(applied, countPolicy);
  params.set('sort', 'created-at');
  params.set('order', 'desc');
  const values: Record<string, string | string[]> = {};
  for (const [key, value] of params) values[key] = key === 'status' ? params.getAll(key) : value;
  return CountQuerySchema.safeParse(values).success ? params : null;
}
export function validCountDestination(params: URLSearchParams) {
  const applied = readUrl(params, countPolicy);
  return applied !== null && countApiParams(applied) !== null;
}
