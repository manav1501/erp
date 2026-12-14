import { hasApprovedPublicContent } from './publicContent.js';
import { ActionInputSchemas } from '@stockroom/contracts';
import { Long, ObjectId, type Document, type Db, type ClientSession } from 'mongodb';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import type { MongoClient } from 'mongodb';
import { reconcileReadOracles } from './readOracles.js';
import type { Workspace } from '../../modules/auth/ownerRepository.js';
import type { compileDemoManifest } from './manifest.js';
import { type SeedStep } from './manifest.js';
import { DEMO_DATASET, DEMO_VERSION } from './seedIdentity.js';

export class SeedConflict extends Error {}
export type DemoManifest = ReturnType<typeof compileDemoManifest>;
export type SeedState = {
  state: 'missing' | 'prefix' | 'complete' | 'drift' | 'unproven';
  completed: number;
  total: number;
  next: string | null;
  issues: string[];
};
export const SAMPLE_COLLECTIONS = [
  'workspaces',
  'products',
  'suppliers',
  'customers',
  'warehouses',
  'bins',
  'purchase_orders',
  'receipts',
  'sales_orders',
  'shipments',
  'transfers',
  'stock_counts',
  'stock_balances',
  'reservations',
  'sales_order_events',
  'posting_operations',
  'stock_movements',
] as const;
export type SampleRecords = Map<string, Document[]>;
function plain(v: unknown): unknown {
  if (v instanceof ObjectId) return v.toHexString();
  if (v instanceof Long) return v.toString();
  if (v instanceof Date) return v.toISOString();
  if (typeof v === 'number') return String(v);
  if (Array.isArray(v)) return v.map(plain);
  if (v && typeof v === 'object')
    return Object.fromEntries(Object.entries(v).map(([k, value]) => [k, plain(value)]));
  return v;
}
export function matches(actual: unknown, expected: unknown): boolean {
  const a = plain(actual),
    e = plain(expected);
  if (Array.isArray(e))
    return Array.isArray(a) && a.length === e.length && e.every((value, i) => matches(a[i], value));
  if (e && typeof e === 'object')
    return (
      !!a &&
      typeof a === 'object' &&
      Object.entries(e).every(([k, value]) => matches((a as Record<string, unknown>)[k], value))
    );
  return a === e;
}
export async function readSampleRecords(
  db: Db,
  m: DemoManifest,
  session: ClientSession,
  remaining: () => number,
  checkCollisions = true,
): Promise<SampleRecords> {
  const rows: SampleRecords = new Map();
  for (const collection of SAMPLE_COLLECTIONS) {
    const scope = collection === 'workspaces' ? { _id: m.root } : { workspaceId: m.root };
    const limit = checkCollisions ? 1000 : (COUNTS[collection] ?? 1000);
    const found = await db
      .collection(collection, { promoteLongs: false })
      .find(scope, { session, timeoutMS: remaining() })
      .limit(limit + 1)
      .toArray();
    if (found.length > limit)
      throw new SeedConflict('Sample observation exceeds its bounded inspection limit.');
    rows.set(collection, found);
  }
  if (
    await db
      .collection('users')
      .findOne({ workspaceId: m.root }, { session, timeoutMS: remaining(), projection: { _id: 1 } })
  )
    throw new SeedConflict('The sample must have no application owner.');
  if (
    await db
      .collection('sessions')
      .findOne(
        { session: { $regex: '"workspaceId"\\s*:\\s*"' + m.root.toHexString() + '"' } },
        { session, timeoutMS: remaining(), projection: { _id: 1 } },
      )
  )
    throw new SeedConflict('The sample must have no application session.');
  // The configured root is never adopted through a matching name or an arbitrary sample selector.
  const roots = await db
    .collection('workspaces')
    .find(
      { 'seed.datasetKey': DEMO_DATASET, 'seed.entityKey': 'workspace.sample' },
      { session, timeoutMS: remaining(), projection: { _id: 1 } },
    )
    .limit(2)
    .toArray();
  if (roots.some((r) => !m.root.equals(r._id)))
    throw new SeedConflict('The dataset already has another root.');
  if (checkCollisions) {
    const declared = [...m.records.values()].filter((r) => !r.kind.startsWith('embedded.'));
    const ids = [m.root, ...declared.map((r) => r.id)];
    for (const kind of SAMPLE_COLLECTIONS) {
      const checks = await db
        .collection(kind)
        .find(
          { $or: [{ _id: { $in: ids } }, { 'seed.datasetKey': DEMO_DATASET }] },
          { session, timeoutMS: remaining(), projection: { workspaceId: 1, seed: 1 } },
        )
        .limit(1001)
        .toArray();
      if (checks.length > 1000)
        throw new SeedConflict('Seed collision observation exceeds its bound.');
      for (const found of checks) {
        if (kind === 'workspaces' && matches(found._id, m.root)) continue;
        const expected = declared.find((r) => r.kind === kind && matches(r.id, found._id));
        if (
          !expected ||
          !matches(found.workspaceId, m.root) ||
          !matches(found.seed, {
            datasetKey: DEMO_DATASET,
            version: DEMO_VERSION,
            entityKey: expected.key,
          })
        )
          throw new SeedConflict(
            'A deterministic identity or seed key is occupied by incompatible data.',
          );
      }
    }
    for (const step of m.steps.filter((s) => ['product', 'warehouse', 'bin'].includes(s.command))) {
      const input = step.input as Record<string, unknown>;
      const field = step.command === 'product' ? 'sku' : 'code';
      const found = await db.collection(step.collection).findOne(
        {
          workspaceId: m.root,
          [field]: input[field],
          ...(step.parentId ? { warehouseId: step.parentId } : {}),
        },
        { session, timeoutMS: remaining(), projection: { _id: 1 } },
      );
      if (found && !matches(found._id, step.id))
        throw new SeedConflict('A canonical sample code is occupied by another identity.');
    }
  }
  return rows;
}
export function rowFor(rows: SampleRecords, step: Pick<SeedStep, 'collection' | 'id'>) {
  return rows.get(step.collection)?.find((r) => matches(r._id, step.id));
}
export function analyzeRecords(m: DemoManifest, rows: SampleRecords): SeedState {
  const issues: string[] = [];
  let completed = 0,
    firstMissing = false;
  const root = rows.get('workspaces')?.[0];
  if (
    root &&
    !matches(root, {
      ...m.steps[0]!.proof,
      seed: { datasetKey: DEMO_DATASET, version: DEMO_VERSION, entityKey: 'workspace.sample' },
    })
  )
    throw new SeedConflict('The fixed sample root is incompatible.');
  for (const s of m.steps) {
    const actual = rowFor(rows, s);
    let done = !!actual && matches(actual, s.proof);
    if (s.frozen && actual) {
      const f = s.frozen;
      if (
        !matches(actual, {
          _id: f.operationId,
          action: f.action,
          source: { id: f.sourceId },
          operationKey: f.operationKey,
          intentDigest: f.intentDigest,
          intentVersion: 1,
          status: 'accepted',
        })
      )
        throw new SeedConflict('Accepted seed identity conflicts with its original command.');
      done = true;
      assertAcceptedEffects(actual, rows);
      assertOriginalCommand(m, f, actual, rows);
    }
    if (!firstMissing && done) completed++;
    else if (!done) {
      // Only classify blockers for the first incomplete step. Later unfinished
      // steps (including the final P01 price edit) must not poison an earlier prefix.
      const atHead = !firstMissing;
      firstMissing = true;
      if (
        atHead &&
        actual &&
        s.command === 'price' &&
        !matches(actual, { revision: 2, defaultSalesPriceMinor: 1800 })
      )
        issues.push(`${s.key}: historical save is unproven; preserve the current value.`);
      else if (
        atHead &&
        actual &&
        [
          'root',
          'warehouse',
          'bin',
          'product',
          'supplier',
          'customer',
          'po',
          'so',
          'transfer',
          'count',
        ].includes(s.command)
      )
        issues.push(`${s.key}: material definition drift.`);
    } else issues.push(`${s.key}: later completion after a missing predecessor.`);
  }
  // Any seed-owned persisted row must be one of the declared logical identities, with an exact scope/tag.
  for (const [kind, records] of rows)
    for (const r of records) {
      if (!r.seed) {
        issues.push(`${kind}: additional unowned sample record; preserve without resuming.`);
        continue;
      }
      const tag = r.seed as Record<string, unknown>;
      if (tag.datasetKey !== DEMO_DATASET || tag.version !== DEMO_VERSION)
        throw new SeedConflict('Incompatible sample provenance.');
      const declared =
        kind === 'workspaces'
          ? matches(r._id, m.root) && tag.entityKey === 'workspace.sample'
          : [...m.records.values()].some(
              (x) => x.kind === kind && x.key === tag.entityKey && matches(x.id, r._id),
            );
      if (!declared) throw new SeedConflict('Unexpected or reassigned sample provenance.');
    }
  assertStockHistory(rows);
  const total = m.steps.length,
    next = m.steps[completed]?.key ?? null;
  if (issues.length)
    return {
      state:
        completed === total
          ? 'drift'
          : issues.some((x) => x.includes('unproven'))
            ? 'unproven'
            : 'drift',
      completed,
      total,
      next,
      issues,
    };
  return {
    state: completed === total ? 'complete' : completed === 0 ? 'missing' : 'prefix',
    completed,
    total,
    next,
    issues,
  };
}
function assertAcceptedEffects(op: Document, rows: SampleRecords) {
  const result = op.result as Record<string, unknown>;
  if (!result) throw new SeedConflict('Accepted operation has no result.');
  const references: [string, unknown][] = [
    ['receipts', result.receiptId],
    ['shipments', result.shipmentId],
    ['sales_order_events', result.salesOrderEventId],
    ...((result.movementIds ?? []) as unknown[]).map(
      (id) => ['stock_movements', id] as [string, unknown],
    ),
    ...((result.reservationIds ?? []) as unknown[]).map(
      (id) => ['reservations', id] as [string, unknown],
    ),
  ];
  for (const [kind, id] of references) {
    if (id === null) continue;
    const record = rows.get(kind)?.find((r) => matches(r._id, id));
    if (!record || !matches(record.workspaceId, op.workspaceId))
      throw new SeedConflict('Accepted operation has missing linked effects.');
    if (kind !== 'reservations' && !matches(record.operationId, op._id))
      throw new SeedConflict('Accepted operation effect linkage is inconsistent.');
  }
  for (const movement of rows.get('stock_movements') ?? [])
    if (
      matches(movement.operationId, op._id) &&
      (!((result.movementIds ?? []) as unknown[]).some((id) => matches(id, movement._id)) ||
        !matches(movement.postedAt, op.acceptedAt) ||
        !matches(movement.createdBy, op.createdBy))
    )
      throw new SeedConflict('Movement and accepted result disagree.');
  const source = op.source as Document;
  const sourceCollection: Record<string, string> = {
    purchaseOrder: 'purchase_orders',
    salesOrder: 'sales_orders',
    transfer: 'transfers',
    stockCount: 'stock_counts',
  };
  if (
    source.type !== 'opening' &&
    !rows.get(sourceCollection[String(source.type)] ?? '')?.some((r) => matches(r._id, source.id))
  )
    throw new SeedConflict('Accepted operation has no original source.');
}
function assertOriginalCommand(
  m: DemoManifest,
  f: DemoManifest['operations'][number],
  op: Document,
  rows: SampleRecords,
) {
  const find = (kind: string, id: unknown) => rows.get(kind)?.find((r) => matches(r._id, id));
  const result = op.result as Document;
  const index = m.operations.findIndex((command) => command.operationId.equals(f.operationId));
  const statuses = [
    null,
    'issued',
    'partiallyReceived',
    'closed',
    'confirmed',
    'picked',
    'shipped',
    'posted',
    'issued',
    'partiallyReceived',
    'issued',
    'issued',
    'cancelled',
    'issued',
    'partiallyReceived',
    'received',
    'cancelled',
    'confirmed',
    'confirmed',
    'picked',
    'confirmed',
    'cancelled',
    'confirmed',
    'picked',
    'cancelled',
    'confirmed',
    'picked',
    'shipped',
    'inTransit',
    'received',
    'inTransit',
    'cancelled',
    'posted',
    'posted',
  ];
  if (
    result.sourceStatus !== statuses[index] ||
    !matches(result.receiptId, f.action === 'purchase.receive' ? f.identities.receiptId : null) ||
    !matches(result.shipmentId, f.action === 'sales.ship' ? f.identities.shipmentId : null) ||
    !matches(
      result.salesOrderEventId,
      f.action.startsWith('sales.') ? f.identities.salesOrderEventId : null,
    )
  )
    throw new SeedConflict('Accepted result does not match the original typed outcome.');

  const expectedRevision =
    'expectedRevision' in f.input ? Number(f.input.expectedRevision) + 1 : null;
  if (!matches(result.sourceRevision, expectedRevision))
    throw new SeedConflict('Accepted result revision differs from its original command.');
  const expectedMovements =
    f.action === 'opening.post'
      ? 19
      : f.action === 'purchase.receive'
        ? ActionInputSchemas['purchase.receive']
            .parse(f.input)
            .lines.reduce((n, l) => n + l.placements.length, 0)
        : ['sales.ship', 'transfer.dispatch', 'transfer.receive'].includes(f.action)
          ? 1
          : f.action === 'count.post' && matches(f.operationId, m.operations[7]!.operationId)
            ? 1
            : 0;
  if (!matches(result.movementIds, f.effectIds.slice(0, expectedMovements)))
    throw new SeedConflict('Accepted physical contribution identities differ.');
  if (f.action === 'opening.post') {
    const opening = op.opening as Document,
      input = ActionInputSchemas['opening.post'].parse(f.input);
    if (
      !matches(opening.reason, input.reason) ||
      !matches(
        opening.lines,
        input.lines.map((l, i) => ({
          lineId: l.lineId,
          product: { productId: l.product.productId },
          warehouse: { warehouseId: l.warehouse.warehouseId },
          bin: { binId: l.bin.binId },
          balanceId: f.balanceIds[i],
          quantity: l.quantity,
        })),
      )
    )
      throw new SeedConflict('Original opening contributions differ.');
  }
  if (f.action === 'purchase.receive') {
    const receipt = find('receipts', result.receiptId),
      po = find('purchase_orders', f.sourceId),
      input = ActionInputSchemas['purchase.receive'].parse(f.input);
    if (
      !receipt ||
      !po ||
      !matches(receipt, {
        _id: f.identities.receiptId,
        purchaseOrderId: po._id,
        supplier: po.supplier,
        warehouse: po.warehouse,
        currency: po.currency,
        operationId: op._id,
        postedAt: op.acceptedAt,
      })
    )
      throw new SeedConflict('Receipt source or snapshot linkage differs.');
    const sourceLines = po.lines as Document[],
      actualLines = receipt.lines as Document[];
    if (actualLines.length !== input.lines.length) throw new SeedConflict('Receipt lines differ.');
    let ordinal = 0;
    input.lines.forEach((l, i) => {
      const original = sourceLines.find((r) => matches(r.lineId, l.purchaseOrderLineId));
      const actual = actualLines[i];
      if (
        !original ||
        !matches(actual, {
          lineId: f.identities.lineIds[i],
          purchaseOrderLineId: original.lineId,
          product: original.product,
          unitCostMinor: original.unitCostMinor,
          received: l.received,
        })
      )
        throw new SeedConflict('Receipt commercial snapshot differs.');
      for (const p of l.placements) {
        const placements = actual!.placements as Document[];
        if (
          !placements.some((a) =>
            matches(a, {
              placementId: f.identities.contributionIds[ordinal],
              bin: { binId: p.bin.binId },
              quantity: p.quantity,
            }),
          )
        )
          throw new SeedConflict('Receipt placement differs.');
        ordinal++;
      }
    });
  }
  if (f.action === 'sales.ship') {
    const shipment = find('shipments', result.shipmentId),
      so = find('sales_orders', f.sourceId);
    if (
      !shipment ||
      !so ||
      !matches(shipment, {
        _id: f.identities.shipmentId,
        salesOrderId: so._id,
        customer: so.customer,
        shippingAddress: so.shippingAddress,
        warehouse: so.warehouse,
        currency: so.currency,
        postedAt: op.acceptedAt,
        trackingReference: ActionInputSchemas['sales.ship'].parse(f.input).trackingReference,
      })
    )
      throw new SeedConflict('Shipment snapshots differ.');
    const sourceLines = so.lines as Document[];
    if (
      !matches(
        shipment.lines,
        sourceLines.map((l, i) => ({
          lineId: f.identities.lineIds[i],
          salesOrderLineId: l.lineId,
          product: l.product,
          quantity: l.quantity,
          unitPriceMinor: l.unitPriceMinor,
        })),
      )
    )
      throw new SeedConflict('Shipment commercial lines differ.');
  }
}
function assertStockHistory(rows: SampleRecords) {
  const reservations = rows.get('reservations') ?? [];
  const balances = rows.get('stock_balances') ?? [];
  for (const movement of rows.get('stock_movements') ?? []) {
    const b = balances.find((r) => matches(r._id, movement.balanceId));
    const product = movement.product as Document,
      warehouse = movement.warehouse as Document,
      bin = movement.bin as Document;
    if (
      !b ||
      !matches(b, {
        productId: product.productId,
        warehouseId: warehouse.warehouseId,
        binId: bin.binId,
      }) ||
      !rows.get('posting_operations')?.some((op) => matches(op._id, movement.operationId))
    )
      throw new SeedConflict('Physical history has a missing balance or accepted operation.');
    const source = movement.source as Document;
    const kind: Record<string, string> = {
      receipt: 'receipts',
      shipment: 'shipments',
      transfer: 'transfers',
      stockCount: 'stock_counts',
    };
    const record =
      source.type === 'opening'
        ? rows.get('posting_operations')?.find((r) => matches(r._id, source.id))
        : rows.get(kind[String(source.type)] ?? '')?.find((r) => matches(r._id, source.id));
    const lines = (
      source.type === 'opening' ? (record?.opening as Document | undefined)?.lines : record?.lines
    ) as Document[] | undefined;
    const line = lines?.find((l) => matches(l.lineId, movement.sourceLineId));
    if (!line || !matches(line.product, movement.product))
      throw new SeedConflict('Movement source line or recorded product snapshot differs.');
    let contribution: Document | undefined;
    let quantity: unknown;
    if (source.type === 'opening') {
      contribution = line;
      quantity = line.quantity;
    } else if (source.type === 'stockCount') {
      contribution = line;
      quantity = line.variance;
    } else {
      const field =
        source.type === 'receipt'
          ? 'placements'
          : source.type === 'shipment'
            ? 'allocations'
            : movement.leg === 'dispatch'
              ? 'sourceAllocations'
              : 'destinationPlacements';
      const contributions = line[field] as Document[] | undefined;
      contribution = contributions?.find((c) =>
        matches(c.placementId ?? c.allocationId, movement.contributionId),
      );
      quantity = contribution?.quantity;
    }
    if (!contribution || quantity === undefined || quantity === null)
      throw new SeedConflict('Movement contribution is missing.');
    const signed =
      BigInt(String(quantity)) *
      (movement.leg === 'shipment' || movement.leg === 'dispatch' ? -1n : 1n);
    if (
      !matches(movement.quantityDelta, signed.toString()) ||
      (['opening', 'adjustment'].includes(String(movement.leg)) &&
        !matches(movement.contributionId, line.lineId))
    )
      throw new SeedConflict('Movement quantity or source contribution identity differs.');
  }
  for (const hold of reservations) {
    const source = rows.get('sales_orders')?.find((r) => matches(r._id, hold.salesOrderId));
    const allocations = source?.allocations as Document[] | undefined;
    if (
      !balances.some((b) =>
        matches(b, {
          _id: hold.balanceId,
          productId: hold.productId,
          warehouseId: hold.warehouseId,
          binId: hold.binId,
        }),
      ) ||
      !allocations?.some((a) =>
        matches(a, {
          allocationId: hold.allocationId,
          reservationId: hold._id,
          salesOrderLineId: hold.salesOrderLineId,
          productId: hold.productId,
          balanceId: hold.balanceId,
          quantity: hold.quantity,
        }),
      )
    )
      throw new SeedConflict('Recorded reservation ownership is incomplete.');
  }
  for (const b of rows.get('stock_balances') ?? []) {
    const movements = (rows.get('stock_movements') ?? []).filter((r) =>
      matches(r.balanceId, b._id),
    );
    const holds = reservations.filter((r) => r.status === 'active' && matches(r.balanceId, b._id));
    const sum = (rs: Document[], field: string) =>
      rs.reduce((n, r) => n + BigInt(String(r[field])), 0n);
    if (
      sum(movements, 'quantityDelta') !== BigInt(String(b.onHand)) ||
      sum(holds, 'quantity') !== BigInt(String(b.reserved))
    )
      throw new SeedConflict('Physical history or commitments do not reconcile.');
    for (const hold of holds) {
      const source = rows.get('sales_orders')?.find((r) => matches(r._id, hold.salesOrderId));
      const allocations = source?.allocations as Document[] | undefined;
      if (
        !allocations?.some((a) =>
          matches(a, {
            allocationId: hold.allocationId,
            reservationId: hold._id,
            balanceId: b._id,
            quantity: hold.quantity,
          }),
        )
      )
        throw new SeedConflict('Reservation ownership does not reconcile.');
    }
  }
}
export async function inspectSeed(client: MongoClient, db: Db, m: DemoManifest) {
  const result = await runCoreTransaction(
    client,
    async (session, remaining) => {
      const records = await readSampleRecords(db, m, session, remaining);
      const analysis = analyzeRecords(m, records);
      const baseline = analysis.state === 'complete' ? reconcileBaseline(m, records) : [];
      if (analysis.state === 'complete' && !hasApprovedPublicContent(m, records))
        baseline.push('Unapproved public sample content.');
      const readIssues =
        analysis.state === 'complete' && baseline.length === 0
          ? await reconcileReadOracles(
              { client, db, now: Date.now },
              m,
              records.get('workspaces')![0] as Workspace,
              session,
              remaining,
            )
          : [];
      return { analysis, records, baseline: [...baseline, ...readIssues] };
    },
    { kind: 'read' },
  );
  if (result.status === 'committed') return result.value;
  if (result.error instanceof SeedConflict) throw result.error;
  throw new SeedConflict('Sample state is unresolved; preserve all existing data.');
}

