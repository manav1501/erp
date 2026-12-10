import {
  DaySchema,
  IdSchema,
  POQuerySchema,
  ReceivableQuerySchema,
  ReceiptHistoryQuerySchema,
  PO_STATUSES,
} from '@stockroom/contracts';
import { readUrl, writeReadUrl, type ReadRoutePolicy, type ReadUrl } from '../../lib/query/readUrl';
const id = (value: string) => IdSchema.safeParse(value).success;
const day = (value: string) => DaySchema.safeParse(value).success;
const common = {
  supplierId: id,
  warehouseId: id,
  warehouseScope: (value: string) => value === 'active',
  from: day,
  to: day,
};
export const purchasePolicy: ReadRoutePolicy = {
  defaultSort: 'expected-date',
  sorts: ['expected-date', '-expected-date', 'reference', '-reference'],
  multiFilters: ['status'],
  filters: { ...common, status: (value) => PO_STATUSES.some((status) => status === value) },
};
export const receivablePolicy: ReadRoutePolicy = {
  defaultSort: 'expected-date',
  sorts: purchasePolicy.sorts,
  filters: { ...common, view: (value) => value === 'receivable' },
};
export const receiptHistoryPolicy: ReadRoutePolicy = {
  defaultSort: '-posted-at',
  sorts: ['-posted-at'],
  filters: {
    view: (value) => value === 'history',
    purchaseOrderId: id,
    warehouseId: id,
    from: day,
    to: day,
  },
};
export function purchaseApiParams(applied: ReadUrl, view: 'orders' | 'receivable' | 'history') {
  const policy =
    view === 'orders'
      ? purchasePolicy
      : view === 'history'
        ? receiptHistoryPolicy
        : receivablePolicy;
  const params = writeReadUrl(applied, policy);
  params.set('sort', applied.sort.replace(/^-/, ''));
  params.set('order', applied.sort.startsWith('-') ? 'desc' : 'asc');
  if (view !== 'orders') params.set('view', view);
  const values: Record<string, string | string[]> = {};
  for (const [key, value] of params) values[key] = key === 'status' ? params.getAll(key) : value;
  const parsed = (
    view === 'orders'
      ? POQuerySchema
      : view === 'receivable'
        ? ReceivableQuerySchema
        : ReceiptHistoryQuerySchema
  ).safeParse(values);
  return parsed.success ? params : null;
}
export function validPurchaseDestination(params: URLSearchParams, receipts: boolean) {
  const view = receipts ? (params.get('view') === 'history' ? 'history' : 'receivable') : 'orders';
  const policy =
    view === 'orders'
      ? purchasePolicy
      : view === 'history'
        ? receiptHistoryPolicy
        : receivablePolicy;
  const applied = readUrl(params, policy);
  return applied !== null && purchaseApiParams(applied, view) !== null;
}
