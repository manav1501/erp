import {
  DaySchema,
  IdSchema,
  InventoryQuerySchema,
  MovementQuerySchema,
  INVENTORY_SORTS,
  MOVEMENT_TYPES,
} from '@stockroom/contracts';
import { readUrl, type ReadRoutePolicy, type ReadUrl } from '../../lib/query/readUrl';

const id = (value: string) => IdSchema.safeParse(value).success;
const common = {
  productId: id,
  warehouseId: id,
  binId: id,
  warehouseScope: (value: string) => value === 'active',
};
export const inventoryPolicy: ReadRoutePolicy = {
  defaultSort: 'sku',
  sorts: INVENTORY_SORTS.flatMap((value) => [value, `-${value}`]),
  filters: {
    ...common,
    state: (value) => ['active', 'archived', 'all'].includes(value),
    lowStock: (value) => value === 'true' || value === 'false',
  },
};
export const movementPolicy: ReadRoutePolicy = {
  defaultSort: '-posted-at',
  sorts: ['posted-at', '-posted-at'],
  filters: {
    ...common,
    movementType: (value) => MOVEMENT_TYPES.some((type) => type === value),
    from: (value) => DaySchema.safeParse(value).success,
    to: (value) => DaySchema.safeParse(value).success,
  },
};
export function stockApiParams(applied: ReadUrl, movements: boolean): URLSearchParams | null {
  const entries = {
    page: String(applied.page),
    pageSize: String(applied.pageSize),
    ...(applied.search ? { q: applied.search } : {}),
    sort: applied.sort.replace(/^-/, ''),
    order: applied.sort.startsWith('-') ? 'desc' : 'asc',
    ...applied.filters,
  };
  const validated = (movements ? MovementQuerySchema : InventoryQuerySchema).safeParse(entries);
  return validated.success ? new URLSearchParams(entries) : null;
}
export function validStockDestination(params: URLSearchParams, movements: boolean): boolean {
  const parsed = readUrl(params, movements ? movementPolicy : inventoryPolicy);
  return parsed !== null && stockApiParams(parsed, movements) !== null;
}
