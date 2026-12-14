import { Schema, type SchemaDefinition, type SchemaOptions } from 'mongoose';

/** Shared Mongoose options for Stockroom application collections (D29). */
export const stockroomSchemaOptions: SchemaOptions = {
  strict: 'throw',
  versionKey: false,
  minimize: false,
  autoIndex: false,
  autoCreate: false,
  timestamps: false,
};

export const ActorSchema = new Schema(
  {
    kind: {
      type: String,
      enum: [
        'owner',
        'warehouseManager',
        'warehouseOperator',
        'purchasingCoordinator',
        'salesCoordinator',
        'auditor',
        'operator',
        'seed',
      ],
      required: true,
    },
    userId: { type: Schema.Types.ObjectId, default: null },
    displayName: { type: String, required: true, maxlength: 120 },
  },
  { _id: false, id: false, strict: 'throw' },
);

export const SeedSchema = new Schema(
  {
    datasetKey: { type: String, required: true, maxlength: 80 },
    entityKey: { type: String, required: true, maxlength: 160 },
    version: { type: Schema.Types.Int32, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

export const CurrencyEmbeddedSchema = new Schema(
  {
    code: {
      type: String,
      enum: ['INR', 'USD', 'EUR', 'GBP', 'CAD', 'AUD', 'SGD', 'AED', 'JPY'],
      required: true,
    },
    minorUnit: { type: Schema.Types.Int32, enum: [0, 2], required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

export const ArchiveSchema = new Schema(
  {
    at: { type: Date, required: true },
    actor: { type: ActorSchema, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

export function baseMutableFields(includeWorkspaceId: boolean): SchemaDefinition {
  const fields: SchemaDefinition = {
    schemaVersion: { type: Schema.Types.Int32, required: true, default: 1 },
    createdAt: { type: Date, required: true },
    createdBy: { type: ActorSchema, required: true },
    seed: { type: SeedSchema, default: null },
    updatedAt: { type: Date, required: true },
    updatedBy: { type: ActorSchema, required: true },
    revision: { type: Schema.Types.BigInt, required: true },
  };
  if (includeWorkspaceId) {
    fields.workspaceId = { type: Schema.Types.ObjectId, required: true };
  }
  return fields;
}

export function baseImmutableFields(): SchemaDefinition {
  return {
    schemaVersion: { type: Schema.Types.Int32, required: true, default: 1 },
    workspaceId: { type: Schema.Types.ObjectId, required: true },
    createdAt: { type: Date, required: true },
    createdBy: { type: ActorSchema, required: true },
    seed: { type: SeedSchema, default: null },
  };
}
