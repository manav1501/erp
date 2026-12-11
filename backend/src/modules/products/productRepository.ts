import {
  IdSchema,
  type Currency,
  type ProductAppliedQuery,
  type ProductQuery,
} from '@stockroom/contracts';
import { Long, ObjectId, type ClientSession, type Db, type Filter, type Sort } from 'mongodb';
import { revisions, type StoredActor } from '../auth/ownerRepository.js';

export type ProductRecord = {
  _id: ObjectId;
  schemaVersion: 1;
  workspaceId: ObjectId;
  createdAt: Date;
  createdBy: StoredActor;
  seed: { datasetKey: string; entityKey: string; version: number } | null;
  updatedAt: Date;
  updatedBy: StoredActor;
  revision: Long;
  sku: string;
  name: string;
  nameKey: string;
  category: string | null;
  unit: string;
  lowStockThreshold: Long;
  defaultPurchaseCostMinor: Long;
  defaultSalesPriceMinor: Long;
  currency: Currency;
  unitLocked: boolean;
  status: 'active' | 'archived';
  archived: { at: Date; actor: StoredActor } | null;
  eligibilityRevision: Long;
};

export type ReadOptions = { session: ClientSession; timeoutMS: number };

export function productCollection(db: Db) {
  return db.collection<ProductRecord>('products', { promoteLongs: false });
}

/** Locale-independent lowercase then NFC — D29 SearchKey. */
export function searchKey(value: string): string {
  return value.normalize('NFC').toLowerCase().normalize('NFC');
}

/** Scoped 404 identity: malformed IDs are indistinguishable from unknown ones. */
export function parseProductId(value: string | undefined): ObjectId | null {
  return value !== undefined && IdSchema.safeParse(value).success
    ? ObjectId.createFromHexString(value)
    : null;
}

export function findProductById(
  db: Db,
  workspaceId: ObjectId,
  productId: ObjectId,
  options: ReadOptions,
) {
  return productCollection(db).findOne({ _id: productId, workspaceId }, options);
}

export function findProductBySku(db: Db, workspaceId: ObjectId, sku: string, options: ReadOptions) {
  return productCollection(db).findOne({ workspaceId, sku }, options);
}

/**
 * Genuine product eligibility write (D31 §6): every edit/archive/admission
 * touching the product increments it before reading predicates.
 */
export function acquireProductControl(
  db: Db,
  workspaceId: ObjectId,
  productId: ObjectId,
  options: ReadOptions,
) {
  return productCollection(db).findOneAndUpdate(
    { _id: productId, workspaceId, eligibilityRevision: revisions },
    { $inc: { eligibilityRevision: Long.ONE } },
    { ...options, returnDocument: 'after' },
  );
}

export function appliedProductQuery(query: ProductQuery): ProductAppliedQuery {
  const applied: ProductAppliedQuery = {
    page: Number(query.page ?? '1'),
    pageSize: Number(query.pageSize ?? '25') as ProductAppliedQuery['pageSize'],
    sort: query.sort ?? 'sku',
    order: query.order ?? 'asc',
    state: query.state ?? 'active',
  };
  if (query.q) applied.q = query.q;
  return applied;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function productListFilter(
  workspaceId: ObjectId,
  query: ProductAppliedQuery,
): Filter<ProductRecord> {
  const filter: Filter<ProductRecord> = { workspaceId };
  if (query.state !== 'all') filter.status = query.state;
  if (query.q) {
    filter.$or = [
      { sku: { $regex: escapeRegex(query.q), $options: 'i' } },
      { nameKey: { $regex: escapeRegex(searchKey(query.q)) } },
    ];
  }
  return filter;
}

export async function listProducts(
  db: Db,
  workspaceId: ObjectId,
  query: ProductAppliedQuery,
  options: ReadOptions,
) {
  const products = productCollection(db);
  const filter = productListFilter(workspaceId, query);
  const direction = query.order === 'asc' ? 1 : -1;
  const sort: Sort =
    query.sort === 'sku'
      ? { sku: direction, _id: direction }
      : { nameKey: direction, sku: direction, _id: direction };
  const totalRows = await products.countDocuments(filter, options);
  const rows = await products
    .find(filter, options)
    .sort(sort)
    .skip((query.page - 1) * query.pageSize)
    .limit(query.pageSize)
    .toArray();
  return { rows, totalRows };
}
