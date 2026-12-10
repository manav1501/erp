import type { Currency, PO, POListRow, PostedReceiptRow, Receipt } from '@stockroom/contracts';
import { POSchema, ReceiptSchema } from '@stockroom/contracts';
import type { Long } from 'mongodb';
import { ObjectId, type Db, type ClientSession, type Document } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import { toMinorNumber } from '../../domain/money.js';
import { projectActor, qtyNumber, minorNumber } from '../products/productMapper.js';
import { aggregateNumber, stockLong } from '../inventory/inventoryKernel.js';
import type { StoredActor } from '../auth/ownerRepository.js';
import type { StoredAddress } from '../contacts/addressBook.js';
import type {
  StoredMutable,
  ProductSnapshot,
  WarehouseSnapshot,
  BinSnapshot,
} from '../inventory/postingModels.js';

export type PartySnapshot = {
  partyId: ObjectId;
  partyRevision: Long;
  businessName: string;
  contactName: string | null;
  email: string | null;
  phone: string | null;
};
export type AddressSnapshot = Omit<StoredAddress, 'labelKey'> & {
  partyId: ObjectId;
  partyRevision: Long;
};
export type ActionStamp = { operationId: ObjectId; at: Date; actor: StoredActor };
export type POLineRecord = {
  lineId: ObjectId;
  product: ProductSnapshot;
  ordered: Long;
  unitCostMinor: Long;
  lineAmountMinor: Long;
  received: Long;
  closedRemainder: Long;
};
export type PurchaseOrderRecord = StoredMutable & {
  reference: string;
  status: PO['status'];
  supplier: PartySnapshot;
  supplierAddress: AddressSnapshot | null;
  warehouse: WarehouseSnapshot;
  expectedDate: string;
  currency: Currency;
  lines: POLineRecord[];
  issued: ActionStamp | null;
  cancelled: ActionStamp | null;
  closure: { action: ActionStamp; reason: string } | null;
};
export type ReceiptRecord = {
  _id: ObjectId;
  schemaVersion: 1;
  workspaceId: ObjectId;
  seed: StoredMutable['seed'];
  createdAt: Date;
  createdBy: StoredActor;
  reference: string;
  operationId: ObjectId;
  purchaseOrderId: ObjectId;
  purchaseOrderReference: string;
  supplier: PartySnapshot;
  warehouse: WarehouseSnapshot;
  currency: Currency;
  postedAt: Date;
  lines: {
    lineId: ObjectId;
    purchaseOrderLineId: ObjectId;
    product: ProductSnapshot;
    unitCostMinor: Long;
    received: Long;
    placements: { placementId: ObjectId; bin: BinSnapshot; balanceId: ObjectId; quantity: Long }[];
  }[];
};
export const purchaseOrders = (db: Db) =>
  db.collection<PurchaseOrderRecord>('purchase_orders', { promoteLongs: false });
export const receipts = (db: Db) =>
  db.collection<ReceiptRecord>('receipts', { promoteLongs: false });
export const RECEIVABLE_STATES = ['issued', 'partiallyReceived'] as const;
export function openQuantity(order: PurchaseOrderRecord, line: POLineRecord): bigint {
  const ordered = stockLong(line.ordered),
    received = stockLong(line.received),
    closed = stockLong(line.closedRemainder);
  if (received < 0n || closed < 0n || received + closed > ordered)
    throw new ApiProblem(503, 'DATA_INTEGRITY', 'Stored purchase progress is inconsistent.');
  return order.status === 'issued' || order.status === 'partiallyReceived'
    ? ordered - received - closed
    : 0n;
}
const productDTO = (product: ProductSnapshot) => ({
  productId: product.productId.toHexString(),
  sku: product.sku,
  name: product.name,
  unit: product.unit,
});
export const partyDTO = (party: PartySnapshot) => ({
  partyId: party.partyId.toHexString(),
  businessName: party.businessName,
  contactName: party.contactName,
  email: party.email,
  phone: party.phone,
});
export const warehouseDTO = (warehouse: WarehouseSnapshot) => ({
  warehouseId: warehouse.warehouseId.toHexString(),
  code: warehouse.code,
  name: warehouse.name,
});
const binDTO = (bin: BinSnapshot) => ({
  binId: bin.binId.toHexString(),
  warehouseId: bin.warehouseId.toHexString(),
  code: bin.code,
  name: bin.name,
});
const stampDTO = (stamp: ActionStamp | null) =>
  stamp
    ? {
        operationId: stamp.operationId.toHexString(),
        at: stamp.at.toISOString(),
        actor: projectActor(stamp.actor),
      }
    : null;
