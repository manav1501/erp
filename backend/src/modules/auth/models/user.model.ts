import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { userDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  SeedSchema,
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';

const MEMBERSHIP_ROLES = [
  'owner',
  'warehouseManager',
  'warehouseOperator',
  'purchasingCoordinator',
  'salesCoordinator',
  'auditor',
] as const;

const UserSchema = new Schema(
  {
    ...baseMutableFields(true),
    name: { type: String, required: true, maxlength: 120 },
    email: { type: String, required: true, maxlength: 254 },
    emailKey: { type: String, required: true, maxlength: 254 },
    passwordHash: { type: String, required: true, maxlength: 512 },
    status: { type: String, enum: ['active', 'disabled'], required: true },
    membership: {
      type: new Schema(
        {
          role: { type: String, enum: [...MEMBERSHIP_ROLES], required: true },
          status: { type: String, enum: ['active', 'disabled'], required: true },
          assignedWarehouseIds: {
            type: [{ type: Schema.Types.ObjectId }],
            default: [],
            required: true,
          },
        },
        { _id: false, id: false, strict: 'throw' },
      ),
      required: true,
    },
    authVersion: { type: Schema.Types.BigInt, required: true },
    eligibilityRevision: { type: Schema.Types.BigInt, required: true },
    seed: { type: SeedSchema, default: null, validate: (value: unknown) => value === null },
  },
  { ...stockroomSchemaOptions, collection: 'users' },
);

UserSchema.index(
  { workspaceId: 1 },
  {
    unique: true,
    name: 'uq_users_workspace_owner',
    partialFilterExpression: { 'membership.role': 'owner' },
  },
);
UserSchema.index({ workspaceId: 1 }, { name: 'ix_users_workspace' });
UserSchema.index({ emailKey: 1 }, { unique: true, name: 'uq_users_email' });

applyModelDefinition(UserSchema, userDefinition);

export type UserDocument = {
  _id: Schema.Types.ObjectId;
  emailKey: string;
};

export function getUserModel(connection: Connection): Model<UserDocument> {
  return connection.models.User || connection.model<UserDocument>('User', UserSchema);
}
