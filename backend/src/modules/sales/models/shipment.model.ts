import { Schema, type Connection, type Model } from 'mongoose';
import {
  baseImmutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';
import {
  AddressSnapshotSchema,
  BinSnapshotSchema,
  CurrencyEmbeddedSchema,
  PartySnapshotSchema,
  ProductSnapshotSchema,
  WarehouseSnapshotSchema,
} from '../../inventory/models/sharedSnapshots.js';

const ShippedAllocationSchema = new Schema(
  {
    allocationId: { type: Schema.Types.ObjectId, required: true },
    reservationId: { type: Schema.Types.ObjectId, required: true },
    bin: { type: BinSnapshotSchema, required: true },
    balanceId: { type: Schema.Types.ObjectId, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const ShipmentLineSchema = new Schema(
  {
    lineId: { type: Schema.Types.ObjectId, required: true },
    salesOrderLineId: { type: Schema.Types.ObjectId, required: true },
    product: { type: ProductSnapshotSchema, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
    unitPriceMinor: { type: Schema.Types.BigInt, required: true },
    allocations: { type: [ShippedAllocationSchema], required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const ShipmentSchema = new Schema(
  {
    ...baseImmutableFields(),
    reference: { type: String, required: true, maxlength: 27 },
    operationId: { type: Schema.Types.ObjectId, required: true },
    salesOrderId: { type: Schema.Types.ObjectId, required: true },
    salesOrderReference: { type: String, required: true, maxlength: 27 },
    customer: { type: PartySnapshotSchema, required: true },
    shippingAddress: { type: AddressSnapshotSchema, required: true },
    warehouse: { type: WarehouseSnapshotSchema, required: true },
    currency: { type: CurrencyEmbeddedSchema, required: true },
    trackingReference: { type: String, default: null, maxlength: 120 },
    postedAt: { type: Date, required: true },
    lines: { type: [ShipmentLineSchema], required: true },
  },
  { ...stockroomSchemaOptions, collection: 'shipments' },
);

ShipmentSchema.index(
  { workspaceId: 1, reference: 1 },
  { unique: true, name: 'uq_shipments_reference' },
);
ShipmentSchema.index(
  { workspaceId: 1, salesOrderId: 1 },
  { unique: true, name: 'uq_shipments_order' },
);
ShipmentSchema.index(
  { workspaceId: 1, operationId: 1 },
  { unique: true, name: 'uq_shipments_operation' },
);

export type ShipmentDocument = { _id: Schema.Types.ObjectId };

export function getShipmentModel(connection: Connection): Model<ShipmentDocument> {
  return (
    connection.models.Shipment || connection.model<ShipmentDocument>('Shipment', ShipmentSchema)
  );
}
