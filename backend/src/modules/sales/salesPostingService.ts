import { creationSeed } from '../workspaces/domainIdentities.js';
import type { PublicAction } from '@stockroom/contracts';
import { Long, ObjectId } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import { postSourceAction, type SalesPostingOwner } from '../inventory/sourcePosting.js';
import type { PostingAttempt, PostingAuthority } from '../inventory/postingAuthority.js';
import type { FrozenPosting } from '../inventory/postingIntent.js';
import {
  balanceRecords,
  movementRecords,
  humanReference,
  type ReservationRecord,
  reservationRecords,
  type StoredResult,
} from '../inventory/postingModels.js';
import {
  createStockReservations,
  finishOwnReservations,
  changeStockBalance,
  stockLong,
  stockIntegrity,
} from '../inventory/inventoryKernel.js';
import { acquireProductControl } from '../products/productRepository.js';
import { acquireContactControl } from '../contacts/contactRepository.js';
import { acquireWarehouseControl, acquireBinControl } from '../warehouses/warehouseRepository.js';
import {
  salesOrders,
  salesEvents,
  type SalesOrderRecord,
  type SalesEventRecord,
  type SOAllocation,
} from './salesRepository.js';
import { reviewSales, salesState, salesTarget } from './salesDraftService.js';
import { readSalesCommitments } from './salesCommitments.js';
import { shipments, projectShipment, type ShipmentRecord } from './shipmentRepository.js';
import { requireWorkspaceCurrency } from '../products/productService.js';
import { salesAllocation, type Candidate } from './salesAllocation.js';
async function source(
  c: PostingAttempt,
  id: string,
  revision: string,
  states: SalesOrderRecord['status'][],
) {
  const row = await salesOrders(c.db).findOne(
    { _id: new ObjectId(id), workspaceId: c.workspaceId },
    { session: c.session, timeoutMS: c.remaining() },
  );
  if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The sales order was not found.');
  reviewSales(row, revision);
  if (!states.includes(row.status)) salesState(row);
  return row;
}
async function controls(c: PostingAttempt, row: SalesOrderRecord) {
  const options = () => ({ session: c.session, timeoutMS: c.remaining() });
  for (const l of [...row.lines].sort((a, b) =>
    a.product.productId.toHexString().localeCompare(b.product.productId.toHexString()),
  ))
    if (!(await acquireProductControl(c.db, c.workspaceId, l.product.productId, options())))
      stockIntegrity('The saved product is missing.');
  if (
    !(await acquireContactControl(c.db, 'customer', c.workspaceId, row.customer.partyId, options()))
  )
    stockIntegrity('The saved customer is missing.');
  if (!(await acquireWarehouseControl(c.db, c.workspaceId, row.warehouse.warehouseId, options())))
    stockIntegrity('The saved warehouse is missing.');
}
async function binControls(c: PostingAttempt, row: SalesOrderRecord, ids: ObjectId[]) {
  for (const id of [...new Map(ids.map((id) => [id.toHexString(), id])).values()].sort((a, b) =>
    a.toHexString().localeCompare(b.toHexString()),
  ))
    if (
      !(await acquireBinControl(
        c.db,
        c.workspaceId,
        id,
        { session: c.session, timeoutMS: c.remaining() },
        row.warehouse.warehouseId,
      ))
    )
      stockIntegrity('An assigned bin is missing.');
}
async function event(
  c: PostingAttempt,
  row: SalesOrderRecord,
  f: FrozenPosting,
  eventType: 'confirmed' | 'cancelled' | 'picked' | 'shipped',
  effect: 'reserve' | 'release' | 'none' | 'consume',
  allocations: SOAllocation[],
  acknowledgements: { allocationId: ObjectId; quantity: Long }[] = [],
) {
  const record: SalesEventRecord = {
    _id: f.identities.salesOrderEventId,
    schemaVersion: 1,
    workspaceId: c.workspaceId,
    seed: creationSeed(f.identities.salesOrderEventId),
    createdAt: c.now,
    createdBy: c.actor,
    salesOrderId: row._id,
    sourceRevision: Long.fromBigInt(stockLong(row.revision) + 1n),
    eventType,
    operationId: f.operationId,
    reservationEffect: effect,
    allocations: allocations.map((a) => ({
      allocationId: a.allocationId,
      reservationId: a.reservationId,
      salesOrderLineId: a.salesOrderLineId,
      productId: a.productId,
      binId: a.bin.binId,
      quantity: a.quantity,
    })),
    acknowledgements,
    shipmentId: eventType === 'shipped' ? f.identities.shipmentId : null,
  };
  await salesEvents(c.db).insertOne(record, { session: c.session, timeoutMS: c.remaining() });
}
function result(
  row: SalesOrderRecord,
  status: 'confirmed' | 'cancelled' | 'picked' | 'shipped',
  f: FrozenPosting,
  allocations: SOAllocation[],
): StoredResult {
  return {
    sourceRevision: Long.fromBigInt(stockLong(row.revision) + 1n),
    sourceStatus: status,
    receiptId: null,
    shipmentId: null,
    movementIds: [],
    reservationIds: allocations.map((a) => a.reservationId),
    salesOrderEventId: f.identities.salesOrderEventId,
  };
}
const confirm: SalesPostingOwner<'sales.confirm', { order: SalesOrderRecord; plan: Candidate[] }> =
  {
    action: 'sales.confirm',
    allowedStates: ['draft'],
    prepare: async (c, input, f) => {
      const order = await source(c, f.sourceId, input.expectedRevision, ['draft']);
      await controls(c, order);
      const { preview, plan } = await salesAllocation(c, order);
      if (preview.kind === 'shortage')
        throw new ApiProblem(
          409,
          'STOCK_SHORTAGE',
          'The entire order needs sufficient stock before confirmation.',
          {
            kind: 'shortages',
            lines: preview.lines
              .filter((l) => l.shortage > 0)
              .map((l) => ({ ...l, available: Math.min(l.available, 1_000_000_000) })),
          },
        );
      const matches =
        input.allocations.length === preview.allocations.length &&
        input.allocations.every((a) =>
          preview.allocations.some(
            (p) =>
              p.salesOrderLineId === a.salesOrderLineId &&
              p.productId === a.productId &&
              p.bin.binId === a.binId &&
              p.binRevision === a.binRevision &&
              p.balanceId === a.balanceId &&
              p.balanceRevision === a.balanceRevision &&
              BigInt(a.quantity) === BigInt(p.quantity),
          ),
        );
      if (!matches)
        throw new ApiProblem(
          409,
          'ALLOCATION_STALE',
          'The reviewed bin plan changed. Refresh and review the complete plan.',
          {
            kind: 'state',
            target: salesTarget(order),
            currentStatus: order.status,
            allowedActions: ['confirm'],
          },
        );
      await binControls(
        c,
        order,
        plan.map((p) => p.bin._id),
      );
      return { order, plan };
    },
    apply: async (c, _input, { order, plan }, f) => {
      const allocations: SOAllocation[] = plan.map((p, i) => ({
        allocationId: f.identities.contributionIds[i]!,
        reservationId: f.identities.reservationIds[i]!,
        salesOrderLineId: p.lineId,
        productId: p.balance.productId,
        bin: {
          binId: p.bin._id,
          warehouseId: p.bin.warehouseId,
          code: p.bin.code,
          name: p.bin.name,
        },
        balanceId: p.balance._id,
        quantity: Long.fromBigInt(p.quantity),
      }));
      await createStockReservations(
        c,
        order._id,
        f.operationId,
        plan.map((p, i) => ({
          balance: p.balance,
          quantity: p.quantity,
          salesOrderLineId: p.lineId,
          allocationId: allocations[i]!.allocationId,
          reservationId: allocations[i]!.reservationId,
        })),
      );
      await event(c, order, f, 'confirmed', 'reserve', allocations);
      return {
        changes: {
          status: 'confirmed',
          allocations,
          confirmed: { operationId: f.operationId, at: c.now, actor: c.actor },
        },
        result: result(order, 'confirmed', f, allocations),
      };
    },
  };
