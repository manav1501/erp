import {
  DaySchema,
  IdSchema,
  InventoryQuerySchema,
  MovementQuerySchema,
  INVENTORY_SORTS,
  MOVEMENT_TYPES,
} from '@stockroom/contracts';
import { readUrl, type ReadRoutePolicy, type ReadUrl } from '../../lib/query/readUrl';

export const MOVEMENT_SLUGS = [
  'opening',
  'purchase-receipt',
  'sales-shipment',
  'transfer-dispatch',
  'transfer-receipt',
  'count-adjustment',
] as const;
const typeMap = Object.fromEntries(MOVEMENT_SLUGS.map((slug, i) => [slug, MOVEMENT_TYPES[i]!]));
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
  multiFilters: ['movementType'],
  defaultSort: '-posted-at',
  sorts: ['posted-at', '-posted-at'],
  filters: {
    ...common,
    movementType: (value) => MOVEMENT_SLUGS.some((type) => type === value),
    from: (value) => DaySchema.safeParse(value).success,
    to: (value) => DaySchema.safeParse(value).success,
  },
};
export function stockApiParams(applied: ReadUrl, movements: boolean): URLSearchParams | null {
  const entries: Record<string, string> = {
    page: String(applied.page),
    pageSize: String(applied.pageSize),
    ...(applied.search ? { q: applied.search } : {}),
    sort: applied.sort.replace(/^-/, ''),
    order: applied.sort.startsWith('-') ? 'desc' : 'asc',
    ...applied.filters,
  };
  const params = new URLSearchParams(entries);
  if (movements && entries.movementType) {
    params.delete('movementType');
    for (const slug of entries.movementType.split(','))
      params.append('movementType', typeMap[slug] ?? 'invalid');
  }
  const values: Record<string, string | string[]> = {};
  for (const [key, value] of params)
    values[key] = key === 'movementType' ? params.getAll(key) : value;
  const validated = (movements ? MovementQuerySchema : InventoryQuerySchema).safeParse(values);
  if (!validated.success) return null;
  if (validated.data.q) params.set('q', validated.data.q);
  else params.delete('q');
  if ('movementType' in validated.data && Array.isArray(validated.data.movementType)) {
    params.delete('movementType');
    for (const type of validated.data.movementType) params.append('movementType', type);
  }
  return params;
}
export function validStockDestination(params: URLSearchParams, movements: boolean): boolean {
  const parsed = readUrl(params, movements ? movementPolicy : inventoryPolicy);
  return parsed !== null && stockApiParams(parsed, movements) !== null;
}