function totalMoney(order: PurchaseOrderRecord) {
  const sum = order.lines.reduce((total, line) => total + stockLong(line.lineAmountMinor), 0n);
  try {
    return toMinorNumber(sum);
  } catch {
    throw new ApiProblem(
      503,
      'DATA_INTEGRITY',
      'Stored purchase total exceeds its supported range.',
    );
  }
}
export function projectPO(order: PurchaseOrderRecord): PO {
  const address = order.supplierAddress;
  return POSchema.parse({
    id: order._id.toHexString(),
    reference: order.reference,
    status: order.status,
    revision: order.revision.toString(),
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
    supplier: partyDTO(order.supplier),
    supplierAddress: address
      ? {
          addressId: address.addressId.toHexString(),
          partyId: address.partyId.toHexString(),
          label: address.label,
          recipient: address.recipient,
          line1: address.line1,
          line2: address.line2,
          city: address.city,
          region: address.region,
          postalCode: address.postalCode,
          country: address.country,
        }
      : null,
    warehouse: warehouseDTO(order.warehouse),
    expectedDate: order.expectedDate,
    currency: order.currency,
    lines: order.lines.map((line) => ({
      lineId: line.lineId.toHexString(),
      product: productDTO(line.product),
      ordered: qtyNumber(line.ordered),
      unitCostMinor: minorNumber(line.unitCostMinor),
      lineAmountMinor: minorNumber(line.lineAmountMinor),
      received: qtyNumber(line.received),
      closedRemainder: qtyNumber(line.closedRemainder),
      openReceivable: Number(openQuantity(order, line)),
    })),
    issued: stampDTO(order.issued),
    cancelled: stampDTO(order.cancelled),
    closure: order.closure
      ? { action: stampDTO(order.closure.action), reason: order.closure.reason }
      : null,
    totalAmountMinor: totalMoney(order),
  });
}
export function projectPORow(order: PurchaseOrderRecord): POListRow {
  return {
    id: order._id.toHexString(),
    reference: order.reference,
    status: order.status,
    revision: order.revision.toString(),
    supplier: {
      partyId: order.supplier.partyId.toHexString(),
      businessName: order.supplier.businessName,
    },
    warehouse: warehouseDTO(order.warehouse),
    expectedDate: order.expectedDate,
    currency: order.currency,
    lineCount: order.lines.length,
    orderedTotal: aggregateNumber(
      order.lines.reduce((total, line) => total + stockLong(line.ordered), 0n),
    ),
    receivedTotal: aggregateNumber(
      order.lines.reduce((total, line) => total + stockLong(line.received), 0n),
    ),
    closedTotal: aggregateNumber(
      order.lines.reduce((total, line) => total + stockLong(line.closedRemainder), 0n),
    ),
    openReceivableTotal: aggregateNumber(
      order.lines.reduce((total, line) => total + openQuantity(order, line), 0n),
    ),
    totalAmountMinor: totalMoney(order),
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
  };
}
export function projectReceipt(row: ReceiptRecord): Receipt {
  return ReceiptSchema.parse({
    id: row._id.toHexString(),
    createdAt: row.createdAt.toISOString(),
    createdBy: projectActor(row.createdBy),
    reference: row.reference,
    operationId: row.operationId.toHexString(),
    purchaseOrderId: row.purchaseOrderId.toHexString(),
    purchaseOrderReference: row.purchaseOrderReference,
    supplier: partyDTO(row.supplier),
    warehouse: warehouseDTO(row.warehouse),
    currency: row.currency,
    postedAt: row.postedAt.toISOString(),
    lines: row.lines.map((line) => ({
      lineId: line.lineId.toHexString(),
      purchaseOrderLineId: line.purchaseOrderLineId.toHexString(),
      product: productDTO(line.product),
      unitCostMinor: minorNumber(line.unitCostMinor),
      received: qtyNumber(line.received),
      placements: line.placements.map((placement) => ({
        placementId: placement.placementId.toHexString(),
        bin: binDTO(placement.bin),
        balanceId: placement.balanceId.toHexString(),
        quantity: qtyNumber(placement.quantity),
      })),
    })),
  });
}
export function projectReceiptRow(row: ReceiptRecord): PostedReceiptRow {
  return {
    id: row._id.toHexString(),
    reference: row.reference,
    purchaseOrderId: row.purchaseOrderId.toHexString(),
    purchaseOrderReference: row.purchaseOrderReference,
    supplier: {
      partyId: row.supplier.partyId.toHexString(),
      businessName: row.supplier.businessName,
    },
    warehouse: warehouseDTO(row.warehouse),
    lineCount: row.lines.length,
    receivedTotal: aggregateNumber(
      row.lines.reduce((total, line) => total + stockLong(line.received), 0n),
    ),
    postedAt: row.postedAt.toISOString(),
    postedBy: projectActor(row.createdBy),
  };
}
export type PurchaseReadContext = {
  workspaceId: ObjectId;
  session: ClientSession;
  remaining: () => number;
};
/** Narrow canonical incoming projection, shared with inventory; no page sums or cached counters. */
export async function readIncomingPurchases(
  db: Db,
  context: PurchaseReadContext,
  pairs: { productId: string; warehouseId: string }[],
) {
  if (!pairs.length) return [];
  const pipeline: Document[] = [
    { $match: { workspaceId: context.workspaceId, status: { $in: RECEIVABLE_STATES } } },
    { $unwind: '$lines' },
    {
      $match: {
        $or: pairs.map((pair) => ({
          'lines.product.productId': new ObjectId(pair.productId),
          'warehouse.warehouseId': new ObjectId(pair.warehouseId),
        })),
      },
    },
    {
      $set: {
        remaining: {
          $subtract: [
            { $subtract: [{ $toDecimal: '$lines.ordered' }, { $toDecimal: '$lines.received' }] },
            { $toDecimal: '$lines.closedRemainder' },
          ],
        },
      },
    },
    {
      $group: {
        _id: { productId: '$lines.product.productId', warehouseId: '$warehouse.warehouseId' },
        quantity: { $sum: '$remaining' },
        invalid: { $sum: { $cond: [{ $lt: ['$remaining', 0] }, 1, 0] } },
      },
    },
  ];
  const budget = context.remaining();
  return purchaseOrders(db)
    .aggregate<{
      _id: { productId: ObjectId; warehouseId: ObjectId };
      quantity: unknown;
      invalid: number;
    }>(pipeline, { session: context.session, timeoutMS: budget, maxTimeMS: budget })
    .toArray();
}
