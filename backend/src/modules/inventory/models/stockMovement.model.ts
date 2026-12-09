import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { movementDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  baseImmutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';
import {
  BinSnapshotSchema,
  ProductSnapshotSchema,
  SourceRefSchema,
  WarehouseSnapshotSchema,
} from './sharedSnapshots.js';

const StockMovementSchema = new Schema(
  {
    ...baseImmutableFields(),
    operationId: { type: Schema.Types.ObjectId, required: true },
    source: { type: SourceRefSchema, required: true },
    sourceLineId: { type: Schema.Types.ObjectId, required: true },
    contributionId: { type: Schema.Types.ObjectId, required: true },
    leg: {
      type: String,
      enum: ['opening', 'receipt', 'shipment', 'dispatch', 'transferReceipt', 'adjustment'],
      required: true,
    },
    type: {
      type: String,
      enum: [
        'opening',
        'purchaseReceipt',
        'salesShipment',
        'transferDispatch',
        'transferReceipt',
        'countAdjustment',
      ],
      required: true,
    },
    product: { type: ProductSnapshotSchema, required: true },
    warehouse: { type: WarehouseSnapshotSchema, required: true },
    bin: { type: BinSnapshotSchema, required: true },
    balanceId: { type: Schema.Types.ObjectId, required: true },
    quantityDelta: { type: Schema.Types.BigInt, required: true },
    reason: { type: String, default: null, maxlength: 500 },
    counterpartWarehouse: { type: WarehouseSnapshotSchema, default: null },
    postedAt: { type: Date, required: true },
  },
  { ...stockroomSchemaOptions, collection: 'stock_movements' },
);

applyModelDefinition(StockMovementSchema, movementDefinition);

export type StockMovementDocument = { _id: Schema.Types.ObjectId };

export function getStockMovementModel(connection: Connection): Model<StockMovementDocument> {
  return (
    connection.models.StockMovement ||
    connection.model<StockMovementDocument>('StockMovement', StockMovementSchema)
  );
}