function exactAcknowledgements(
  row: SalesOrderRecord,
  acks: readonly { allocationId: string; quantity: string }[],
) {
  if (
    acks.length !== row.allocations.length ||
    new Set(acks.map((a) => a.allocationId)).size !== acks.length ||
    !acks.every((a) =>
      row.allocations.some(
        (r) =>
          r.allocationId.toHexString() === a.allocationId &&
          stockLong(r.quantity) === BigInt(a.quantity),
      ),
    )
  )
    throw new ApiProblem(
      422,
      'INPUT_INVALID',
      'Acknowledge every original allocation with its full quantity.',
    );
}
async function eligiblePick(c: PostingAttempt, row: SalesOrderRecord) {
  const options = () => ({ session: c.session, timeoutMS: c.remaining() });
  if (!row.shippingAddress) stockIntegrity('The confirmed shipping snapshot is missing.');
  for (const line of row.lines) {
    if (
      !(await c.db.collection('products').findOne(
        {
          _id: line.product.productId,
          workspaceId: c.workspaceId,
          status: 'active',
          sku: line.product.sku,
          unit: line.product.unit,
        },
        options(),
      ))
    )
      throw new ApiProblem(409, 'MASTER_CHANGED', 'An assigned product is unavailable or changed.');
  }
  if (
    !(await c.db
      .collection('customers')
      .findOne(
        { _id: row.customer.partyId, workspaceId: c.workspaceId, status: 'active' },
        options(),
      )) ||
    !(await c.db
      .collection('warehouses')
      .findOne(
        { _id: row.warehouse.warehouseId, workspaceId: c.workspaceId, status: 'active' },
        options(),
      ))
  )
    throw new ApiProblem(409, 'MASTER_CHANGED', 'The customer or warehouse is unavailable.');
  const ids = [
    ...new Map(row.allocations.map((a) => [a.bin.binId.toHexString(), a.bin.binId])).values(),
  ];
  if (
    (await c.db.collection('bins').countDocuments(
      {
        _id: { $in: ids },
        workspaceId: c.workspaceId,
        warehouseId: row.warehouse.warehouseId,
        status: 'active',
      },
      options(),
    )) !== ids.length
  )
    throw new ApiProblem(409, 'MASTER_CHANGED', 'An assigned bin is unavailable.');
}
const pick: SalesPostingOwner<'sales.pick', SalesOrderRecord> = {
  action: 'sales.pick',
  allowedStates: ['confirmed'],
  prepare: async (c, input, f) => {
    const row = await source(c, f.sourceId, input.expectedRevision, ['confirmed']);
    exactAcknowledgements(row, input.acknowledgements);
    await controls(c, row);
    await binControls(
      c,
      row,
      row.allocations.map((a) => a.bin.binId),
    );
    await eligiblePick(c, row);
    await readSalesCommitments(c, row);
    return row;
  },
  apply: async (c, input, row, f) => {
    const ordered = [
      ...new Map(row.allocations.map((a) => [a.balanceId.toHexString(), a])).values(),
    ].sort(
      (a, b) =>
        a.productId.toHexString().localeCompare(b.productId.toHexString()) ||
        a.bin.binId.toHexString().localeCompare(b.bin.binId.toHexString()) ||
        a.balanceId.toHexString().localeCompare(b.balanceId.toHexString()),
    );
    for (const allocation of ordered) {
      const balance = await balanceRecords(c.db).findOne(
        {
          _id: allocation.balanceId,
          workspaceId: c.workspaceId,
          productId: allocation.productId,
          warehouseId: row.warehouse.warehouseId,
          binId: allocation.bin.binId,
        },
        { session: c.session, timeoutMS: c.remaining() },
      );
      if (!balance) stockIntegrity('The commitment balance is missing.');
      await changeStockBalance(c, balance, { kind: 'control' });
    }
    await event(
      c,
      row,
      f,
      'picked',
      'none',
      row.allocations,
      input.acknowledgements.map((a) => ({
        allocationId: new ObjectId(a.allocationId),
        quantity: Long.fromString(a.quantity),
      })),
    );
    return {
      changes: {
        status: 'picked',
        picked: { operationId: f.operationId, at: c.now, actor: c.actor },
      },
      result: result(row, 'picked', f, row.allocations),
    };
  },
};
const cancel: SalesPostingOwner<'sales.cancel', SalesOrderRecord> = {
  action: 'sales.cancel',
  allowedStates: ['draft', 'confirmed', 'picked'],
  prepare: async (c, input, f) => {
    const row = await source(c, f.sourceId, input.expectedRevision, [
      'draft',
      'confirmed',
      'picked',
    ]);
    if (row.status === 'picked') exactAcknowledgements(row, input.returnAcknowledgements);
    else if (input.returnAcknowledgements.length)
      throw new ApiProblem(
        422,
        'INPUT_INVALID',
        'Draft and Confirmed cancellation require empty return acknowledgements.',
      );
    await controls(c, row);
    await binControls(
      c,
      row,
      row.allocations.map((a) => a.bin.binId),
    );
    return row;
  },
  apply: async (c, input, row, f) => {
    const reservations = await reservationRecords(c.db)
      .find(
        { workspaceId: c.workspaceId, salesOrderId: row._id, status: 'active' },
        { session: c.session, timeoutMS: c.remaining() },
      )
      .limit(201)
      .toArray();
    if (row.status === 'draft' && (row.allocations.length || reservations.length))
      stockIntegrity('A Draft has unexpected commitments.');
    const expected = row.allocations.map((a) => {
      const r = reservations.find((r) => r._id.equals(a.reservationId));
      if (!r || !row.confirmed || !r.confirmationOperationId.equals(row.confirmed.operationId))
        return stockIntegrity('The complete own commitment provenance is inconsistent.');
      return {
        reservationId: a.reservationId,
        allocationId: a.allocationId,
        salesOrderLineId: a.salesOrderLineId,
        productId: a.productId,
        warehouseId: row.warehouse.warehouseId,
        binId: a.bin.binId,
        balanceId: a.balanceId,
        quantity: stockLong(a.quantity),
        revision: r.revision.toString(),
      };
    });
    await finishOwnReservations(c, row._id, f.operationId, 'release', expected);
    await event(
      c,
      row,
      f,
      'cancelled',
      row.status !== 'draft' ? 'release' : 'none',
      row.allocations,
      input.returnAcknowledgements.map((a) => ({
        allocationId: new ObjectId(a.allocationId),
        quantity: Long.fromString(a.quantity),
      })),
    );
    return {
      changes: {
        status: 'cancelled',
        cancellation: {
          action: { operationId: f.operationId, at: c.now, actor: c.actor },
          returns: input.returnAcknowledgements.map((a) => ({
            allocationId: new ObjectId(a.allocationId),
            quantity: Long.fromString(a.quantity),
          })),
        },
      },
      result: result(row, 'cancelled', f, row.allocations),
    };
  },
};
const ship: SalesPostingOwner<'sales.ship', { row: SalesOrderRecord; rows: ReservationRecord[] }> =
  {
    action: 'sales.ship',
    allowedStates: ['picked'],
    prepare: async (c, input, f) => {
      const row = await source(c, f.sourceId, input.expectedRevision, ['picked']);
      requireWorkspaceCurrency(c.workspace, row.currency);
      await controls(c, row);
      await binControls(
        c,
        row,
        row.allocations.map((a) => a.bin.binId),
      );
      await eligiblePick(c, row);
      const rows = await readSalesCommitments(c, row);
      if (!row.picked) stockIntegrity('The preparation stamp is missing.');
      return { row, rows };
    },
    apply: async (c, input, { row, rows }, f) => {
      await finishOwnReservations(
        c,
        row._id,
        f.operationId,
        'ship',
        row.allocations.map((a) => ({
          reservationId: a.reservationId,
          allocationId: a.allocationId,
          salesOrderLineId: a.salesOrderLineId,
          productId: a.productId,
          warehouseId: row.warehouse.warehouseId,
          binId: a.bin.binId,
          balanceId: a.balanceId,
          quantity: stockLong(a.quantity),
          revision: rows.find((r) => r._id.equals(a.reservationId))!.revision.toString(),
        })),
      );
      const record: ShipmentRecord = {
        _id: f.identities.shipmentId,
        schemaVersion: 1,
        workspaceId: c.workspaceId,
        seed: creationSeed(f.identities.shipmentId),
        createdAt: c.now,
        createdBy: c.actor,
        reference: humanReference('SH', f.identities.shipmentId),
        operationId: f.operationId,
        salesOrderId: row._id,
        salesOrderReference: row.reference,
        customer: row.customer,
        shippingAddress: row.shippingAddress!,
        warehouse: row.warehouse,
        currency: row.currency,
        trackingReference: input.trackingReference,
        postedAt: c.now,
        lines: row.lines.map((l, i) => ({
          lineId: f.identities.lineIds[i]!,
          salesOrderLineId: l.lineId,
          product: l.product,
          quantity: l.quantity,
          unitPriceMinor: l.unitPriceMinor,
          allocations: row.allocations
            .filter((a) => a.salesOrderLineId.equals(l.lineId))
            .map((a) => ({
              allocationId: a.allocationId,
              reservationId: a.reservationId,
              bin: a.bin,
              balanceId: a.balanceId,
              quantity: a.quantity,
            })),
        })),
      };
      projectShipment(record);
      await shipments(c.db).insertOne(record, { session: c.session, timeoutMS: c.remaining() });
      const movementIds: ObjectId[] = [];
      for (const line of record.lines)
        for (const a of line.allocations) {
          const id = f.effectIds[movementIds.length]!;
          movementIds.push(id);
          await movementRecords(c.db).insertOne(
            {
              _id: id,
              schemaVersion: 1,
              workspaceId: c.workspaceId,
              createdAt: c.now,
              createdBy: c.actor,
              seed: creationSeed(id),
              operationId: f.operationId,
              source: { type: 'shipment', id: record._id, reference: record.reference },
              sourceLineId: line.lineId,
              contributionId: a.allocationId,
              leg: 'shipment',
              type: 'salesShipment',
              product: line.product,
              warehouse: record.warehouse,
              bin: a.bin,
              balanceId: a.balanceId,
              quantityDelta: Long.fromBigInt(-stockLong(a.quantity)),
              reason: null,
              counterpartWarehouse: null,
              postedAt: c.now,
            },
            { session: c.session, timeoutMS: c.remaining() },
          );
        }
      await event(c, row, f, 'shipped', 'consume', row.allocations);
      return {
        changes: {
          status: 'shipped',
          shipmentId: record._id,
          shipped: { operationId: f.operationId, at: c.now, actor: c.actor },
        },
        result: {
          ...result(row, 'shipped', f, row.allocations),
          shipmentId: record._id,
          movementIds,
        },
      };
    },
  };
export function postSalesAction<
  A extends Extract<PublicAction, 'sales.confirm' | 'sales.cancel' | 'sales.pick' | 'sales.ship'>,
>(authority: PostingAuthority, f: FrozenPosting<A>) {
  switch (f.action) {
    case 'sales.confirm':
      return postSourceAction(authority, f as FrozenPosting<'sales.confirm'>, confirm);
    case 'sales.pick':
      return postSourceAction(authority, f as FrozenPosting<'sales.pick'>, pick);
    case 'sales.ship':
      return postSourceAction(authority, f as FrozenPosting<'sales.ship'>, ship);
    case 'sales.cancel':
      return postSourceAction(authority, f as FrozenPosting<'sales.cancel'>, cancel);
    default:
      throw new ApiProblem(422, 'INPUT_INVALID', 'Unsupported sales action.');
  }
}
