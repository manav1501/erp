import { creationSeed } from '../workspaces/domainIdentities.js';
import type { ActionInput, PublicAction } from '@stockroom/contracts';
import { BSON, Long, ObjectId } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import type { PostingAttempt, PostingAuthority } from '../inventory/postingAuthority.js';
import { postSourceAction, type PurchasePostingOwner } from '../inventory/sourcePosting.js';
import type { FrozenPosting } from '../inventory/postingIntent.js';
import {
  admitStockTuples,
  materializeStockBalance,
  markTupleUnitUsed,
  changeStockBalance,
  stockLong,
  type StockTuple,
} from '../inventory/inventoryKernel.js';
import { humanReference, movementRecords, type StoredResult } from '../inventory/postingModels.js';
import { acquireContactControl } from '../contacts/contactRepository.js';
import { admitPartyReference } from '../contacts/contactService.js';
import {
  admitProductReference,
  markProductUnitUsed,
  requireWorkspaceCurrency,
} from '../products/productService.js';
import { acquireWarehouseControl } from '../warehouses/warehouseRepository.js';
import {
  purchaseOrders,
  receipts,
  projectPO,
  projectReceipt,
  openQuantity,
  type PurchaseOrderRecord,
  type ReceiptRecord,
} from './purchaseRepository.js';
import { purchaseState, reviewPurchase } from './purchaseDraftService.js';

