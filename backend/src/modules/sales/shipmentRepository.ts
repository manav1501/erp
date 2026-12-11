import { ShipmentSchema, type Shipment, type PostedShipmentRow } from '@stockroom/contracts';
import type { Db, ObjectId, Long } from 'mongodb';
import type { SalesOrderRecord } from './salesRepository.js';
import type { StoredActor } from '../auth/ownerRepository.js';
import { projectActor } from '../products/productMapper.js';
export type ShipmentRecord = {
  _id: ObjectId;
  schemaVersion: 1;
  workspaceId: ObjectId;
  seed: { datasetKey: string; entityKey: string; version: number } | null;
  createdAt: Date;
  createdBy: StoredActor;
  reference: string;
  operationId: ObjectId;
  salesOrderId: ObjectId;
  salesOrderReference: string;
  customer: SalesOrderRecord['customer'];
  shippingAddress: NonNullable<SalesOrderRecord['shippingAddress']>;
  warehouse: SalesOrderRecord['warehouse'];
  currency: SalesOrderRecord['currency'];
  trackingReference: string | null;
  postedAt: Date;
  lines: {
    lineId: ObjectId;
    salesOrderLineId: ObjectId;
    product: SalesOrderRecord['lines'][number]['product'];
    quantity: Long;
    unitPriceMinor: Long;
    allocations: {
      allocationId: ObjectId;
      reservationId: ObjectId;
      bin: SalesOrderRecord['allocations'][number]['bin'];
      balanceId: ObjectId;
      quantity: Long;
    }[];
  }[];
};
export const shipments = (db: Db) =>
  db.collection<ShipmentRecord>('shipments', { promoteLongs: false });
export function projectShipment(s: ShipmentRecord): Shipment {
  const a = s.shippingAddress;
  return ShipmentSchema.parse({
    id: s._id.toHexString(),
    createdAt: s.createdAt.toISOString(),
    createdBy: projectActor(s.createdBy),
    reference: s.reference,
    operationId: s.operationId.toHexString(),
    salesOrderId: s.salesOrderId.toHexString(),
    salesOrderReference: s.salesOrderReference,
    customer: {
      partyId: s.customer.partyId.toHexString(),
      businessName: s.customer.businessName,
      contactName: s.customer.contactName,
      email: s.customer.email,
      phone: s.customer.phone,
    },
    shippingAddress: {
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
    },
    warehouse: {
      warehouseId: s.warehouse.warehouseId.toHexString(),
      code: s.warehouse.code,
      name: s.warehouse.name,
    },
    currency: s.currency,
    trackingReference: s.trackingReference,
    postedAt: s.postedAt.toISOString(),
    lines: s.lines.map((l) => ({
      lineId: l.lineId.toHexString(),
      salesOrderLineId: l.salesOrderLineId.toHexString(),
      product: {
        productId: l.product.productId.toHexString(),
        sku: l.product.sku,
        name: l.product.name,
        unit: l.product.unit,
      },
      quantity: Number(l.quantity.toString()),
      unitPriceMinor: Number(l.unitPriceMinor.toString()),
      allocations: l.allocations.map((a) => ({
        allocationId: a.allocationId.toHexString(),
        reservationId: a.reservationId.toHexString(),
        bin: {
          binId: a.bin.binId.toHexString(),
          warehouseId: a.bin.warehouseId.toHexString(),
          code: a.bin.code,
          name: a.bin.name,
        },
        balanceId: a.balanceId.toHexString(),
        quantity: Number(a.quantity.toString()),
      })),
    })),
  });
}
export function projectShipmentRow(s: ShipmentRecord): PostedShipmentRow {
  const dto = projectShipment(s);
  return {
    id: dto.id,
    reference: dto.reference,
    salesOrderId: dto.salesOrderId,
    salesOrderReference: dto.salesOrderReference,
    customer: { partyId: dto.customer.partyId, businessName: dto.customer.businessName },
    warehouse: dto.warehouse,
    trackingReference: dto.trackingReference,
    lineCount: dto.lines.length,
    shippedTotal: dto.lines.reduce((n, l) => n + l.quantity, 0),
    postedAt: dto.postedAt,
    postedBy: dto.createdBy,
  };
}
