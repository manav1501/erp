import {
  DaySchema,
  IdSchema,
  FulfillmentQuerySchema,
  ShipmentHistoryQuerySchema,
} from '@stockroom/contracts';
import { readUrl, writeReadUrl, type ReadRoutePolicy, type ReadUrl } from '../../lib/query/readUrl';
export type FulfillmentView = 'to-pick' | 'ready-to-ship' | 'history';
export function fulfillmentPolicy(view: FulfillmentView): ReadRoutePolicy {
  return {
    defaultSort: view === 'history' ? '-posted-at' : 'ship-date',
    sorts: [view === 'history' ? '-posted-at' : 'ship-date'],
    filters: {
      view: (v) => v === view,
      customerId: (v) => IdSchema.safeParse(v).success,
      warehouseId: (v) => IdSchema.safeParse(v).success,
      ...(view === 'history' ? { salesOrderId: (v: string) => IdSchema.safeParse(v).success } : {}),
      from: (v) => DaySchema.safeParse(v).success,
      to: (v) => DaySchema.safeParse(v).success,
    },
  };
}
export function fulfillmentApiParams(applied: ReadUrl, view: FulfillmentView) {
  const params = writeReadUrl(applied, fulfillmentPolicy(view));
  params.set('view', view);
  params.set('sort', view === 'history' ? 'posted-at' : 'ship-date');
  params.set('order', view === 'history' ? 'desc' : 'asc');
  return (view === 'history' ? ShipmentHistoryQuerySchema : FulfillmentQuerySchema).safeParse(
    Object.fromEntries(params),
  ).success
    ? params
    : null;
}
export function validFulfillmentDestination(params: URLSearchParams) {
  const raw = params.get('view') ?? 'to-pick';
  if (!['to-pick', 'ready-to-ship', 'history'].includes(raw)) return false;
  const view = raw as FulfillmentView;
  const applied = readUrl(params, fulfillmentPolicy(view));
  return applied !== null && fulfillmentApiParams(applied, view) !== null;
}
