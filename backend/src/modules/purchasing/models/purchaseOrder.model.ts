import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { purchaseOrderDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';
import {
  ActionStampSchema,
  AddressSnapshotSchema,
  CurrencyEmbeddedSchema,
  PartySnapshotSchema,
  ProductSnapshotSchema,
  WarehouseSnapshotSchema,
} from '../../inventory/models/sharedSnapshots.js';

const POLineSchema = new Schema(
  {
    lineId: { type: Schema.Types.ObjectId, required: true },
    product: { type: ProductSnapshotSchema, required: true },
    ordered: { type: Schema.Types.BigInt, required: true },
    unitCostMinor: { type: Schema.Types.BigInt, required: true },
    lineAmountMinor: { type: Schema.Types.BigInt, required: true },
    received: { type: Schema.Types.BigInt, required: true },
    closedRemainder: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const PurchaseOrderSchema = new Schema(
  {
    ...baseMutableFields(true),
    reference: { type: String, required: true, maxlength: 27 },
    status: {
      type: String,
      enum: ['draft', 'issued', 'partiallyReceived', 'received', 'cancelled', 'closed'],
      required: true,
    },
    supplier: { type: PartySnapshotSchema, required: true },
    supplierAddress: { type: AddressSnapshotSchema, default: null },
    warehouse: { type: WarehouseSnapshotSchema, required: true },
    expectedDate: { type: String, required: true, maxlength: 10 },
    currency: { type: CurrencyEmbeddedSchema, required: true },
    lines: { type: [POLineSchema], required: true },
    issued: { type: ActionStampSchema, default: null },
    cancelled: { type: ActionStampSchema, default: null },
    closure: {
      type: new Schema(
        {
          action: { type: ActionStampSchema, required: true },
          reason: { type: String, required: true, maxlength: 500 },
        },
        { _id: false, id: false, strict: 'throw' },
      ),
      default: null,
    },
  },
  { ...stockroomSchemaOptions, collection: 'purchase_orders' },
);

applyModelDefinition(POLineSchema, purchaseOrderDefinition);

export type PurchaseOrderDocument = { _id: Schema.Types.ObjectId; reference: string };

export function getPurchaseOrderModel(connection: Connection): Model<PurchaseOrderDocument> {
  return (
    connection.models.PurchaseOrder ||
    connection.model<PurchaseOrderDocument>('PurchaseOrder', PurchaseOrderSchema)
  );
}
