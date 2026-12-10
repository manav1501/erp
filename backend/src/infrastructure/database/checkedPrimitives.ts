import type { ClientSession, Collection, Document, Filter, UpdateFilter } from 'mongodb';

export class CheckedPrimitiveError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CheckedPrimitiveError';
  }
}

const QTY_MAX = 1_000_000_000n;
const MINOR_MAX = 9_000_000_000_000n;
const REV_MAX = 9_007_199_254_740_991n;
export type DatabaseAttempt = { session: ClientSession; remaining: () => number };

export function assertQty(value: bigint, label = 'qty'): bigint {
  if (value < 0n || value > QTY_MAX) {
    throw new CheckedPrimitiveError(`${label} out of Qty bounds`);
  }
  return value;
}

export function assertMinor(value: bigint, label = 'minor'): bigint {
  if (value < 0n || value > MINOR_MAX) {
    throw new CheckedPrimitiveError(`${label} out of Minor bounds`);
  }
  return value;
}

export function assertRev(value: bigint, label = 'revision'): bigint {
  if (value < 1n || value > REV_MAX) {
    throw new CheckedPrimitiveError(`${label} out of Rev bounds`);
  }
  return value;
}

export function checkedAdd(a: bigint, b: bigint, label = 'sum'): bigint {
  const sum = a + b;
  if (sum > REV_MAX || sum < -REV_MAX) {
    throw new CheckedPrimitiveError(`${label} overflow`);
  }
  return sum;
}

/**
 * Optimistic conditional update: read expected revision then write only if unchanged.
 */
export async function conditionalUpdateOne(
  collection: Collection<Document>,
  filter: Filter<Document>,
  expectedRevision: bigint,
  update: UpdateFilter<Document>,
  context: DatabaseAttempt,
): Promise<{ matched: boolean }> {
  assertRev(expectedRevision);
  const result = await collection.updateOne({ ...filter, revision: expectedRevision }, update, {
    session: context.session,
    timeoutMS: context.remaining(),
  });
  return { matched: result.matchedCount === 1 };
}

export async function sessionFindOne(
  collection: Collection<Document>,
  filter: Filter<Document>,
  context: DatabaseAttempt,
): Promise<Document | null> {
  return collection.findOne(filter, { session: context.session, timeoutMS: context.remaining() });
}
