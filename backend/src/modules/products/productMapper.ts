import type { Product } from '@stockroom/contracts';
import { Long } from 'mongodb';
import { toMinorNumber } from '../../domain/money.js';
import { toQtyNumber } from '../../domain/quantity.js';
import { ApiProblem } from '../../http/apiResponse.js';
import type { StoredActor } from '../auth/ownerRepository.js';
import type { ProductRecord } from './productRepository.js';

function integrity(): ApiProblem {
  return new ApiProblem(503, 'DATA_INTEGRITY', 'Stored product values are inconsistent.');
}

function int64(value: unknown): bigint {
  if (Long.isLong(value)) return value.toBigInt();
  if (typeof value === 'bigint') return value;
  if (typeof value === 'number' && Number.isSafeInteger(value)) return BigInt(value);
  throw integrity();
}

function checked(convert: (value: bigint) => number, value: unknown): number {
  try {
    return convert(int64(value));
  } catch {
    throw integrity();
  }
}

export function qtyNumber(value: unknown): number {
  return checked(toQtyNumber, value);
}

export function minorNumber(value: unknown): number {
  return checked(toMinorNumber, value);
}

export function projectActor(actor: StoredActor) {
  return { kind: actor.kind, displayName: actor.displayName };
}

/** D29 product record → D30 Product DTO; internal controls and actor user IDs stay private. */
export function projectProduct(record: ProductRecord): Product {
  return {
    id: record._id.toHexString(),
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
    revision: record.revision.toString(),
    sku: record.sku,
    name: record.name,
    category: record.category,
    unit: record.unit,
    lowStockThreshold: qtyNumber(record.lowStockThreshold),
    defaultPurchaseCostMinor: minorNumber(record.defaultPurchaseCostMinor),
    defaultSalesPriceMinor: minorNumber(record.defaultSalesPriceMinor),
    currency: record.currency,
    unitLocked: record.unitLocked,
    status: record.status,
    archived: record.archived
      ? { at: record.archived.at.toISOString(), actor: projectActor(record.archived.actor) }
      : null,
  };
}

/** D29 ProductSnapshot captured from the reviewed descriptive version. */
export function productSnapshot(record: ProductRecord) {
  return {
    productId: record._id,
    productRevision: record.revision,
    sku: record.sku,
    name: record.name,
    nameKey: record.nameKey,
    unit: record.unit,
  };
}