async function source(
  context: PostingAttempt,
  sourceId: string,
  expected: string,
  states: readonly PurchaseOrderRecord['status'][],
): Promise<PurchaseOrderRecord> {
  const row = await purchaseOrders(context.db).findOne(
    { _id: new ObjectId(sourceId), workspaceId: context.workspaceId },
    { session: context.session, timeoutMS: context.remaining() },
  );
  if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The purchase order was not found.');
  reviewPurchase(row, expected);
  if (!states.includes(row.status)) purchaseState(row);
  requireWorkspaceCurrency(context.workspace, row.currency);
  projectPO(row);
  return row;
}
async function supplierControl(context: PostingAttempt, order: PurchaseOrderRecord) {
  const options = { session: context.session, timeoutMS: context.remaining() };
  if (
    !(await acquireContactControl(
      context.db,
      'supplier',
      context.workspaceId,
      order.supplier.partyId,
      options,
    ))
  )
    throw new ApiProblem(409, 'MASTER_CHANGED', 'The source supplier is unavailable.');
  await admitPartyReference(
    context.db,
    'supplier',
    context.workspaceId,
    { mode: 'retain', partyId: order.supplier.partyId.toHexString() },
    context.session,
    context.remaining,
  );
}
async function masterControls(context: PostingAttempt, order: PurchaseOrderRecord) {
  for (const line of [...order.lines].sort((a, b) =>
    a.product.productId.toHexString().localeCompare(b.product.productId.toHexString()),
  )) {
    const productContext = {
      db: context.db,
      workspaceId: context.workspaceId,
      session: context.session,
      remaining: context.remaining,
    };
    const { product } = await admitProductReference(productContext, {
      mode: 'retain',
      productId: line.product.productId.toHexString(),
    });
    requireWorkspaceCurrency(context.workspace, product.currency);
    if (product.unit !== line.product.unit || product.sku !== line.product.sku)
      throw new ApiProblem(
        503,
        'DATA_INTEGRITY',
        'The saved product unit or immutable SKU is inconsistent.',
      );
    await markProductUnitUsed(productContext, product, context.actor, context.now);
  }
  await supplierControl(context, order);
  const warehouse = await acquireWarehouseControl(
    context.db,
    context.workspaceId,
    order.warehouse.warehouseId,
    { session: context.session, timeoutMS: context.remaining() },
  );
  if (!warehouse || warehouse.status !== 'active')
    throw new ApiProblem(409, 'MASTER_CHANGED', 'The source receiving warehouse is unavailable.');
}
function result(
  order: PurchaseOrderRecord,
  status: PurchaseOrderRecord['status'],
  extras?: Partial<StoredResult>,
): StoredResult {
  return {
    sourceRevision: Long.fromBigInt(stockLong(order.revision) + 1n),
    sourceStatus: status,
    receiptId: null,
    shipmentId: null,
    movementIds: [],
    reservationIds: [],
    salesOrderEventId: null,
    ...extras,
  };
}
const issue: PurchasePostingOwner<'purchase.issue', PurchaseOrderRecord> = {
  action: 'purchase.issue',
  allowedStates: ['draft'],
  prepare: async (context, input, frozen) => {
    const order = await source(context, frozen.sourceId, input.expectedRevision, ['draft']);
    await masterControls(context, order);
    return order;
  },
  apply: async (context, _input, order, frozen) => ({
    changes: {
      status: 'issued',
      issued: { operationId: frozen.operationId, at: context.now, actor: context.actor },
    },
    result: result(order, 'issued'),
  }),
};
const cancel: PurchasePostingOwner<'purchase.cancel', PurchaseOrderRecord> = {
  action: 'purchase.cancel',
  allowedStates: ['draft', 'issued'],
  prepare: async (context, input, frozen) => {
    const order = await source(context, frozen.sourceId, input.expectedRevision, [
      'draft',
      'issued',
    ]);
    if (
      order.lines.some(
        (line) => stockLong(line.received) !== 0n || stockLong(line.closedRemainder) !== 0n,
      )
    )
      purchaseState(order, 'Only a wholly unreceived order can be cancelled.');
    if (
      await receipts(context.db).findOne(
        { workspaceId: context.workspaceId, purchaseOrderId: order._id },
        { session: context.session, timeoutMS: context.remaining(), projection: { _id: 1 } },
      )
    )
      throw new ApiProblem(
        503,
        'DATA_INTEGRITY',
        'The unreceived source has accepted receipt history.',
      );
    await masterControls(context, order);
    return order;
  },
  apply: async (context, _input, order, frozen) => ({
    changes: {
      status: 'cancelled',
      cancelled: { operationId: frozen.operationId, at: context.now, actor: context.actor },
    },
    result: result(order, 'cancelled'),
  }),
};
const close: PurchasePostingOwner<'purchase.close', PurchaseOrderRecord> = {
  action: 'purchase.close',
  allowedStates: ['partiallyReceived'],
  prepare: async (context, input, frozen) => {
    const order = await source(context, frozen.sourceId, input.expectedRevision, [
      'partiallyReceived',
    ]);
    if (
      !order.lines.some((line) => stockLong(line.received) > 0n) ||
      !order.lines.some((line) => openQuantity(order, line) > 0n)
    )
      purchaseState(order, 'Only an outstanding partially received order can be closed.');
    await masterControls(context, order);
    return order;
  },
  apply: async (context, input, order, frozen) => ({
    changes: {
      status: 'closed',
      lines: order.lines.map((line) => ({
        ...line,
        closedRemainder: Long.fromBigInt(stockLong(line.ordered) - stockLong(line.received)),
      })),
      closure: {
        action: { operationId: frozen.operationId, at: context.now, actor: context.actor },
        reason: input.reason,
      },
    },
    result: result(order, 'closed'),
  }),
};
type ReceiptInput = ActionInput<'purchase.receive'>;
type PreparedReceipt = { order: PurchaseOrderRecord; tuples: StockTuple[] };
const receive: PurchasePostingOwner<'purchase.receive', PreparedReceipt> = {
  action: 'purchase.receive',
  allowedStates: ['issued', 'partiallyReceived'],
  prepare: async (context, input, frozen) => {
    const order = await source(context, frozen.sourceId, input.expectedRevision, [
      'issued',
      'partiallyReceived',
    ]);
    const requests: { purchaseOrderLineId: string; remaining: number; requested: number }[] = [];
    const selections = input.lines.flatMap((line) => {
      const original = order.lines.find(
        (entry) => entry.lineId.toHexString() === line.purchaseOrderLineId,
      );
      if (!original)
        throw new ApiProblem(
          422,
          'RELATIONSHIP_INVALID',
          'An included line does not belong to this purchase order.',
        );
      const remaining = openQuantity(order, original);
      if (BigInt(line.received) > remaining)
        requests.push({
          purchaseOrderLineId: line.purchaseOrderLineId,
          remaining: Number(remaining),
          requested: Number(line.received),
        });
      return line.placements.map((placement) => ({
        productId: original.product.productId,
        warehouseId: order.warehouse.warehouseId,
        binId: new ObjectId(placement.bin.binId),
        binRevision: placement.bin.expectedRevision,
      }));
    });
    if (requests.length)
      throw new ApiProblem(
        409,
        'RECEIPT_REMAINING_CHANGED',
        'Arriving quantities exceed the current remaining amounts. Reload and review.',
        { kind: 'receipt', purchaseOrderId: order._id.toHexString(), lines: requests },
      );
    const tuples = await admitStockTuples(context, selections, () =>
      supplierControl(context, order),
    );
    for (const tuple of tuples) {
      const original = order.lines.find((line) =>
        line.product.productId.equals(tuple.product._id),
      )!;
      requireWorkspaceCurrency(context.workspace, tuple.product.currency);
      if (
        tuple.product.unit !== original.product.unit ||
        tuple.product.sku !== original.product.sku
      )
        throw new ApiProblem(
          503,
          'DATA_INTEGRITY',
          'The issued product unit or SKU is inconsistent.',
        );
    }
    return { order, tuples };
  },
  apply: async (context, input, prepared, frozen) => {
    const { order, tuples } = prepared;
    const receiptId = frozen.identities.receiptId;
    const reference = humanReference('RC', receiptId);
    const row: ReceiptRecord = {
      _id: receiptId,
      schemaVersion: 1,
      workspaceId: context.workspaceId,
      seed: creationSeed(receiptId),
      createdAt: context.now,
      createdBy: context.actor,
      operationId: frozen.operationId,
      reference,
      purchaseOrderId: order._id,
      purchaseOrderReference: order.reference,
      supplier: order.supplier,
      warehouse: order.warehouse,
      currency: order.currency,
      postedAt: context.now,
      lines: [],
    };
    const placements: {
      tuple: StockTuple;
      input: ReceiptInput['lines'][number]['placements'][number];
      line: ReceiptRecord['lines'][number];
      ordinal: number;
    }[] = [];
    let ordinal = 0;
    for (const [index, line] of input.lines.entries()) {
      const original = order.lines.find(
        (entry) => entry.lineId.toHexString() === line.purchaseOrderLineId,
      )!;
      const receiptLine: ReceiptRecord['lines'][number] = {
        lineId: frozen.identities.lineIds[index]!,
        purchaseOrderLineId: original.lineId,
        product: original.product,
        unitCostMinor: original.unitCostMinor,
        received: Long.fromString(line.received),
        placements: [],
      };
      row.lines.push(receiptLine);
      for (const placement of line.placements) {
        placements.push({ tuple: tuples[ordinal]!, input: placement, line: receiptLine, ordinal });
        ordinal++;
      }
    }
    const effects = new Map<number, ObjectId>();
    for (const placement of [...placements].sort(
      (a, b) =>
        a.tuple.product._id.toHexString().localeCompare(b.tuple.product._id.toHexString()) ||
        a.tuple.bin._id.toHexString().localeCompare(b.tuple.bin._id.toHexString()),
    )) {
      const { tuple, ordinal: index, line } = placement;
      await markTupleUnitUsed(context, tuple);
      const balance = await materializeStockBalance(context, tuple, frozen.balanceIds[index]!);
      const quantity = Long.fromString(placement.input.quantity);
      await changeStockBalance(
        context,
        balance,
        { kind: 'intake', quantity: stockLong(quantity) },
        { action: 'purchase.receive', operationId: frozen.operationId },
      );
      const bin = {
        binId: tuple.bin._id,
        warehouseId: tuple.warehouse._id,
        code: tuple.bin.code,
        name: tuple.bin.name,
      };
      const placementId = frozen.identities.contributionIds[index]!;
      const movementId = frozen.effectIds[index]!;
      line.placements.push({ placementId, bin, balanceId: balance._id, quantity });
      await movementRecords(context.db).insertOne(
        {
          _id: movementId,
          schemaVersion: 1,
          workspaceId: context.workspaceId,
          seed: creationSeed(movementId),
          createdAt: context.now,
          createdBy: context.actor,
          operationId: frozen.operationId,
          source: { type: 'receipt', id: receiptId, reference },
          sourceLineId: line.lineId,
          contributionId: placementId,
          leg: 'receipt',
          type: 'purchaseReceipt',
          product: line.product,
          warehouse: row.warehouse,
          bin,
          balanceId: balance._id,
          quantityDelta: quantity,
          reason: null,
          counterpartWarehouse: null,
          postedAt: context.now,
        },
        { session: context.session, timeoutMS: context.remaining() },
      );
      effects.set(index, movementId);
    }
    // Retain manifest order in immutable receipt/result, independent of database fence order.
    for (const [index, line] of row.lines.entries())
      line.placements.sort(
        (a, b) =>
          input.lines[index]!.placements.findIndex(
            (item) => item.bin.binId === a.bin.binId.toHexString(),
          ) -
          input.lines[index]!.placements.findIndex(
            (item) => item.bin.binId === b.bin.binId.toHexString(),
          ),
      );
    projectReceipt(row);
    if (BSON.calculateObjectSize(row) > 1_048_576)
      throw new ApiProblem(422, 'REQUEST_TOO_LARGE', 'The receipt exceeds its storage bounds.');
    await receipts(context.db).insertOne(row, {
      session: context.session,
      timeoutMS: context.remaining(),
    });
    const lines = order.lines.map((line) => {
      const arriving = input.lines.find(
        (entry) => entry.purchaseOrderLineId === line.lineId.toHexString(),
      );
      return arriving
        ? {
            ...line,
            received: Long.fromBigInt(stockLong(line.received) + BigInt(arriving.received)),
          }
        : line;
    });
    const status = lines.every((line) => stockLong(line.received) === stockLong(line.ordered))
      ? 'received'
      : 'partiallyReceived';
    return {
      changes: { status, lines },
      result: result(order, status, {
        receiptId,
        movementIds: placements.map((placement) => effects.get(placement.ordinal)!),
      }),
    };
  },
};
type PurchaseAction = Extract<PublicAction, `purchase.${string}`>;
export function postPurchaseAction<A extends PurchaseAction>(
  authority: PostingAuthority,
  frozen: FrozenPosting<A>,
) {
  // The finite switch retains each action's exact input and source-owner type.
  switch (frozen.action) {
    case 'purchase.issue':
      return postSourceAction(authority, frozen as FrozenPosting<'purchase.issue'>, issue);
    case 'purchase.cancel':
      return postSourceAction(authority, frozen as FrozenPosting<'purchase.cancel'>, cancel);
    case 'purchase.close':
      return postSourceAction(authority, frozen as FrozenPosting<'purchase.close'>, close);
    case 'purchase.receive':
      return postSourceAction(authority, frozen as FrozenPosting<'purchase.receive'>, receive);
    default:
      throw new ApiProblem(422, 'INPUT_INVALID', 'Unsupported purchase action.');
  }
}
