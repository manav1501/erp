import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { warehouseDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  ArchiveSchema,
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';

const WarehouseSchema = new Schema(
  {
    ...baseMutableFields(true),
    code: { type: String, required: true, maxlength: 64 },
    name: { type: String, required: true, maxlength: 160 },
    nameKey: { type: String, required: true, maxlength: 512 },
    description: { type: String, default: null, maxlength: 500 },
    status: { type: String, enum: ['active', 'archived'], required: true },
    archived: { type: ArchiveSchema, default: null },
    eligibilityRevision: { type: Schema.Types.BigInt, required: true },
  },
  { ...stockroomSchemaOptions, collection: 'warehouses' },
);

WarehouseSchema.index(
  { workspaceId: 1, 'seed.datasetKey': 1, 'seed.entityKey': 1 },
  {
    unique: true,
    name: 'uq_warehouses_seed',
    partialFilterExpression: {
      'seed.datasetKey': { $type: 'string' },
      'seed.entityKey': { $type: 'string' },
    },
  },
);

applyModelDefinition(WarehouseSchema, warehouseDefinition);

export type WarehouseDocument = { _id: Schema.Types.ObjectId; code: string };

export function getWarehouseModel(connection: Connection): Model<WarehouseDocument> {
  return (
    connection.models.Warehouse || connection.model<WarehouseDocument>('Warehouse', WarehouseSchema)
  );
}
