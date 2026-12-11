import { createHash } from 'node:crypto';
import { BSON, ObjectId, type Db, type Document } from 'mongodb';
import { isDeepStrictEqual } from 'node:util';
import { DATABASE_DEFINITIONS } from '../../../infrastructure/database/manifest.js';
import type { OperatorTarget } from '../../../infrastructure/database/target.js';
import { TEST_RUN_COLLECTION } from '../../../infrastructure/database/target.js';
import { setupVerifiedSchema } from '../setupDatabase.js';
import { BUSINESS_COLLECTIONS, LIMITS, RecoveryConflict } from './schema.js';
import type { Job } from './native.js';
import { observeProductBlockers } from '../../../modules/products/productArchive.js';
import { observeContactBlockers } from '../../../modules/contacts/contactArchive.js';
import {
  observeBinBlockers,
  observeWarehouseBlockers,
} from '../../../modules/warehouses/locationArchive.js';
import type { ContactRecord } from '../../../modules/contacts/contactRepository.js';
import type {
  WarehouseRecord,
  BinRecord,
} from '../../../modules/warehouses/warehouseRepository.js';

/** CanonicalDigestV1: lossless Extended JSON, recursive object sorting, length framing. */
function sorted(value: unknown): string {
  if (Array.isArray(value)) return '[' + value.map(sorted).join(',') + ']';
  if (value !== null && typeof value === 'object')
    return (
      '{' +
      Object.entries(value)
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .map(([key, v]) => JSON.stringify(key) + ':' + sorted(v))
        .join(',') +
      '}'
    );
  const encoded = JSON.stringify(value);
  requireInvariant(encoded !== undefined);
  return encoded;
}
export function canonical(document: Document) {
  return Buffer.from(sorted(BSON.EJSON.serialize(document, { relaxed: false })));
}
function frame(hash: ReturnType<typeof createHash>, document: Document) {
  const data = canonical(document),
    length = Buffer.alloc(8);
  length.writeBigUInt64BE(BigInt(data.length));
  hash.update(length);
  hash.update(data);
}
function requireInvariant(value: unknown): asserts value {
  if (!value)
    throw new RecoveryConflict('Stored recovery invariant failed; preserve source and target');
}
const id = (value: unknown): string => {
  requireInvariant(value instanceof ObjectId);
  return value.toHexString();
};
const number = (value: unknown): bigint => {
  requireInvariant(BSON.Long.isLong(value));
  return value.toBigInt();
};
const object = (value: unknown): Document => {
  requireInvariant(value !== null && typeof value === 'object' && !Array.isArray(value));
  return value as Document;
};
const rows = (value: unknown): Document[] => {
  requireInvariant(Array.isArray(value));
  return value.map(object);
};
const equal = (a: unknown, b: unknown) => isDeepStrictEqual(a, b);

