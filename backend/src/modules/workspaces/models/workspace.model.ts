import { Schema, type Connection, type Model } from 'mongoose';
import {
  ActorSchema,
  CurrencyEmbeddedSchema,
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';

const LastPlanChangeSchema = new Schema(
  {
    from: { type: String, enum: ['starter', 'pro'], required: true },
    to: { type: String, enum: ['starter', 'pro'], required: true },
    at: { type: Date, required: true },
    actor: { type: ActorSchema, required: true },
    planRevision: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const SourceRefSchema = new Schema(
  {
    type: {
      type: String,
      enum: [
        'opening',
        'purchaseOrder',
        'receipt',
        'salesOrder',
        'shipment',
        'transfer',
        'stockCount',
      ],
      required: true,
    },
    id: { type: Schema.Types.ObjectId, required: true },
    reference: { type: String, required: true, maxlength: 27 },
  },
  { _id: false, id: false, strict: 'throw' },
);

const CurrencyLockSchema = new Schema(
  {
    source: { type: SourceRefSchema, required: true },
    operationId: { type: Schema.Types.ObjectId, required: true },
    at: { type: Date, required: true },
    actor: { type: ActorSchema, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const WorkspaceSchema = new Schema(
  {
    ...baseMutableFields(false),
    kind: { type: String, enum: ['private', 'demo'], required: true },
    status: { type: String, enum: ['active', 'disabled'], required: true },
    name: { type: String, required: true, maxlength: 120 },
    timezone: { type: String, required: true, maxlength: 100 },
    currency: { type: CurrencyEmbeddedSchema, required: true },
    plan: { type: String, enum: ['starter', 'pro'], required: true },
    subscriptionMode: { type: String, enum: ['simulated'], required: true, default: 'simulated' },
    planRevision: { type: Schema.Types.BigInt, required: true },
    lastPlanChange: { type: LastPlanChangeSchema, default: null },
    currencyLock: { type: CurrencyLockSchema, default: null },
    eligibilityRevision: { type: Schema.Types.BigInt, required: true },
    planControlRevision: { type: Schema.Types.BigInt, required: true },
    currencyControlRevision: { type: Schema.Types.BigInt, required: true },
  },
  { ...stockroomSchemaOptions, collection: 'workspaces' },
);

WorkspaceSchema.index(
  { 'seed.datasetKey': 1, 'seed.entityKey': 1 },
  {
    unique: true,
    name: 'uq_workspaces_seed',
    partialFilterExpression: {
      'seed.datasetKey': { $type: 'string' },
      'seed.entityKey': { $type: 'string' },
    },
  },
);

export type WorkspaceDocument = { _id: Schema.Types.ObjectId };

export function getWorkspaceModel(connection: Connection): Model<WorkspaceDocument> {
  return (
    connection.models.Workspace || connection.model<WorkspaceDocument>('Workspace', WorkspaceSchema)
  );
}
