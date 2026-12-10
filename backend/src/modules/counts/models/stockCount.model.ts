import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { stockCountDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  ActorSchema,
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';
import {
  ActionStampSchema,
  BalanceSnapshotSchema,
  BinSnapshotSchema,
  ProductSnapshotSchema,
  WarehouseSnapshotSchema,
} from '../../inventory/models/sharedSnapshots.js';

const ReviewStampSchema = new Schema(
  {
    at: { type: Date, required: true },
    actor: { type: ActorSchema, required: true },
    reviewedRevision: { type: Schema.Types.BigInt, required: true },
    generation: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const CountLineSchema = new Schema(
  {
    lineId: { type: Schema.Types.ObjectId, required: true },
    product: { type: ProductSnapshotSchema, required: true },
    initialSnapshot: { type: BalanceSnapshotSchema, required: true },
    snapshot: { type: BalanceSnapshotSchema, required: true },
    counted: { type: Schema.Types.BigInt, default: null },
    variance: { type: Schema.Types.BigInt, default: null },
  },
  { _id: false, id: false, strict: 'throw' },
);

const StockCountSchema = new Schema(
  {
    ...baseMutableFields(true),
    reference: { type: String, required: true, maxlength: 27 },
    status: {
      type: String,
      enum: ['draft', 'reviewed', 'posted', 'cancelled'],
      required: true,
    },
    warehouse: { type: WarehouseSnapshotSchema, required: true },
    bin: { type: BinSnapshotSchema, required: true },
    initialCapturedAt: { type: Date, required: true },
    capturedAt: { type: Date, required: true },
    snapshotGeneration: { type: Schema.Types.BigInt, required: true },
    lines: { type: [CountLineSchema], required: true },
    reason: { type: String, default: null, maxlength: 500 },
    review: { type: ReviewStampSchema, default: null },
    posted: { type: ActionStampSchema, default: null },
    cancelled: {
      type: new Schema(
        {
          at: { type: Date, required: true },
          actor: { type: ActorSchema, required: true },
        },
        { _id: false, id: false, strict: 'throw' },
      ),
      default: null,
    },
  },
  { ...stockroomSchemaOptions, collection: 'stock_counts' },
);

applyModelDefinition(ReviewStampSchema, stockCountDefinition);

export type StockCountDocument = { _id: Schema.Types.ObjectId };

export function getStockCountModel(connection: Connection): Model<StockCountDocument> {
  return (
    connection.models.StockCount ||
    connection.model<StockCountDocument>('StockCount', StockCountSchema)
  );
}