/** No repair, transaction, credential change or publication. Caller owns the external freeze. */
export async function reconcile(db: Db, target: OperatorTarget, job: Job) {
  await setupVerifiedSchema(db, 'verify', job.remaining);
  const names = await db
    .listCollections({}, { nameOnly: true, timeoutMS: job.remaining() })
    .toArray();
  requireInvariant(
    names.every((n) =>
      [
        ...BUSINESS_COLLECTIONS,
        'sessions',
        ...(target.environment === 'test' ? [TEST_RUN_COLLECTION] : []),
      ].includes(n.name),
    ),
  );
  const options = () => ({
    timeoutMS: job.remaining(),
    readConcern: { level: 'majority' as const },
    readPreference: 'primary' as const,
    promoteLongs: false,
    timeoutMode: 'iteration' as const,
  });
  const collection = (name: string) => db.collection(name, { promoteLongs: false });
  async function get(name: string, identity: unknown, workspace?: unknown): Promise<Document> {
    const row = await collection(name).findOne(
      {
        _id: new ObjectId(id(identity)),
        ...(workspace ? { workspaceId: new ObjectId(id(workspace)) } : {}),
      },
      { ...options(), promoteValues: false },
    );
    requireInvariant(row);
    return row;
  }
  async function scan(name: string, consume: (row: Document) => Promise<void>) {
    const cursor = collection(name)
      .find({}, { ...options(), batchSize: 100, promoteValues: false })
      .sort({ _id: 1 });
    try {
      for await (const row of cursor) {
        job.remaining();
        requireInvariant(BSON.calculateObjectSize(row) <= LIMITS.document);
        await consume(row);
      }
    } finally {
      await cursor.close();
    }
  }
  async function matching(name: string, filter: Document): Promise<Document[]> {
    // All source contribution arrays are model-bounded; reject rather than truncate.
    const cursor = collection(name)
      .find(filter, { ...options(), batchSize: 100, promoteValues: false })
      .limit(10001);
    try {
      const result = await cursor.toArray();
      requireInvariant(result.length <= 10000);
      return result;
    } finally {
      await cursor.close();
    }
  }
  const sourceNames: Record<string, string> = {
    purchaseOrder: 'purchase_orders',
    receipt: 'receipts',
    salesOrder: 'sales_orders',
    shipment: 'shipments',
    transfer: 'transfers',
    stockCount: 'stock_counts',
    opening: 'posting_operations',
  };
  async function accepted(identity: unknown, workspace: unknown, action?: string) {
    const op = await get('posting_operations', identity, workspace);
    requireInvariant(op.status === 'accepted' && (!action || op.action === action));
    return op;
  }
  async function product(snapshot: unknown, workspace: unknown) {
    const s = object(snapshot),
      p = await get('products', s.productId, workspace);
    requireInvariant(s.sku === p.sku && s.unit === p.unit && p.unitLocked === true);
    requireInvariant(number(s.productRevision) <= number(p.revision));
  }
  async function references(value: unknown, workspace: unknown): Promise<void> {
    if (Array.isArray(value)) {
      for (const item of value) await references(item, workspace);
      return;
    }
    if (!value || typeof value !== 'object' || Object.getPrototypeOf(value) !== Object.prototype)
      return;
    const record = value as Document;
    for (const [field, name] of [
      ['productId', 'products'],
      ['warehouseId', 'warehouses'],
      ['binId', 'bins'],
      ['balanceId', 'stock_balances'],
    ] as const)
      if (record[field]) await get(name, record[field], workspace);
    if (record.productId && record.sku) {
      const current = await get('products', record.productId, workspace);
      requireInvariant(
        current.sku === record.sku && current.unit === record.unit && current.unitLocked === true,
      );
    }
    if (record.binId && record.warehouseId) {
      const bin = await get('bins', record.binId, workspace);
      requireInvariant(id(bin.warehouseId) === id(record.warehouseId));
    }
    if (record.kind === 'owner' && record.userId) await get('users', record.userId, workspace);
    for (const [key, item] of Object.entries(record)) {
      if ((key === 'supplier' || key === 'customer') && item)
        await get(key === 'supplier' ? 'suppliers' : 'customers', object(item).partyId, workspace);
      await references(item, workspace);
    }
  }
  async function location(warehouse: unknown, bin: unknown, workspace: unknown) {
    const w = object(warehouse),
      b = object(bin);
    const currentW = await get('warehouses', w.warehouseId, workspace),
      currentB = await get('bins', b.binId, workspace);
    requireInvariant(
      id(b.warehouseId) === id(w.warehouseId) &&
        id(currentB.warehouseId) === id(w.warehouseId) &&
        b.code === currentB.code &&
        w.code === currentW.code,
    );
  }
  async function effect(
    op: Document,
    contribution: Document,
    line: Document,
    leg: string,
    quantity: bigint,
    bin: Document,
    balance: unknown,
    warehouse: Document,
    contributionId: unknown,
  ) {
    const found = await matching('stock_movements', {
      workspaceId: op.workspaceId,
      operationId: op._id,
      sourceLineId: line.lineId,
      contributionId,
      leg,
    });
    requireInvariant(found.length === (quantity === 0n ? 0 : 1));
    if (quantity === 0n) return;
    const m = found[0]!;
    const source = object(m.source),
      result = object(op.result);
    const matchingSource =
      op.action === 'purchase.receive'
        ? source.type === 'receipt' && id(source.id) === id(result.receiptId)
        : op.action === 'sales.ship'
          ? source.type === 'shipment' && id(source.id) === id(result.shipmentId)
          : equal(source, op.source);
    requireInvariant(
      number(m.quantityDelta) === quantity &&
        equal(m.product, line.product) &&
        equal(m.bin, bin) &&
        equal(m.warehouse, warehouse) &&
        id(m.balanceId) === id(balance) &&
        matchingSource &&
        equal(m.postedAt, op.acceptedAt),
    );
    requireInvariant((result.movementIds as ObjectId[]).some((value) => id(value) === id(m._id)));
    void contribution;
  }
  const baseline: Record<string, { count: number; sha256: string }> = {};
  const userDigest = createHash('sha256'),
    workspaceDigest = createHash('sha256');
  for (const definition of DATABASE_DEFINITIONS.filter((d) => d.name !== 'sessions')) {
    requireInvariant(
      (await collection(definition.name).countDocuments(
        { $nor: [definition.validator!] },
        options(),
      )) === 0,
    );
    const digest = createHash('sha256');
    let count = 0;
    await scan(definition.name, async (row) => {
      frame(digest, row);
      count++;
      requireInvariant(Number.isSafeInteger(count));
      if (definition.name === 'users') {
        const normalized = { ...row };
        if (id(row._id) === target.ownerUserId)
          for (const key of [
            'passwordHash',
            'authVersion',
            'eligibilityRevision',
            'updatedAt',
            'updatedBy',
          ])
            delete normalized[key];
        frame(userDigest, normalized);
      }
      if (definition.name === 'workspaces') {
        const normalized = { ...row };
        if (id(row._id) === target.privateWorkspaceId) delete normalized.eligibilityRevision;
        frame(workspaceDigest, normalized);
      } else if (definition.name !== 'sessions') {
        const w = await get('workspaces', row.workspaceId);
        requireInvariant([target.privateWorkspaceId, target.demoWorkspaceId].includes(id(w._id)));
        if (definition.name === 'users')
          requireInvariant(w.kind === 'private' && id(row._id) === target.ownerUserId);
        await references(row, row.workspaceId);
      }
    });
    baseline[definition.name] = { count, sha256: digest.digest('hex') };
  }
  const owner = await get('users', new ObjectId(target.ownerUserId)),
    workspace = await get('workspaces', new ObjectId(target.privateWorkspaceId));
  requireInvariant(
    workspace.kind === 'private' && id(owner.workspaceId) === target.privateWorkspaceId,
  );
  if (target.demoWorkspaceId)
    requireInvariant(
      (await get('workspaces', new ObjectId(target.demoWorkspaceId))).kind === 'demo',
    );
  await scan('workspaces', async (w) => {
    await references(w, w._id);
    requireInvariant([target.privateWorkspaceId, target.demoWorkspaceId].includes(id(w._id)));
    const active = await collection('warehouses').countDocuments(
      { workspaceId: w._id, status: 'active' },
      options(),
    );
    requireInvariant(active <= (w.plan === 'pro' ? 3 : 1));
    if (w.plan === 'starter')
      requireInvariant(
        (await collection('transfers').countDocuments(
          { workspaceId: w._id, status: { $in: ['draft', 'inTransit'] } },
          options(),
        )) === 0,
      );
    if (w.currencyLock) {
      const lock = object(w.currencyLock),
        op = await accepted(lock.operationId, w._id);
      requireInvariant(equal(lock.source, op.source) && equal(lock.at, op.acceptedAt));
      requireInvariant(
        [
          'opening.post',
          'purchase.issue',
          'sales.confirm',
          'transfer.dispatch',
          'count.post',
        ].includes(op.action as string),
      );
    } else
      requireInvariant(
        (await collection('posting_operations').countDocuments(
          {
            workspaceId: w._id,
            action: {
              $in: [
                'opening.post',
                'purchase.issue',
                'sales.confirm',
                'transfer.dispatch',
                'count.post',
              ],
            },
          },
          options(),
        )) === 0,
      );
  });
  await scan('bins', async (b) => {
    const w = await get('warehouses', b.warehouseId, b.workspaceId);
    if (b.status === 'active') requireInvariant(w.status === 'active');
  });
  await scan('stock_balances', async (b) => {
    await get('products', b.productId, b.workspaceId);
    const bin = await get('bins', b.binId, b.workspaceId);
    requireInvariant(id(bin.warehouseId) === id(b.warehouseId));
    await get('warehouses', b.warehouseId, b.workspaceId);
    let h = 0n,
      r = 0n;
    const movements = collection('stock_movements').find(
      { workspaceId: b.workspaceId, balanceId: b._id },
      options(),
    );
    try {
      for await (const m of movements) {
        job.remaining();
        h += number(m.quantityDelta);
        requireInvariant(
          id(object(m.product).productId) === id(b.productId) &&
            id(object(m.bin).binId) === id(b.binId),
        );
      }
    } finally {
      await movements.close();
    }
    const reservations = collection('reservations').find(
      { workspaceId: b.workspaceId, balanceId: b._id, status: 'active' },
      options(),
    );
    try {
      for await (const row of reservations) {
        job.remaining();
        r += number(row.quantity);
      }
    } finally {
      await reservations.close();
    }
    requireInvariant(h === number(b.onHand) && r === number(b.reserved) && h >= r && r >= 0n);
    if (b.firstUse) {
      const first = object(b.firstUse),
        op = await accepted(first.operationId, b.workspaceId);
      requireInvariant(first.action === op.action && equal(first.at, op.acceptedAt));
      if (first.action === 'count.post') {
        const count = await get('stock_counts', object(op.source).id, b.workspaceId);
        requireInvariant(
          rows(count.lines).some((l) => id(object(l.snapshot).balanceId) === id(b._id)),
        );
      } else if (first.action === 'sales.confirm') {
        const effects = await matching('reservations', {
          workspaceId: b.workspaceId,
          confirmationOperationId: op._id,
          balanceId: b._id,
        });
        requireInvariant(effects.length > 0);
      } else
        requireInvariant(
          (await collection('stock_movements').countDocuments(
            { workspaceId: b.workspaceId, operationId: op._id, balanceId: b._id },
            options(),
          )) > 0,
        );
    } else
      requireInvariant(
        h === 0n &&
          r === 0n &&
          (await collection('stock_movements').countDocuments(
            { workspaceId: b.workspaceId, balanceId: b._id },
            options(),
          )) === 0 &&
          (await collection('reservations').countDocuments(
            { workspaceId: b.workspaceId, balanceId: b._id },
            options(),
          )) === 0,
      );
    if (bin.status === 'archived') requireInvariant(h === 0n && r === 0n);
  });
  await scan('reservations', async (r) => {
    const so = await get('sales_orders', r.salesOrderId, r.workspaceId),
      balance = await get('stock_balances', r.balanceId, r.workspaceId);
    const line = rows(so.lines).find((l) => id(l.lineId) === id(r.salesOrderLineId)),
      allocation = rows(so.allocations).find((a) => id(a.allocationId) === id(r.allocationId));
    requireInvariant(
      line &&
        allocation &&
        id(allocation.reservationId) === id(r._id) &&
        id(allocation.balanceId) === id(r.balanceId) &&
        number(allocation.quantity) === number(r.quantity) &&
        id(object(line.product).productId) === id(r.productId) &&
        id(balance.productId) === id(r.productId) &&
        id(balance.binId) === id(r.binId) &&
        id(balance.warehouseId) === id(r.warehouseId) &&
        id(r.warehouseId) === id(object(so.warehouse).warehouseId) &&
        id(object(allocation.bin).binId) === id(r.binId),
    );
    const confirm = await accepted(r.confirmationOperationId, r.workspaceId, 'sales.confirm');
    requireInvariant(id(object(confirm.source).id) === id(so._id));
    requireInvariant(
      (object(confirm.result).reservationIds as ObjectId[]).some((v) => id(v) === id(r._id)),
    );
    requireInvariant(
      (r.status === 'active' && ['confirmed', 'picked'].includes(so.status as string)) ||
        (r.status === 'consumed' && so.status === 'shipped') ||
        (r.status === 'released' && so.status === 'cancelled'),
    );
    if (r.status !== 'active') {
      const terminal = object(r.terminal),
        op = await accepted(
          terminal.operationId,
          r.workspaceId,
          r.status === 'consumed' ? 'sales.ship' : 'sales.cancel',
        );
      requireInvariant(id(object(op.source).id) === id(so._id));
      requireInvariant(equal(terminal.at, op.acceptedAt));
      requireInvariant(
        (object(op.result).reservationIds as ObjectId[]).some((v) => id(v) === id(r._id)),
      );
    }
  });
  await scan('purchase_orders', async (po) => {
    for (const [field, action] of [
      ['issued', 'purchase.issue'],
      ['cancelled', 'purchase.cancel'],
    ] as const)
      if (po[field]) {
        const op = await accepted(object(po[field]).operationId, po.workspaceId, action);
        requireInvariant(id(object(op.source).id) === id(po._id));
      }
    if (po.closure) {
      const op = await accepted(
        object(object(po.closure).action).operationId,
        po.workspaceId,
        'purchase.close',
      );
      requireInvariant(id(object(op.source).id) === id(po._id));
    }
    await get('suppliers', object(po.supplier).partyId, po.workspaceId);
    await get('warehouses', object(po.warehouse).warehouseId, po.workspaceId);
    const receipts = await matching('receipts', {
      workspaceId: po.workspaceId,
      purchaseOrderId: po._id,
    });
    let totalReceived = 0n,
      totalClosed = 0n,
      totalRemaining = 0n;
    for (const line of rows(po.lines)) {
      const ordered = number(line.ordered),
        received = number(line.received),
        closed = number(line.closedRemainder);
      requireInvariant(
        ordered >= received + closed &&
          received >= 0n &&
          closed >= 0n &&
          number(line.lineAmountMinor) === ordered * number(line.unitCostMinor),
      );
      let sum = 0n;
      for (const receipt of receipts)
        for (const l of rows(receipt.lines))
          if (id(l.purchaseOrderLineId) === id(line.lineId)) {
            sum += number(l.received);
            requireInvariant(
              equal(l.product, line.product) && equal(l.unitCostMinor, line.unitCostMinor),
            );
          }
      requireInvariant(sum === received);
      totalReceived += received;
      totalClosed += closed;
      totalRemaining += ordered - received - closed;
      if (['draft', 'cancelled'].includes(po.status as string))
        requireInvariant(received === 0n && closed === 0n);
      if (['received', 'closed'].includes(po.status as string))
        requireInvariant(ordered === received + closed);
    }
    if (po.status === 'issued')
      requireInvariant(totalReceived === 0n && totalClosed === 0n && totalRemaining > 0n);
    if (po.status === 'partiallyReceived')
      requireInvariant(totalReceived > 0n && totalClosed === 0n && totalRemaining > 0n);
    if (po.status === 'received')
      requireInvariant(totalReceived > 0n && totalClosed === 0n && totalRemaining === 0n);
    if (po.status === 'closed')
      requireInvariant(
        totalReceived > 0n && totalClosed > 0n && totalRemaining === 0n && po.closure,
      );
  });
  await scan('receipts', async (receipt) => {
    const po = await get('purchase_orders', receipt.purchaseOrderId, receipt.workspaceId),
      op = await accepted(receipt.operationId, receipt.workspaceId, 'purchase.receive');
    requireInvariant(
      id(object(op.source).id) === id(po._id) &&
        id(object(op.result).receiptId) === id(receipt._id) &&
        equal(po.currency, receipt.currency) &&
        equal(po.supplier, receipt.supplier) &&
        equal(po.warehouse, receipt.warehouse),
    );
    for (const line of rows(receipt.lines)) {
      let sum = 0n;
      for (const placement of rows(line.placements)) {
        sum += number(placement.quantity);
        await effect(
          op,
          placement,
          line,
          'receipt',
          number(placement.quantity),
          object(placement.bin),
          placement.balanceId,
          object(receipt.warehouse),
          placement.placementId,
        );
      }
      requireInvariant(sum === number(line.received));
    }
  });
  await scan('sales_orders', async (so) => {
    if (so.cancellation) {
      const op = await accepted(
        object(object(so.cancellation).action).operationId,
        so.workspaceId,
        'sales.cancel',
      );
      requireInvariant(id(object(op.source).id) === id(so._id));
    }
    await get('customers', object(so.customer).partyId, so.workspaceId);
    await get('warehouses', object(so.warehouse).warehouseId, so.workspaceId);
    for (const line of rows(so.lines)) {
      requireInvariant(
        number(line.lineAmountMinor) === number(line.quantity) * number(line.unitPriceMinor),
      );
      if (so.confirmed)
        requireInvariant(
          rows(so.allocations)
            .filter((a) => id(a.salesOrderLineId) === id(line.lineId))
            .reduce((sum, a) => sum + number(a.quantity), 0n) === number(line.quantity),
        );
    }
    if (so.status === 'shipped') {
      const shipment = await get('shipments', so.shipmentId, so.workspaceId);
      requireInvariant(id(shipment.salesOrderId) === id(so._id));
    }
    for (const a of rows(so.allocations)) {
      const r = await get('reservations', a.reservationId, so.workspaceId);
      requireInvariant(
        id(r.salesOrderId) === id(so._id) &&
          id(r.allocationId) === id(a.allocationId) &&
          id(r.salesOrderLineId) === id(a.salesOrderLineId) &&
          number(r.quantity) === number(a.quantity),
      );
    }
    if (!so.confirmed) requireInvariant(rows(so.allocations).length === 0);
    for (const stamp of ['confirmed', 'picked', 'shipped'])
      if (so[stamp]) {
        const s = object(so[stamp]),
          action = (
            { confirmed: 'sales.confirm', picked: 'sales.pick', shipped: 'sales.ship' } as Record<
              string,
              string
            >
          )[stamp]!;
        const op = await accepted(s.operationId, so.workspaceId, action);
        requireInvariant(id(object(op.source).id) === id(so._id));
        requireInvariant(object(op.result).salesOrderEventId);
        await get('sales_order_events', object(op.result).salesOrderEventId, so.workspaceId);
      }
  });
  await scan('shipments', async (shipment) => {
    const so = await get('sales_orders', shipment.salesOrderId, shipment.workspaceId),
      op = await accepted(shipment.operationId, shipment.workspaceId, 'sales.ship');
    requireInvariant(
      so.status === 'shipped' &&
        id(so.shipmentId) === id(shipment._id) &&
        id(object(op.result).shipmentId) === id(shipment._id) &&
        equal(so.currency, shipment.currency) &&
        equal(so.customer, shipment.customer) &&
        equal(so.warehouse, shipment.warehouse),
    );
    requireInvariant(rows(shipment.lines).length === rows(so.lines).length);
    for (const line of rows(shipment.lines)) {
      const original = rows(so.lines).find((l) => id(l.lineId) === id(line.salesOrderLineId));
      requireInvariant(
        original &&
          equal(original.product, line.product) &&
          equal(original.unitPriceMinor, line.unitPriceMinor) &&
          number(original.quantity) === number(line.quantity),
      );
      let sum = 0n;
      for (const allocation of rows(line.allocations)) {
        const reservation = await get(
          'reservations',
          allocation.reservationId,
          shipment.workspaceId,
        );
        requireInvariant(
          reservation.status === 'consumed' &&
            id(reservation.salesOrderId) === id(so._id) &&
            id(reservation.allocationId) === id(allocation.allocationId),
        );
        sum += number(allocation.quantity);
        await effect(
          op,
          allocation,
          line,
          'shipment',
          -number(allocation.quantity),
          object(allocation.bin),
          allocation.balanceId,
          object(shipment.warehouse),
          allocation.allocationId,
        );
      }
      requireInvariant(sum === number(line.quantity));
    }
  });
  await scan('transfers', async (tr) => {
    for (const [field, action] of [
      ['dispatch', 'transfer.dispatch'],
      ['receipt', 'transfer.receive'],
      ['cancellation', 'transfer.cancel'],
    ] as const)
      if (tr[field]) {
        const op = await accepted(object(tr[field]).operationId, tr.workspaceId, action);
        requireInvariant(id(object(op.source).id) === id(tr._id));
      }
    const source = object(tr.sourceWarehouse),
      destination = object(tr.destinationWarehouse);
    requireInvariant(id(source.warehouseId) !== id(destination.warehouseId));
    await get('warehouses', source.warehouseId, tr.workspaceId);
    await get('warehouses', destination.warehouseId, tr.workspaceId);
    for (const line of rows(tr.lines)) {
      const allocations = rows(line.sourceAllocations),
        placements = rows(line.destinationPlacements);
      requireInvariant(
        allocations.reduce((sum, a) => sum + number(a.quantity), 0n) === number(line.quantity),
      );
      if (tr.dispatch) {
        const op = await accepted(
          object(tr.dispatch).operationId,
          tr.workspaceId,
          'transfer.dispatch',
        );
        for (const a of allocations)
          await effect(
            op,
            a,
            line,
            'dispatch',
            -number(a.quantity),
            object(a.bin),
            a.balanceId,
            source,
            a.allocationId,
          );
      }
      if (tr.receipt) {
        const op = await accepted(
          object(tr.receipt).operationId,
          tr.workspaceId,
          'transfer.receive',
        );
        requireInvariant(
          placements.reduce((sum, p) => sum + number(p.quantity), 0n) === number(line.quantity),
        );
        for (const p of placements)
          await effect(
            op,
            p,
            line,
            'transferReceipt',
            number(p.quantity),
            object(p.bin),
            p.balanceId,
            destination,
            p.placementId,
          );
      } else requireInvariant(placements.length === 0);
    }
  });
  await scan('stock_counts', async (count) => {
    await location(count.warehouse, count.bin, count.workspaceId);
    for (const line of rows(count.lines)) {
      const snapshot = object(line.snapshot),
        initial = object(line.initialSnapshot),
        balance = await get('stock_balances', snapshot.balanceId, count.workspaceId);
      requireInvariant(
        id(initial.balanceId) === id(snapshot.balanceId) &&
          id(balance.productId) === id(object(line.product).productId) &&
          id(balance.binId) === id(object(count.bin).binId) &&
          number(snapshot.revision) <= number(balance.revision) &&
          number(snapshot.reserved) <= number(snapshot.onHand),
      );
      if (line.variance !== null)
        requireInvariant(
          number(line.variance) === number(line.counted) - number(object(line.snapshot).onHand),
        );
      if (count.status === 'posted') {
        requireInvariant(number(line.counted) >= number(object(line.snapshot).reserved));
        requireInvariant(
          count.review &&
            number(object(count.review).generation) === number(count.snapshotGeneration),
        );
        const op = await accepted(
          object(count.posted).operationId,
          count.workspaceId,
          'count.post',
        );
        await effect(
          op,
          line,
          line,
          'adjustment',
          number(line.variance),
          object(count.bin),
          object(line.snapshot).balanceId,
          object(count.warehouse),
          line.lineId,
        );
      }
    }
  });
  await scan('stock_movements', async (m) => {
    await product(m.product, m.workspaceId);
    await location(m.warehouse, m.bin, m.workspaceId);
    const balance = await get('stock_balances', m.balanceId, m.workspaceId),
      op = await accepted(m.operationId, m.workspaceId);
    requireInvariant(
      id(balance.productId) === id(object(m.product).productId) &&
        id(balance.binId) === id(object(m.bin).binId) &&
        (object(op.result).movementIds as ObjectId[]).some((v) => id(v) === id(m._id)),
    );
    const physicalActions: Record<string, string> = {
      opening: 'opening.post',
      receipt: 'purchase.receive',
      shipment: 'sales.ship',
      dispatch: 'transfer.dispatch',
      transferReceipt: 'transfer.receive',
      adjustment: 'count.post',
    };
    const physicalTypes: Record<string, string> = {
      opening: 'opening',
      receipt: 'purchaseReceipt',
      shipment: 'salesShipment',
      dispatch: 'transferDispatch',
      transferReceipt: 'transferReceipt',
      adjustment: 'countAdjustment',
    };
    requireInvariant(
      op.action === physicalActions[m.leg as string] && m.type === physicalTypes[m.leg as string],
    );
    const source = object(m.source),
      name = sourceNames[source.type as string];
    requireInvariant(name);
    const document = await get(name, source.id, m.workspaceId);
    requireInvariant(
      source.reference ===
        (source.type === 'opening' ? object(document.opening).reference : document.reference),
    );
    if (m.leg !== 'opening') {
      const line = rows(document.lines).find((l) => id(l.lineId) === id(m.sourceLineId));
      requireInvariant(line);
      let contribution: Document | undefined;
      if (m.leg === 'receipt')
        contribution = rows(line.placements).find(
          (p) => id(p.placementId) === id(m.contributionId),
        );
      if (m.leg === 'shipment')
        contribution = rows(line.allocations).find(
          (a) => id(a.allocationId) === id(m.contributionId),
        );
      if (m.leg === 'dispatch')
        contribution = rows(line.sourceAllocations).find(
          (a) => id(a.allocationId) === id(m.contributionId),
        );
      if (m.leg === 'transferReceipt')
        contribution = rows(line.destinationPlacements).find(
          (p) => id(p.placementId) === id(m.contributionId),
        );
      if (m.leg === 'adjustment') {
        requireInvariant(
          source.type === 'stockCount' &&
            id(m.contributionId) === id(line.lineId) &&
            m.reason === document.reason,
        );
        contribution = {
          quantity: line.variance,
          bin: document.bin,
          balanceId: object(line.snapshot).balanceId,
        };
      }
      requireInvariant(contribution);
      const expected =
        number(contribution.quantity) * (m.leg === 'shipment' || m.leg === 'dispatch' ? -1n : 1n);
      requireInvariant(
        number(m.quantityDelta) === expected &&
          equal(m.product, line.product) &&
          equal(m.bin, contribution.bin) &&
          id(m.balanceId) === id(contribution.balanceId),
      );
      if (m.leg === 'receipt')
        requireInvariant(
          source.type === 'receipt' && id(source.id) === id(object(op.result).receiptId),
        );
      else if (m.leg === 'shipment')
        requireInvariant(
          source.type === 'shipment' && id(source.id) === id(object(op.result).shipmentId),
        );
      else requireInvariant(equal(m.source, op.source));
    }
    if (op.action === 'opening.post') {
      const line = rows(object(op.opening).lines).find((l) => id(l.lineId) === id(m.sourceLineId));
      requireInvariant(line);
      await effect(
        op,
        line,
        line,
        'opening',
        number(line.quantity),
        object(line.bin),
        line.balanceId,
        object(line.warehouse),
        line.lineId,
      );
    }
  });
  await scan('posting_operations', async (op) => {
    const source = object(op.source),
      name = sourceNames[source.type as string];
    requireInvariant(name);
    const original = await get(name, source.id, op.workspaceId);
    requireInvariant(
      source.reference ===
        (source.type === 'opening' ? object(original.opening).reference : original.reference),
    );
    const result = object(op.result);
    if (result.sourceRevision !== null)
      requireInvariant(number(original.revision) >= number(result.sourceRevision));
    for (const identity of result.movementIds as ObjectId[]) {
      const m = await get('stock_movements', identity, op.workspaceId);
      requireInvariant(id(m.operationId) === id(op._id));
    }
    for (const identity of result.reservationIds as ObjectId[]) {
      const reservation = await get('reservations', identity, op.workspaceId);
      requireInvariant(id(reservation.salesOrderId) === id(source.id));
      if (op.action === 'sales.confirm' || op.action === 'sales.pick')
        requireInvariant(
          id(reservation.confirmationOperationId) === id(object(original.confirmed).operationId),
        );
      else if (op.action === 'sales.ship' || op.action === 'sales.cancel')
        requireInvariant(id(object(reservation.terminal).operationId) === id(op._id));
      else requireInvariant(false);
    }
    if (result.receiptId) await get('receipts', result.receiptId, op.workspaceId);
    if (result.shipmentId) await get('shipments', result.shipmentId, op.workspaceId);
    if (op.action === 'opening.post')
      for (const line of rows(object(op.opening).lines))
        await effect(
          op,
          line,
          line,
          'opening',
          number(line.quantity),
          object(line.bin),
          line.balanceId,
          object(line.warehouse),
          line.lineId,
        );
    // Intent digests are immutable history, never regenerated from today's source fields.
  });
  await scan('sales_order_events', async (event) => {
    const so = await get('sales_orders', event.salesOrderId, event.workspaceId);
    requireInvariant(number(event.sourceRevision) <= number(so.revision));
    if (event.operationId) {
      const op = await accepted(event.operationId, event.workspaceId);
      requireInvariant(id(object(op.result).salesOrderEventId) === id(event._id));
      const expected: Record<string, string> = {
        'sales.confirm': 'confirmed',
        'sales.pick': 'picked',
        'sales.ship': 'shipped',
        'sales.cancel': 'cancelled',
      };
      requireInvariant(
        event.eventType === expected[op.action as string] &&
          equal(event.sourceRevision, object(op.result).sourceRevision) &&
          id(object(op.source).id) === id(so._id) &&
          equal(event.createdAt, op.acceptedAt),
      );
      for (const allocation of rows(event.allocations)) {
        const current = rows(so.allocations).find(
          (a) => id(a.allocationId) === id(allocation.allocationId),
        );
        requireInvariant(
          current &&
            id(current.reservationId) === id(allocation.reservationId) &&
            number(current.quantity) === number(allocation.quantity) &&
            id(current.salesOrderLineId) === id(allocation.salesOrderLineId),
        );
      }
    }
  });
  // Per-product transit conservation, independent of the per-bin movement equality.
  await scan('products', async (p) => {
    let physical = 0n,
      transit = 0n,
      external = 0n;
    for (const b of await matching('stock_balances', {
      workspaceId: p.workspaceId,
      productId: p._id,
    }))
      physical += number(b.onHand);
    const cursor = collection('stock_movements').find(
      { workspaceId: p.workspaceId, 'product.productId': p._id },
      options(),
    );
    try {
      for await (const m of cursor) {
        job.remaining();
        if (!['transferDispatch', 'transferReceipt'].includes(m.type as string))
          external += number(m.quantityDelta);
      }
    } finally {
      await cursor.close();
    }
    for (const tr of await matching('transfers', {
      workspaceId: p.workspaceId,
      status: 'inTransit',
      'lines.product.productId': p._id,
    }))
      for (const line of rows(tr.lines))
        if (id(object(line.product).productId) === id(p._id)) transit += number(line.quantity);
    requireInvariant(physical + transit === external);
  });
  // Reuse the actual archive predicates, under the caller's retained global freeze.
  // This caller-owned session does not span a long-running transaction or native dump.
  const session = db.client.startSession({ causalConsistency: false });
  try {
    await scan('products', async (p) => {
      if (p.status === 'archived')
        requireInvariant(
          (
            await observeProductBlockers(
              db,
              { _id: p._id, workspaceId: p.workspaceId },
              session,
              job.remaining,
            )
          ).length === 0,
        );
    });
    for (const family of ['supplier', 'customer'] as const)
      await scan(family === 'supplier' ? 'suppliers' : 'customers', async (c) => {
        if (c.status === 'archived')
          requireInvariant(
            (await observeContactBlockers(db, family, c as ContactRecord, session, job.remaining))
              .length === 0,
          );
      });
    await scan('warehouses', async (w) => {
      if (w.status === 'archived')
        requireInvariant(
          (await observeWarehouseBlockers(db, w as WarehouseRecord, session, job.remaining))
            .length === 0,
        );
    });
    await scan('bins', async (b) => {
      if (b.status === 'archived')
        requireInvariant(
          (await observeBinBlockers(db, b as BinRecord, session, job.remaining)).length === 0,
        );
    });
  } finally {
    await session.endSession();
  }
  return {
    baseline,
    securityBaseline: {
      authVersion: number(owner.authVersion).toString(),
      ownerEligibility: number(owner.eligibilityRevision).toString(),
      workspaceEligibility: number(workspace.eligibilityRevision).toString(),
      passwordSha256: createHash('sha256')
        .update(owner.passwordHash as string)
        .digest('hex'),
      usersNormalized: userDigest.digest('hex'),
      workspacesNormalized: workspaceDigest.digest('hex'),
    },
  };
}
