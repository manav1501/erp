import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { balanceDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';

const FirstUseSchema = new Schema(
  {
    operationId: { type: Schema.Types.ObjectId, required: true },
    action: {
      type: String,
      enum: [
        'opening.post',
        'purchase.receive',
        'sales.confirm',
        'transfer.dispatch',
        'transfer.receive',
        'count.post',
      ],
      required: true,
    },
    at: { type: Date, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const StockBalanceSchema = new Schema(
  {
    ...baseMutableFields(true),
    productId: { type: Schema.Types.ObjectId, required: true },
    warehouseId: { type: Schema.Types.ObjectId, required: true },
    binId: { type: Schema.Types.ObjectId, required: true },
    onHand: { type: Schema.Types.BigInt, required: true },
    reserved: { type: Schema.Types.BigInt, required: true },
    controlRevision: { type: Schema.Types.BigInt, required: true },
    firstUse: { type: FirstUseSchema, default: null },
  },
  { ...stockroomSchemaOptions, collection: 'stock_balances' },
);

StockBalanceSchema.index(
  { workspaceId: 1, 'seed.datasetKey': 1, 'seed.entityKey': 1 },
  {
    unique: true,
    name: 'uq_stock_balances_seed',
    partialFilterExpression: {
      'seed.datasetKey': { $type: 'string' },
      'seed.entityKey': { $type: 'string' },
    },
  },
);

applyModelDefinition(FirstUseSchema, balanceDefinition);

export type StockBalanceDocument = { _id: Schema.Types.ObjectId };

export function getStockBalanceModel(connection: Connection): Model<StockBalanceDocument> {
  return (
    connection.models.StockBalance ||
    connection.model<StockBalanceDocument>('StockBalance', StockBalanceSchema)
  );
}
