import {
  SOSchema,
  SalesEventSchema,
  type SO,
  type SalesEvent,
  type SOListRow,
  type Currency,
} from '@stockroom/contracts';
import type { ObjectId, Db, Long } from 'mongodb';
import { projectActor, qtyNumber, minorNumber } from '../products/productMapper.js';
import { aggregateNumber, stockLong } from '../inventory/inventoryKernel.js';
import type {
  StoredMutable,
  ProductSnapshot,
  WarehouseSnapshot,
  BinSnapshot,
} from '../inventory/postingModels.js';
import type { StoredActor } from '../auth/ownerRepository.js';
import {
  partyDTO,
  warehouseDTO,
  type PartySnapshot,
  type AddressSnapshot,
  type ActionStamp,
} from '../purchasing/purchaseRepository.js';
export type SOLineRecord = {
  lineId: ObjectId;
  product: ProductSnapshot;
  quantity: Long;
  unitPriceMinor: Long;
  lineAmountMinor: Long;
};
export type SOAllocation = {
  allocationId: ObjectId;
  salesOrderLineId: ObjectId;
  productId: ObjectId;
  bin: BinSnapshot;
  balanceId: ObjectId;
  reservationId: ObjectId;
  quantity: Long;
};
export type SalesOrderRecord = StoredMutable & {
  reference: string;
  status: SO['status'];
  customer: PartySnapshot;
  shippingAddress: AddressSnapshot | null;
  warehouse: WarehouseSnapshot;
  shipDate: string;
  currency: Currency;
  lines: SOLineRecord[];
  allocations: SOAllocation[];
  confirmed: ActionStamp | null;
  picked: ActionStamp | null;
  shipped: ActionStamp | null;
  shipmentId: ObjectId | null;
  cancellation: {
    action: ActionStamp;
    returns: { allocationId: ObjectId; quantity: Long }[];
  } | null;
};
export type SalesEventRecord = {
  _id: ObjectId;
  schemaVersion: 1;
  workspaceId: ObjectId;
  seed: StoredMutable['seed'];
  createdAt: Date;
  createdBy: StoredActor;
  salesOrderId: ObjectId;
  sourceRevision: Long;
  eventType: SalesEvent['eventType'];
  operationId: ObjectId | null;
  reservationEffect: SalesEvent['reservationEffect'];
  allocations: {
    allocationId: ObjectId;
    reservationId: ObjectId;
    salesOrderLineId: ObjectId;
    productId: ObjectId;
    binId: ObjectId;
    quantity: Long;
  }[];
  acknowledgements: { allocationId: ObjectId; quantity: Long }[];
  shipmentId: ObjectId | null;
};
export const salesOrders = (db: Db) =>
  db.collection<SalesOrderRecord>('sales_orders', { promoteLongs: false });
export const salesEvents = (db: Db) =>
  db.collection<SalesEventRecord>('sales_order_events', { promoteLongs: false });
const binDTO = (b: BinSnapshot) => ({
  binId: b.binId.toHexString(),
  warehouseId: b.warehouseId.toHexString(),
  code: b.code,
  name: b.name,
});
const stampDTO = (s: ActionStamp | null) =>
  s
    ? {
        operationId: s.operationId.toHexString(),
        at: s.at.toISOString(),
        actor: projectActor(s.actor),
      }
    : null;
const productDTO = (p: ProductSnapshot) => ({
  productId: p.productId.toHexString(),
  sku: p.sku,
  name: p.name,
  unit: p.unit,
});
export function projectSO(row: SalesOrderRecord): SO {
  const a = row.shippingAddress;
  return SOSchema.parse({
    id: row._id.toHexString(),
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    revision: row.revision.toString(),
    reference: row.reference,
    status: row.status,
    customer: partyDTO(row.customer),
    shippingAddress: a
      ? {
          addressId: a.addressId.toHexString(),
          partyId: a.partyId.toHexString(),
          label: a.label,
          recipient: a.recipient,
          line1: a.line1,
          line2: a.line2,
          city: a.city,
          region: a.region,
          postalCode: a.postalCode,
          country: a.country,
        }
      : null,
    warehouse: warehouseDTO(row.warehouse),
    shipDate: row.shipDate,
    currency: row.currency,
    lines: row.lines.map((l) => ({
      lineId: l.lineId.toHexString(),
      product: productDTO(l.product),
      quantity: qtyNumber(l.quantity),
      unitPriceMinor: minorNumber(l.unitPriceMinor),
      lineAmountMinor: minorNumber(l.lineAmountMinor),
    })),
    allocations: row.allocations.map((a) => ({
      allocationId: a.allocationId.toHexString(),
      salesOrderLineId: a.salesOrderLineId.toHexString(),
      productId: a.productId.toHexString(),
      bin: binDTO(a.bin),
      balanceId: a.balanceId.toHexString(),
      reservationId: a.reservationId.toHexString(),
      quantity: qtyNumber(a.quantity),
    })),
    confirmed: stampDTO(row.confirmed),
    picked: stampDTO(row.picked),
    shipped: stampDTO(row.shipped),
    shipmentId: row.shipmentId?.toHexString() ?? null,
    cancellation: row.cancellation
      ? {
          action: stampDTO(row.cancellation.action),
          returns: row.cancellation.returns.map((a) => ({
            allocationId: a.allocationId.toHexString(),
            quantity: qtyNumber(a.quantity),
          })),
        }
      : null,
    totalAmountMinor: Number(row.lines.reduce((n, l) => n + stockLong(l.lineAmountMinor), 0n)),
  });
}
export function projectSORow(row: SalesOrderRecord): SOListRow {
  const dto = projectSO(row);
  return {
    id: dto.id,
    createdAt: dto.createdAt,
    updatedAt: dto.updatedAt,
    reference: dto.reference,
    status: dto.status,
    revision: dto.revision,
    customer: { partyId: dto.customer.partyId, businessName: dto.customer.businessName },
    warehouse: dto.warehouse,
    shipDate: dto.shipDate,
    currency: dto.currency,
    lineCount: dto.lines.length,
    quantityTotal: aggregateNumber(row.lines.reduce((n, l) => n + stockLong(l.quantity), 0n)),
    totalAmountMinor: dto.totalAmountMinor,
    shipmentId: dto.shipmentId,
  };
}
export function projectEvent(e: SalesEventRecord): SalesEvent {
  return SalesEventSchema.parse({
    id: e._id.toHexString(),
    createdAt: e.createdAt.toISOString(),
    createdBy: projectActor(e.createdBy),
    salesOrderId: e.salesOrderId.toHexString(),
    sourceRevision: e.sourceRevision.toString(),
    eventType: e.eventType,
    operationId: e.operationId?.toHexString() ?? null,
    reservationEffect: e.reservationEffect,
    allocations: e.allocations.map((a) => ({
      allocationId: a.allocationId.toHexString(),
      reservationId: a.reservationId.toHexString(),
      salesOrderLineId: a.salesOrderLineId.toHexString(),
      productId: a.productId.toHexString(),
      binId: a.binId.toHexString(),
      quantity: qtyNumber(a.quantity),
    })),
    acknowledgements: e.acknowledgements.map((a) => ({
      allocationId: a.allocationId.toHexString(),
      quantity: qtyNumber(a.quantity),
    })),
    shipmentId: e.shipmentId?.toHexString() ?? null,
  });
}
