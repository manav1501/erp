import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { binDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  ArchiveSchema,
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';

const BinSchema = new Schema(
  {
    ...baseMutableFields(true),
    warehouseId: { type: Schema.Types.ObjectId, required: true },
    code: { type: String, required: true, maxlength: 64 },
    name: { type: String, default: null, maxlength: 120 },
    nameKey: { type: String, default: null, maxlength: 512 },
    description: { type: String, default: null, maxlength: 500 },
    status: { type: String, enum: ['active', 'archived'], required: true },
    archived: { type: ArchiveSchema, default: null },
    eligibilityRevision: { type: Schema.Types.BigInt, required: true },
  },
  { ...stockroomSchemaOptions, collection: 'bins' },
);

BinSchema.index(
  { workspaceId: 1, 'seed.datasetKey': 1, 'seed.entityKey': 1 },
  {
    unique: true,
    name: 'uq_bins_seed',
    partialFilterExpression: {
      'seed.datasetKey': { $type: 'string' },
      'seed.entityKey': { $type: 'string' },
    },
  },
);

applyModelDefinition(BinSchema, binDefinition);

export type BinDocument = { _id: Schema.Types.ObjectId; code: string };

export function getBinModel(connection: Connection): Model<BinDocument> {
  return connection.models.Bin || connection.model<BinDocument>('Bin', BinSchema);
}
