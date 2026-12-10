import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { receiptDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  baseImmutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';
import {
  BinSnapshotSchema,
  CurrencyEmbeddedSchema,
  PartySnapshotSchema,
  ProductSnapshotSchema,
  WarehouseSnapshotSchema,
} from '../../inventory/models/sharedSnapshots.js';

const ReceiptPlacementSchema = new Schema(
  {
    placementId: { type: Schema.Types.ObjectId, required: true },
    bin: { type: BinSnapshotSchema, required: true },
    balanceId: { type: Schema.Types.ObjectId, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const ReceiptLineSchema = new Schema(
  {
    lineId: { type: Schema.Types.ObjectId, required: true },
    purchaseOrderLineId: { type: Schema.Types.ObjectId, required: true },
    product: { type: ProductSnapshotSchema, required: true },
    unitCostMinor: { type: Schema.Types.BigInt, required: true },
    received: { type: Schema.Types.BigInt, required: true },
    placements: { type: [ReceiptPlacementSchema], required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const ReceiptSchema = new Schema(
  {
    ...baseImmutableFields(),
    reference: { type: String, required: true, maxlength: 27 },
    operationId: { type: Schema.Types.ObjectId, required: true },
    purchaseOrderId: { type: Schema.Types.ObjectId, required: true },
    purchaseOrderReference: { type: String, required: true, maxlength: 27 },
    supplier: { type: PartySnapshotSchema, required: true },
    warehouse: { type: WarehouseSnapshotSchema, required: true },
    currency: { type: CurrencyEmbeddedSchema, required: true },
    postedAt: { type: Date, required: true },
    lines: { type: [ReceiptLineSchema], required: true },
  },
  { ...stockroomSchemaOptions, collection: 'receipts' },
);

ReceiptSchema.index(
  { workspaceId: 1, operationId: 1 },
  { unique: true, name: 'uq_receipts_operation' },
);

applyModelDefinition(ReceiptPlacementSchema, receiptDefinition);

export type ReceiptDocument = { _id: Schema.Types.ObjectId };

export function getReceiptModel(connection: Connection): Model<ReceiptDocument> {
  return connection.models.Receipt || connection.model<ReceiptDocument>('Receipt', ReceiptSchema);
}
