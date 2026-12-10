import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { transferDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';
import {
  ActionStampSchema,
  BinSnapshotSchema,
  ProductSnapshotSchema,
  WarehouseSnapshotSchema,
} from '../../inventory/models/sharedSnapshots.js';

const TransferSourceAllocationSchema = new Schema(
  {
    allocationId: { type: Schema.Types.ObjectId, required: true },
    bin: { type: BinSnapshotSchema, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
    balanceId: { type: Schema.Types.ObjectId, default: null },
  },
  { _id: false, id: false, strict: 'throw' },
);

const TransferDestinationPlacementSchema = new Schema(
  {
    placementId: { type: Schema.Types.ObjectId, required: true },
    bin: { type: BinSnapshotSchema, required: true },
    balanceId: { type: Schema.Types.ObjectId, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const TransferLineSchema = new Schema(
  {
    lineId: { type: Schema.Types.ObjectId, required: true },
    product: { type: ProductSnapshotSchema, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
    sourceAllocations: { type: [TransferSourceAllocationSchema], required: true },
    destinationPlacements: {
      type: [TransferDestinationPlacementSchema],
      required: true,
      default: [],
    },
  },
  { _id: false, id: false, strict: 'throw' },
);

const TransferSchema = new Schema(
  {
    ...baseMutableFields(true),
    reference: { type: String, required: true, maxlength: 27 },
    status: {
      type: String,
      enum: ['draft', 'inTransit', 'received', 'cancelled'],
      required: true,
    },
    sourceWarehouse: { type: WarehouseSnapshotSchema, required: true },
    destinationWarehouse: { type: WarehouseSnapshotSchema, required: true },
    lines: { type: [TransferLineSchema], required: true },
    dispatch: { type: ActionStampSchema, default: null },
    receipt: { type: ActionStampSchema, default: null },
    cancellation: { type: ActionStampSchema, default: null },
  },
  { ...stockroomSchemaOptions, collection: 'transfers' },
);

applyModelDefinition(TransferSourceAllocationSchema, transferDefinition);

export type TransferDocument = { _id: Schema.Types.ObjectId };

export function getTransferModel(connection: Connection): Model<TransferDocument> {
  return (
    connection.models.Transfer || connection.model<TransferDocument>('Transfer', TransferSchema)
  );
}
