import { AsyncLocalStorage } from 'node:async_hooks';
import { ObjectId } from 'mongodb';
type SeedTag = { datasetKey: string; entityKey: string; version: number };
export type DomainIdentities = {
  allocate: (kind: string, key: string) => ObjectId;
  provenance: (id: ObjectId) => SeedTag | null;
};
const identities = new AsyncLocalStorage<DomainIdentities>();
export function withDomainIdentities<T>(
  factory: DomainIdentities,
  work: () => Promise<T>,
): Promise<T> {
  return identities.run(factory, work);
}
export const domainId = (kind: string, key = 'source') =>
  identities.getStore()?.allocate(kind, key) ?? new ObjectId();
export const creationSeed = (id: ObjectId) => identities.getStore()?.provenance(id) ?? null;
