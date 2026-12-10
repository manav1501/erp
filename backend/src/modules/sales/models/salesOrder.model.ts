import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { salesOrderDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';
import {
  ActionStampSchema,
  AddressSnapshotSchema,
  BinSnapshotSchema,
  CurrencyEmbeddedSchema,
  PartySnapshotSchema,
  ProductSnapshotSchema,
  WarehouseSnapshotSchema,
} from '../../inventory/models/sharedSnapshots.js';

const SOLineSchema = new Schema(
  {
    lineId: { type: Schema.Types.ObjectId, required: true },
    product: { type: ProductSnapshotSchema, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
    unitPriceMinor: { type: Schema.Types.BigInt, required: true },
    lineAmountMinor: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const SOAllocationSchema = new Schema(
  {
    allocationId: { type: Schema.Types.ObjectId, required: true },
    salesOrderLineId: { type: Schema.Types.ObjectId, required: true },
    productId: { type: Schema.Types.ObjectId, required: true },
    bin: { type: BinSnapshotSchema, required: true },
    balanceId: { type: Schema.Types.ObjectId, required: true },
    reservationId: { type: Schema.Types.ObjectId, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const AllocationAcknowledgementSchema = new Schema(
  {
    allocationId: { type: Schema.Types.ObjectId, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const SalesOrderSchema = new Schema(
  {
    ...baseMutableFields(true),
    reference: { type: String, required: true, maxlength: 27 },
    status: {
      type: String,
      enum: ['draft', 'confirmed', 'picked', 'shipped', 'cancelled'],
      required: true,
    },
    customer: { type: PartySnapshotSchema, required: true },
    shippingAddress: { type: AddressSnapshotSchema, default: null },
    warehouse: { type: WarehouseSnapshotSchema, required: true },
    shipDate: { type: String, required: true, maxlength: 10 },
    currency: { type: CurrencyEmbeddedSchema, required: true },
    lines: { type: [SOLineSchema], required: true },
    allocations: { type: [SOAllocationSchema], required: true, default: [] },
    confirmed: { type: ActionStampSchema, default: null },
    picked: { type: ActionStampSchema, default: null },
    shipped: { type: ActionStampSchema, default: null },
    shipmentId: { type: Schema.Types.ObjectId, default: null },
    cancellation: {
      type: new Schema(
        {
          action: { type: ActionStampSchema, required: true },
          returns: { type: [AllocationAcknowledgementSchema], required: true, default: [] },
        },
        { _id: false, id: false, strict: 'throw' },
      ),
      default: null,
    },
  },
  { ...stockroomSchemaOptions, collection: 'sales_orders' },
);

applyModelDefinition(SalesOrderSchema, salesOrderDefinition);

export type SalesOrderDocument = { _id: Schema.Types.ObjectId };

export function getSalesOrderModel(connection: Connection): Model<SalesOrderDocument> {
  return (
    connection.models.SalesOrder ||
    connection.model<SalesOrderDocument>('SalesOrder', SalesOrderSchema)
  );
}
