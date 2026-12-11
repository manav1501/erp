import { IdSchema, type ContactAppliedQuery, type ContactQuery } from '@stockroom/contracts';
import { Long, ObjectId, type ClientSession, type Db, type Filter, type Sort } from 'mongodb';
import { revisions, type StoredActor } from '../auth/ownerRepository.js';
import { searchKey } from '../products/productRepository.js';
import type { StoredAddress } from './addressBook.js';

export { searchKey };

export type ContactFamily = 'supplier' | 'customer';

type ContactBase = {
  _id: ObjectId;
  schemaVersion: 1;
  workspaceId: ObjectId;
  createdAt: Date;
  createdBy: StoredActor;
  seed: { datasetKey: string; entityKey: string; version: number } | null;
  updatedAt: Date;
  updatedBy: StoredActor;
  revision: Long;
  businessName: string;
  businessNameKey: string;
  contactName: string | null;
  contactNameKey: string | null;
  email: string | null;
  emailKey: string | null;
  phone: string | null;
  addresses: StoredAddress[];
  primaryAddressId: ObjectId | null;
  status: 'active' | 'archived';
  archived: { at: Date; actor: StoredActor } | null;
  eligibilityRevision: Long;
};

export type SupplierRecord = ContactBase;
export type CustomerRecord = ContactBase & {
  defaultShippingAddressId: ObjectId | null;
};
export type ContactRecord = SupplierRecord | CustomerRecord;

export type ReadOptions = { session: ClientSession; timeoutMS: number };

export function suppliers(db: Db) {
  return db.collection<SupplierRecord>('suppliers', { promoteLongs: false });
}

export function customers(db: Db) {
  return db.collection<CustomerRecord>('customers', { promoteLongs: false });
}

export function parseContactId(value: string | undefined): ObjectId | null {
  return value !== undefined && IdSchema.safeParse(value).success
    ? ObjectId.createFromHexString(value)
    : null;
}

export function findContactById(
  db: Db,
  family: ContactFamily,
  workspaceId: ObjectId,
  contactId: ObjectId,
  options: ReadOptions,
): Promise<ContactRecord | null> {
  return family === 'supplier'
    ? suppliers(db).findOne({ _id: contactId, workspaceId }, options)
    : customers(db).findOne({ _id: contactId, workspaceId }, options);
}

export function acquireContactControl(
  db: Db,
  family: ContactFamily,
  workspaceId: ObjectId,
  contactId: ObjectId,
  options: ReadOptions,
): Promise<ContactRecord | null> {
  const filter = { _id: contactId, workspaceId, eligibilityRevision: revisions };
  const update = { $inc: { eligibilityRevision: Long.ONE } };
  const opts = { ...options, returnDocument: 'after' as const };
  return family === 'supplier'
    ? suppliers(db).findOneAndUpdate(filter, update, opts)
    : customers(db).findOneAndUpdate(filter, update, opts);
}

export function appliedContactQuery(query: ContactQuery): ContactAppliedQuery {
  const applied: ContactAppliedQuery = {
    page: Number(query.page ?? '1'),
    pageSize: Number(query.pageSize ?? '25') as ContactAppliedQuery['pageSize'],
    sort: 'name',
    order: query.order ?? 'asc',
    state: query.state ?? 'active',
  };
  if (query.q) applied.q = query.q;
  return applied;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function listContacts(
  db: Db,
  family: ContactFamily,
  workspaceId: ObjectId,
  query: ContactAppliedQuery,
  options: ReadOptions,
  publishedAliasesOnly = false,
) {
  const collection = family === 'supplier' ? suppliers(db) : customers(db);
  const filter: Filter<ContactRecord> = { workspaceId };
  if (query.state !== 'all') filter.status = query.state;
  if (query.q) {
    const needle = escapeRegex(searchKey(query.q));
    filter.$or = [
      { businessNameKey: { $regex: needle } },
      { contactNameKey: { $regex: needle } },
      ...(publishedAliasesOnly ? [] : [{ emailKey: { $regex: needle } }]),
    ];
  }
  const direction = query.order === 'asc' ? 1 : -1;
  const sort: Sort = { businessNameKey: direction, _id: direction };
  const totalRows = await collection.countDocuments(filter, options);
  const rows = await collection
    .find(filter, options)
    .sort(sort)
    .skip((query.page - 1) * query.pageSize)
    .limit(query.pageSize)
    .toArray();
  return { rows: rows as ContactRecord[], totalRows };
}

export function emailKey(email: string | null): string | null {
  return email ? email.toLowerCase() : null;
}

export function contactNameKey(name: string | null): string | null {
  return name ? searchKey(name) : null;
}
