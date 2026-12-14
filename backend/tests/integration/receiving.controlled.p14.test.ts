import { assertPurchasingLedger } from '../support/purchasingFixture.js';
import { describe, expect, it } from 'vitest';
import { BSON, type CommandStartedEvent } from 'mongodb';
import { withSampleFixture } from '../support/sampleFixture.js';
import {
  businessSnapshot,
  newPurchase,
  receiptIntent,
  rereview,
  terminalIntent,
  definiteContention,
  sessionKey,
  type PurchasingFixture,
} from '../support/purchasingFixture.js';
import { postPurchaseAction } from '../../src/modules/purchasing/purchasePostingService.js';
import { purchaseOrders } from '../../src/modules/purchasing/purchaseRepository.js';
import type { PostingAuthority } from '../../src/modules/inventory/postingAuthority.js';

function latch() {
  let resolve!: () => void;
  return {
    promise: new Promise<void>((r) => {
      resolve = r;
    }),
    release: () => resolve(),
  };
}
async function bounded(promise: Promise<void>) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new Error('Controlled overlap barrier not reached')),
          2_000,
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
type Ordering = 'A-first' | 'B-first' | 'simultaneous';
type Family = 'final-receipts' | 'receive-cancel' | 'receive-close';
async function race(f: PurchasingFixture, family: Family, ordering: Ordering) {
  let p = await newPurchase(f);
  if (family !== 'receive-cancel') {
    await postPurchaseAction(f.authority, receiptIntent(f, p, '60'));
    p = await rereview(f, p);
  }
  const inputs = [
    receiptIntent(f, p, '40'),
    family === 'final-receipts'
      ? receiptIntent(f, p, '40')
      : terminalIntent(
          f,
          p.order,
          family === 'receive-cancel' ? 'purchase.cancel' : 'purchase.close',
        ),
  ];
  const controlIds = [
    ['workspaces', f.authority.workspaceId],
    ['products', p.order.lines[0]!.product.productId],
    ['suppliers', p.order.supplier.partyId],
    ['warehouses', p.order.warehouse.warehouseId],
    ['bins', p.bins[0]!._id],
  ] as const;
  const controls = [];
  for (const [name, id] of controlIds) {
    const row = (await f.db.collection(name, { promoteLongs: false }).findOne({ _id: id }))!;
    controls.push({ name, id, before: BigInt(row.eligibilityRevision.toString()) });
  }
  const a = f.authority,
    sessions = new Map<number, string>(),
    attempted = new Set<number>(),
    started = new Set<number>();
  const held = latch(),
    release = latch(),
    both = latch();
  const first = ordering === 'B-first' ? 1 : 0,
    second = 1 - first;
  let simultaneousArrivals = 0,
    firstHeld = false,
    competitorWhileHeld = false;
  const authorities = [0, 1].map((index): PostingAuthority => ({
    ...a,
    authorize: async (session, remaining, mutation) => {
      if (!mutation || attempted.has(index)) return a.authorize(session, remaining, mutation);
      attempted.add(index);
      sessions.set(index, sessionKey(session));
      if (ordering === 'simultaneous') {
        simultaneousArrivals++;
        if (simultaneousArrivals === 2) both.release();
        await bounded(both.promise);
        return a.authorize(session, remaining, mutation);
      }
      const current = await a.authorize(session, remaining, mutation);
      if (index === first) {
        firstHeld = true;
        held.release();
        await bounded(release.promise);
        firstHeld = false;
      }
      return current;
    },
  }));
  const command = (event: CommandStartedEvent) => {
    if (
      event.databaseName !== f.db.databaseName ||
      event.commandName !== 'findAndModify' ||
      event.command.findAndModify !== 'workspaces'
    )
      return;
    for (const [index, key] of sessions)
      if (BSON.EJSON.stringify(event.command.lsid) === key) {
        started.add(index);
        if (ordering !== 'simultaneous' && index === second && firstHeld) {
          competitorWhileHeld = true;
          release.release();
        }
      }
  };
  a.client.on('commandStarted', command);
  const pending: ReturnType<typeof postPurchaseAction>[] = [];
  const dispatch = (index: number) => {
    const result = postPurchaseAction(authorities[index]!, inputs[index]!);
    void result.catch(() => {});
    pending[index] = result;
  };
  let outcomes: PromiseSettledResult<Awaited<ReturnType<typeof postPurchaseAction>>>[];
  try {
    if (ordering === 'simultaneous') {
      dispatch(0);
      dispatch(1);
    } else {
      dispatch(first);
      await bounded(held.promise);
      dispatch(second);
    }
    outcomes = await Promise.allSettled(pending);
  } finally {
    release.release();
    both.release();
    await Promise.allSettled(pending);
    a.client.off('commandStarted', command);
  }
  expect(new Set(sessions.values()).size).toBe(2);
  expect([...started].sort()).toEqual([0, 1]);
  if (ordering === 'simultaneous') expect(simultaneousArrivals).toBe(2);
  else expect(competitorWhileHeld).toBe(true);
  const winners = outcomes.flatMap((o, i) => (o.status === 'fulfilled' ? [i] : []));
  expect(winners).toHaveLength(1);
  const winner = winners[0]!;
  if (ordering !== 'simultaneous') expect(winner).toBe(first);
  const loser = 1 - winner,
    failure = outcomes[loser]!;
  if (failure.status !== 'rejected') throw new Error('Missing losing attempt');
  definiteContention(failure.reason);
  expect(
    await f.db
      .collection('posting_operations')
      .countDocuments({ operationKey: inputs[loser]!.operationKey }),
  ).toBe(0);
  const final = (await purchaseOrders(f.db).findOne({ _id: p.order._id }))!;
  const receiptWon = family === 'final-receipts' || winner === 0;
  const received = family === 'receive-cancel' ? (receiptWon ? 40 : 0) : receiptWon ? 100 : 60;
  const closed = family === 'receive-close' && !receiptWon ? 40 : 0;
  for (const control of controls) {
    const row = (await f.db
      .collection(control.name, { promoteLongs: false })
      .findOne({ _id: control.id }))!;
    expect(BigInt(row.eligibilityRevision.toString()), control.name).toBe(
      control.before + (control.name === 'bins' && !receiptWon ? 0n : 1n),
    );
  }
  expect(await f.db.collection('reservations').countDocuments({})).toBe(0);

  expect(final.lines[0]!.ordered.toString()).toBe('100');
  expect(final.lines[0]!.received.toString()).toBe(String(received));
  expect(final.lines[0]!.closedRemainder.toString()).toBe(String(closed));
  expect(final.revision.toBigInt()).toBe(p.order.revision.toBigInt() + 1n);
  expect(final.status).toBe(
    family === 'receive-cancel'
      ? receiptWon
        ? 'partiallyReceived'
        : 'cancelled'
      : receiptWon
        ? 'received'
        : 'closed',
  );
  const balances = await f.db
    .collection('stock_balances', { promoteLongs: false })
    .find({ binId: p.bins[0]!._id })
    .toArray();
  expect(balances.map((b) => [b.onHand.toString(), b.reserved.toString()])).toEqual(
    received ? [[String(received), '0']] : [],
  );
  const physical = (family === 'receive-cancel' ? 0 : 1) + (receiptWon ? 1 : 0);
  expect(await f.db.collection('stock_movements').countDocuments({})).toBe(physical);
  expect(await f.db.collection('receipts').countDocuments({})).toBe(physical);
  expect(await f.db.collection('posting_operations').countDocuments({})).toBe(
    family === 'receive-cancel' ? 2 : 3,
  );
  await assertPurchasingLedger(f);
  const beforeReplay = await businessSnapshot(f);
  const replay = await postPurchaseAction(a, inputs[winner]!);
  const accepted = outcomes[winner]!;
  if (accepted.status !== 'fulfilled') throw new Error('Missing winner');
  expect(replay.operation).toEqual(accepted.value.operation);
  expect(replay.replayed).toBe(true);
  expect(await businessSnapshot(f)).toEqual(beforeReplay);
}
const cases = (['final-receipts', 'receive-cancel', 'receive-close'] as const).flatMap((family) => [
  ...(['A-first', 'B-first', 'simultaneous'] as const).map((ordering) => ({
    family,
    ordering,
    iteration: 0,
  })),
  ...Array.from({ length: 10 }, (_, i) => ({
    family,
    ordering: 'simultaneous' as const,
    iteration: i + 1,
  })),
]);
describe('P14 controlled receiving overlap on independently owned fresh replica fixtures', () => {
  it.each(cases)(
    '$family $ordering fresh overlap $iteration',
    async ({ family, ordering }) => {
      await withSampleFixture((f) => race(f, family, ordering), 'masters');
    },
    120_000,
  );
});
