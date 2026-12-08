import type { BlockerGroupSchema } from '@stockroom/contracts';
import type { ClientSession, Db, Filter, ObjectId } from 'mongodb';
import type { z } from 'zod';

export type Blocker = z.infer<typeof BlockerGroupSchema>;
export type Ref = Blocker['examples'][number];
type Example = { _id: ObjectId; reference?: string; sku?: string; code?: string };
export function target(kind: Ref['kind'], id: ObjectId, reference: string): Ref {
  return { kind, id: id.toHexString(), reference, parentId: null };
}

export function group(category: Blocker['category'], count: number, examples: Ref[]): Blocker {
  return { category, count, examples, truncated: count > examples.length };
}

export async function examples(
  db: Db,
  collection: string,
  filter: Filter<Example>,
  kind: Ref['kind'],
  session: ClientSession,
  remaining: () => number,
  capacity: number,
): Promise<Ref[]> {
  if (capacity === 0) return [];
  const rows = await db
    .collection<Example>(collection)
    .find(filter, {
      session,
      timeoutMS: remaining(),
      projection: { _id: 1, reference: 1, sku: 1, code: 1 },
    })
    .sort({ _id: 1 })
    .limit(capacity)
    .toArray();
  return rows.map((row) =>
    target(kind, row._id, row.reference ?? row.sku ?? row.code ?? row._id.toHexString()),
  );
}