// Independent D32 section 13 literals. These are not calculated by the posting engine.
const BALANCES = [
  [1, 'srt-a01', 9, 0, 5],
  [1, 'srt-a02', 20, 0, 2],
  [2, 'amd-a01', 6, 0, 4],
  [2, 'srt-a01', 45, 0, 3],
  [3, 'amd-a01', 12, 0, 2],
  [3, 'amd-a02', 8, 0, 2],
  [3, 'srt-a01', 25, 10, 3],
  [3, 'srt-a02', 7, 0, 3],
  [4, 'amd-a02', 6, 0, 2],
  [4, 'srt-a02', 20, 6, 3],
  [5, 'amd-b01', 2, 0, 3],
  [5, 'srt-b01', 10, 2, 3],
  [6, 'amd-a01', 10, 0, 4],
  [6, 'srt-a01', 25, 0, 3],
  [7, 'amd-a02', 7, 0, 2],
  [7, 'srt-a02', 18, 0, 4],
  [8, 'amd-b01', 12, 0, 4],
  [8, 'srt-b01', 12, 0, 2],
  [9, 'amd-b01', 2, 0, 2],
  [9, 'srt-b01', 6, 0, 2],
  [10, 'amd-b01', 1, 0, 2],
  [10, 'srt-b01', 8, 0, 2],
  [11, 'amd-b01', 0, 0, 2],
] as const;
const COUNTS: Record<string, number> = {
  workspaces: 1,
  products: 12,
  suppliers: 3,
  customers: 4,
  warehouses: 2,
  bins: 7,
  purchase_orders: 7,
  receipts: 4,
  sales_orders: 8,
  reservations: 7,
  shipments: 2,
  sales_order_events: 22,
  transfers: 4,
  stock_counts: 8,
  stock_balances: 23,
  stock_movements: 30,
  posting_operations: 34,
};
export function reconcileBaseline(m: DemoManifest, rows: SampleRecords): string[] {
  const issues: string[] = [];
  for (const [k, n] of Object.entries(COUNTS))
    if (rows.get(k)?.length !== n) issues.push(`${k}: baseline count differs.`);
  const identity = (kind: string, key: string) => m.records.get(`${kind}:${key}`)?.id;
  const find = (kind: string, id: unknown) => rows.get(kind)?.find((r) => matches(r._id, id));
  for (const f of m.operations) {
    const op = find('posting_operations', f.operationId);
    if (op) assertOriginalCommand(m, f, op, rows);
  }
  for (const [i, received, closed] of [
    [1, 60, 40],
    [2, 5, 0],
    [3, 0, 0],
    [4, 0, 0],
    [5, 0, 0],
    [6, 8, 0],
    [7, 0, 0],
  ] as const) {
    const po = find(
      'purchase_orders',
      identity('purchase_orders', `po.po${String(i).padStart(2, '0')}`),
    );
    if (!po || !matches(po.lines, [{ received, closedRemainder: closed }]))
      issues.push(`po${i}: receipt/remainder quantities differ.`);
  }
  for (const [p, b, h, r, revision] of BALANCES) {
    const key = `balance.p${String(p).padStart(2, '0')}-${b}`,
      actual = rows
        .get('stock_balances')
        ?.find((x) => matches(x._id, identity('stock_balances', key)));
    if (
      !actual ||
      !matches(actual, {
        productId: identity('products', `product.p${String(p).padStart(2, '0')}`),
        warehouseId: identity('warehouses', `warehouse.${b.slice(0, 3)}`),
        binId: identity('bins', `bin.${b}`),
        onHand: h,
        reserved: r,
        revision,
      })
    )
      issues.push(`${key}: baseline quantities or freshness differ.`);
    if (actual) {
      const first =
        m.operations[p === 1 ? 2 : p === 3 && b === 'amd-a02' ? 29 : p === 11 ? 33 : 0]!;
      const accepted = find('posting_operations', first.operationId);
      if (
        !accepted ||
        !matches(actual.firstUse, {
          operationId: first.operationId,
          action: first.action,
          at: accepted.acceptedAt,
        })
      )
        throw new SeedConflict('Balance first-use provenance differs.');
    }
  }
  const states: { kind: string; prefix: string; values: [string, number][] }[] = [
    {
      kind: 'purchase_orders',
      prefix: 'po.po',
      values: [
        ['closed', 4],
        ['partiallyReceived', 3],
        ['issued', 2],
        ['draft', 1],
        ['cancelled', 3],
        ['received', 4],
        ['cancelled', 2],
      ],
    },
    {
      kind: 'sales_orders',
      prefix: 'so.so',
      values: [
        ['shipped', 4],
        ['confirmed', 2],
        ['picked', 3],
        ['draft', 1],
        ['cancelled', 3],
        ['cancelled', 4],
        ['shipped', 4],
        ['draft', 1],
      ],
    },
    {
      kind: 'transfers',
      prefix: 'transfer.tr',
      values: [
        ['received', 3],
        ['inTransit', 2],
        ['draft', 1],
        ['cancelled', 2],
      ],
    },
    {
      kind: 'stock_counts',
      prefix: 'count.ct',
      values: [
        ['posted', 4],
        ['posted', 4],
        ['reviewed', 3],
        ['draft', 1],
        ['reviewed', 3],
        ['reviewed', 3],
        ['cancelled', 2],
        ['posted', 4],
      ],
    },
  ];
  for (const { kind, prefix, values } of states)
    values.forEach(([status, revision], i) => {
      const key = `${prefix}${String(i + 1).padStart(2, '0')}`,
        actual = rows.get(kind)?.find((x) => matches(x._id, identity(kind, key)));
      if (!matches(actual, { status, revision })) issues.push(`${key}: lifecycle differs.`);
    });
  for (const r of rows.get('products') ?? []) {
    const key = (r.seed as { entityKey?: string } | null)?.entityKey;
    if (!key) continue;
    const n = Number(key.slice(-2));
    if (!matches(r, { revision: n === 1 ? 3 : 2, unitLocked: n !== 12 }))
      issues.push(`${key}: unit lock or revision differs.`);
  }
  const movementTypes: Record<string, number> = {
    opening: 19,
    purchaseReceipt: 5,
    salesShipment: 2,
    transferDispatch: 2,
    transferReceipt: 1,
    countAdjustment: 1,
  };
  for (const [t, n] of Object.entries(movementTypes))
    if (rows.get('stock_movements')?.filter((r) => r.type === t).length !== n)
      issues.push(`${t}: movement count differs.`);
  const reservations = rows.get('reservations') ?? [];
  for (const [s, n] of [
    ['active', 3],
    ['consumed', 2],
    ['released', 2],
  ] as const)
    if (reservations.filter((r) => r.status === s).length !== n)
      issues.push(`${s}: reservation count differs.`);
  assertStockHistory(rows);
  const root = rows.get('workspaces')?.[0];
  if (
    !matches(root, {
      revision: 1,
      planRevision: 1,
      lastPlanChange: null,
      currencyLock: {
        operationId: m.operations[0]!.operationId,
        source: { id: m.operations[0]!.operationId, type: 'opening' },
      },
    })
  )
    issues.push('workspace: lock or settings baseline differs.');
  return issues;
}
