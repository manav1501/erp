import {
  IdSchema,
  type BinQuery,
  type WarehouseAppliedQuery,
  type WarehouseQuery,
} from '@stockroom/contracts';
import { Long, ObjectId, type ClientSession, type Db, type Filter, type Sort } from 'mongodb';
import { revisions, type StoredActor } from '../auth/ownerRepository.js';
import { searchKey } from '../products/productRepository.js';

export { searchKey };

type MasterBase = {
  _id: ObjectId;
  schemaVersion: 1;
  workspaceId: ObjectId;
  createdAt: Date;
  createdBy: StoredActor;
  seed: { datasetKey: string; entityKey: string; version: number } | null;
  updatedAt: Date;
  updatedBy: StoredActor;
  revision: Long;
  code: string;
  description: string | null;
  status: 'active' | 'archived';
  archived: { at: Date; actor: StoredActor } | null;
  eligibilityRevision: Long;
};

export type WarehouseRecord = MasterBase & {
  name: string;
  nameKey: string;
};

export type BinRecord = MasterBase & {
  warehouseId: ObjectId;
  name: string | null;
  nameKey: string | null;
};

export type BinAppliedQuery = WarehouseAppliedQuery;

export type ReadOptions = { session: ClientSession; timeoutMS: number };

export function warehouseCollection(db: Db) {
  return db.collection<WarehouseRecord>('warehouses', { promoteLongs: false });
}

export function binCollection(db: Db) {
  return db.collection<BinRecord>('bins', { promoteLongs: false });
}

/** Scoped 404 identity: malformed IDs are indistinguishable from unknown ones. */
export function parseLocationId(value: unknown): ObjectId | null {
  return typeof value === 'string' && IdSchema.safeParse(value).success
    ? ObjectId.createFromHexString(value)
    : null;
}

export function findWarehouseById(
  db: Db,
  workspaceId: ObjectId,
  warehouseId: ObjectId,
  options: ReadOptions,
) {
  return warehouseCollection(db).findOne({ _id: warehouseId, workspaceId }, options);
}

export function findWarehouseByCode(
  db: Db,
  workspaceId: ObjectId,
  code: string,
  options: ReadOptions,
) {
  return warehouseCollection(db).findOne({ workspaceId, code }, options);
}

export function countActiveWarehouses(db: Db, workspaceId: ObjectId, options: ReadOptions) {
  return warehouseCollection(db).countDocuments({ workspaceId, status: 'active' }, options);
}

/** Nested identity: a bin under a different parent is the same 404 as an unknown bin. */
export function findBinById(
  db: Db,
  workspaceId: ObjectId,
  warehouseId: ObjectId,
  binId: ObjectId,
  options: ReadOptions,
) {
  return binCollection(db).findOne({ _id: binId, workspaceId, warehouseId }, options);
}

export function findBinByCode(
  db: Db,
  workspaceId: ObjectId,
  warehouseId: ObjectId,
  code: string,
  options: ReadOptions,
) {
  return binCollection(db).findOne({ workspaceId, warehouseId, code }, options);
}

/**
 * Genuine warehouse eligibility write (D31 §6): edit/archive, child bin creation
 * and dependent admission all increment it before reading predicates.
 */
export function acquireWarehouseControl(
  db: Db,
  workspaceId: ObjectId,
  warehouseId: ObjectId,
  options: ReadOptions,
) {
  return warehouseCollection(db).findOneAndUpdate(
    { _id: warehouseId, workspaceId, eligibilityRevision: revisions },
    { $inc: { eligibilityRevision: Long.ONE } },
    { ...options, returnDocument: 'after' },
  );
}

export function acquireBinControl(
  db: Db,
  workspaceId: ObjectId,
  binId: ObjectId,
  options: ReadOptions,
  warehouseId?: ObjectId,
) {
  return binCollection(db).findOneAndUpdate(
    {
      _id: binId,
      workspaceId,
      ...(warehouseId ? { warehouseId } : {}),
      eligibilityRevision: revisions,
    },
    { $inc: { eligibilityRevision: Long.ONE } },
    { ...options, returnDocument: 'after' },
  );
}

export function appliedLocationQuery(query: WarehouseQuery | BinQuery): WarehouseAppliedQuery {
  const applied: WarehouseAppliedQuery = {
    page: Number(query.page ?? '1'),
    pageSize: Number(query.pageSize ?? '25') as WarehouseAppliedQuery['pageSize'],
    sort: query.sort ?? 'code',
    order: query.order ?? 'asc',
    state: query.state ?? 'active',
  };
  if (query.q) applied.q = query.q;
  return applied;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function locationFilter<R extends WarehouseRecord | BinRecord>(
  scope: { workspaceId: ObjectId; warehouseId?: ObjectId },
  query: WarehouseAppliedQuery,
): Filter<R> {
  const filter: Record<string, unknown> = { ...scope };
  if (query.state !== 'all') filter.status = query.state;
  if (query.q) {
    filter.$or = [
      { code: { $regex: escapeRegex(query.q), $options: 'i' } },
      { nameKey: { $regex: escapeRegex(searchKey(query.q)) } },
    ];
  }
  return filter as Filter<R>;
}

function locationSort(query: WarehouseAppliedQuery): Sort {
  const direction = query.order === 'asc' ? 1 : -1;
  return query.sort === 'code'
    ? { code: direction, _id: direction }
    : { nameKey: direction, code: direction, _id: direction };
}

export async function listWarehouses(
  db: Db,
  workspaceId: ObjectId,
  query: WarehouseAppliedQuery,
  options: ReadOptions,
) {
  const warehouses = warehouseCollection(db);
  const filter = locationFilter<WarehouseRecord>({ workspaceId }, query);
  const totalRows = await warehouses.countDocuments(filter, options);
  const rows = await warehouses
    .find(filter, options)
    .sort(locationSort(query))
    .skip((query.page - 1) * query.pageSize)
    .limit(query.pageSize)
    .toArray();
  return { rows, totalRows };
}

export async function listBins(
  db: Db,
  workspaceId: ObjectId,
  warehouseId: ObjectId,
  query: BinAppliedQuery,
  options: ReadOptions,
) {
  const bins = binCollection(db);
  const filter = locationFilter<BinRecord>({ workspaceId, warehouseId }, query);
  const totalRows = await bins.countDocuments(filter, options);
  const rows = await bins
    .find(filter, options)
    .sort(locationSort(query))
    .skip((query.page - 1) * query.pageSize)
    .limit(query.pageSize)
    .toArray();
  return { rows, totalRows };
}
