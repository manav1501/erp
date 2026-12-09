import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { operationDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  baseImmutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';
import {
  ProductSnapshotSchema,
  SourceRefSchema,
  WarehouseSnapshotSchema,
  BinSnapshotSchema,
} from './sharedSnapshots.js';

const OpeningLineSchema = new Schema(
  {
    lineId: { type: Schema.Types.ObjectId, required: true },
    product: { type: ProductSnapshotSchema, required: true },
    warehouse: { type: WarehouseSnapshotSchema, required: true },
    bin: { type: BinSnapshotSchema, required: true },
    balanceId: { type: Schema.Types.ObjectId, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const OpeningSourceSchema = new Schema(
  {
    reference: { type: String, required: true, maxlength: 27 },
    reason: { type: String, required: true, maxlength: 500 },
    lines: { type: [OpeningLineSchema], required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const OperationResultSchema = new Schema(
  {
    sourceRevision: { type: Schema.Types.BigInt, default: null },
    sourceStatus: { type: String, default: null, maxlength: 24 },
    receiptId: { type: Schema.Types.ObjectId, default: null },
    shipmentId: { type: Schema.Types.ObjectId, default: null },
    movementIds: { type: [Schema.Types.ObjectId], required: true, default: [] },
    reservationIds: { type: [Schema.Types.ObjectId], required: true, default: [] },
    salesOrderEventId: { type: Schema.Types.ObjectId, default: null },
  },
  { _id: false, id: false, strict: 'throw' },
);

const PostingOperationSchema = new Schema(
  {
    ...baseImmutableFields(),
    operationKey: { type: String, required: true, maxlength: 36 },
    action: {
      type: String,
      enum: [
        'opening.post',
        'purchase.issue',
        'purchase.cancel',
        'purchase.close',
        'purchase.receive',
        'sales.confirm',
        'sales.pick',
        'sales.cancel',
        'sales.ship',
        'transfer.dispatch',
        'transfer.receive',
        'transfer.cancel',
        'count.post',
      ],
      required: true,
    },
    status: { type: String, enum: ['accepted'], required: true },
    intentVersion: { type: Schema.Types.Int32, required: true, default: 1 },
    intentDigest: { type: String, required: true, maxlength: 64 },
    source: { type: SourceRefSchema, required: true },
    acceptedAt: { type: Date, required: true },
    result: { type: OperationResultSchema, required: true },
    opening: { type: OpeningSourceSchema, default: null },
  },
  { ...stockroomSchemaOptions, collection: 'posting_operations' },
);

applyModelDefinition(OpeningLineSchema, operationDefinition);

export type PostingOperationDocument = { _id: Schema.Types.ObjectId };

export function getPostingOperationModel(connection: Connection): Model<PostingOperationDocument> {
  return (
    connection.models.PostingOperation ||
    connection.model<PostingOperationDocument>('PostingOperation', PostingOperationSchema)
  );
}
