import type {
  Action,
  OperationResult,
  SourceRefSchema,
  OpeningHistorySchema,
} from '@stockroom/contracts';
import type { z } from 'zod';
import type { Long, ObjectId } from 'mongodb';
import { type Db } from 'mongodb';
import type { StoredActor } from '../auth/ownerRepository.js';

export type StoredSource = {
  type: z.infer<typeof SourceRefSchema>['type'];
  id: ObjectId;
  reference: string;
};
export type StoredMutable = {
  _id: ObjectId;
  schemaVersion: 1;
  workspaceId: ObjectId;
  createdAt: Date;
  createdBy: StoredActor;
  updatedAt: Date;
  updatedBy: StoredActor;
  revision: Long;
  seed: { datasetKey: string; entityKey: string; version: number } | null;
};
export type BalanceRecord = StoredMutable & {
  productId: ObjectId;
  warehouseId: ObjectId;
  binId: ObjectId;
  onHand: Long;
  reserved: Long;
  controlRevision: Long;
  firstUse: { operationId: ObjectId; action: Action; at: Date } | null;
};
export type ProductSnapshot = {
  productId: ObjectId;
  productRevision: Long;
  sku: string;
  name: string;
  nameKey: string;
  unit: string;
};
export type WarehouseSnapshot = { warehouseId: ObjectId; code: string; name: string };
export type BinSnapshot = {
  binId: ObjectId;
  warehouseId: ObjectId;
  code: string;
  name: string | null;
};
export type OpeningLine = {
  lineId: ObjectId;
  product: ProductSnapshot;
  warehouse: WarehouseSnapshot;
  bin: BinSnapshot;
  balanceId: ObjectId;
  quantity: Long;
};
export type OpeningSource = { reference: string; reason: string; lines: OpeningLine[] };
export type StoredResult = {
  sourceRevision: Long | null;
  sourceStatus: OperationResult['sourceStatus'];
  receiptId: ObjectId | null;
  shipmentId: ObjectId | null;
  movementIds: ObjectId[];
  reservationIds: ObjectId[];
  salesOrderEventId: ObjectId | null;
};
export type AcceptedRecord = {
  _id: ObjectId;
  schemaVersion: 1;
  workspaceId: ObjectId;
  createdAt: Date;
  createdBy: StoredActor;
  seed: { datasetKey: string; entityKey: string; version: number } | null;
  operationKey: string;
  action: Action;
  status: 'accepted';
  intentVersion: 1;
  intentDigest: string;
  source: StoredSource;
  acceptedAt: Date;
  result: StoredResult;
  opening: OpeningSource | null;
};
export type MovementRecord = {
  _id: ObjectId;
  schemaVersion: 1;
  workspaceId: ObjectId;
  createdAt: Date;
  createdBy: StoredActor;
  seed: { datasetKey: string; entityKey: string; version: number } | null;
  operationId: ObjectId;
  source: StoredSource;
  sourceLineId: ObjectId;
  contributionId: ObjectId;
  leg: 'opening' | 'receipt' | 'shipment' | 'dispatch' | 'transferReceipt' | 'adjustment';
  type:
    | 'opening'
    | 'purchaseReceipt'
    | 'salesShipment'
    | 'transferDispatch'
    | 'transferReceipt'
    | 'countAdjustment';
  product: ProductSnapshot;
  warehouse: WarehouseSnapshot;
  bin: BinSnapshot;
  balanceId: ObjectId;
  quantityDelta: Long;
  reason: string | null;
  counterpartWarehouse: WarehouseSnapshot | null;
  postedAt: Date;
};
export type ReservationRecord = StoredMutable & {
  salesOrderId: ObjectId;
  salesOrderLineId: ObjectId;
  allocationId: ObjectId;
  productId: ObjectId;
  warehouseId: ObjectId;
  binId: ObjectId;
  balanceId: ObjectId;
  quantity: Long;
  status: 'active' | 'consumed' | 'released';
  confirmationOperationId: ObjectId;
  terminal: { operationId: ObjectId; at: Date; actor: StoredActor } | null;
};
export const balanceRecords = (db: Db) =>
  db.collection<BalanceRecord>('stock_balances', { promoteLongs: false });
export const reservationRecords = (db: Db) =>
  db.collection<ReservationRecord>('reservations', { promoteLongs: false });
export const movementRecords = (db: Db) =>
  db.collection<MovementRecord>('stock_movements', { promoteLongs: false });
export const acceptedRecords = (db: Db) =>
  db.collection<AcceptedRecord>('posting_operations', { promoteLongs: false });
export const humanReference = (
  prefix: 'OP' | 'PO' | 'RC' | 'SO' | 'SH' | 'TR' | 'CT',
  id: ObjectId,
) => `${prefix}-${id.toHexString().toUpperCase()}`;
export function projectOpening(opening: OpeningSource): z.infer<typeof OpeningHistorySchema> {
  return {
    reference: opening.reference,
    reason: opening.reason,
    lines: opening.lines.map((line) => ({
      lineId: line.lineId.toHexString(),
      product: {
        productId: line.product.productId.toHexString(),
        sku: line.product.sku,
        name: line.product.name,
        unit: line.product.unit,
      },
      warehouse: {
        warehouseId: line.warehouse.warehouseId.toHexString(),
        code: line.warehouse.code,
        name: line.warehouse.name,
      },
      bin: {
        binId: line.bin.binId.toHexString(),
        warehouseId: line.bin.warehouseId.toHexString(),
        code: line.bin.code,
        name: line.bin.name,
      },
      balanceId: line.balanceId.toHexString(),
      quantity: Number(line.quantity.toBigInt()),
    })),
  };
}
