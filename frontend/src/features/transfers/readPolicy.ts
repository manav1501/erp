import { TransferQuerySchema, IdSchema, DaySchema } from '@stockroom/contracts';
import { readUrl, writeReadUrl, type ReadRoutePolicy, type ReadUrl } from '../../lib/query/readUrl';
export const TRANSFER_FILTER_STATUSES = ['draft', 'in-transit', 'received', 'cancelled'] as const;
const id = (v: string) => IdSchema.safeParse(v).success;
export const transferPolicy: ReadRoutePolicy = {
  defaultSort: '-created-at',
  sorts: ['-created-at'],
  multiFilters: ['status'],
  filters: {
    status: (v) => TRANSFER_FILTER_STATUSES.some((s) => s === v),
    productId: id,
    sourceWarehouseId: id,
    destinationWarehouseId: id,
    from: (v) => DaySchema.safeParse(v).success,
    to: (v) => DaySchema.safeParse(v).success,
  },
};
export function transferApiParams(applied: ReadUrl) {
  const params = writeReadUrl(applied, transferPolicy);
  const statuses = params.getAll('status');
  params.delete('status');
  for (const status of statuses)
    params.append('status', status === 'in-transit' ? 'inTransit' : status);
  params.set('sort', 'created-at');
  params.set('order', 'desc');
  const values: Record<string, string | string[]> = {};
  for (const [key, value] of params) values[key] = key === 'status' ? params.getAll(key) : value;
  return TransferQuerySchema.safeParse(values).success ? params : null;
}
export function validTransferDestination(params: URLSearchParams) {
  const applied = readUrl(params, transferPolicy);
  return applied !== null && transferApiParams(applied) !== null;
}
