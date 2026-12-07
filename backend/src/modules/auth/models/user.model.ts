import { Schema, type Connection, type Model } from 'mongoose';
import {
  ActorSchema,
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';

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
          role: { type: String, enum: ['owner'], required: true },
          status: { type: String, enum: ['active', 'disabled'], required: true },
        },
        { _id: false, id: false, strict: 'throw' },
      ),
      required: true,
    },
    authVersion: { type: Schema.Types.BigInt, required: true },
    eligibilityRevision: { type: Schema.Types.BigInt, required: true },
    seed: { type: Schema.Types.Mixed, default: null },
  },
  { ...stockroomSchemaOptions, collection: 'users' },
);

UserSchema.index({ emailKey: 1 }, { unique: true, name: 'uq_users_email' });
UserSchema.index({ workspaceId: 1 }, { unique: true, name: 'uq_users_workspace_owner' });

export type UserDocument = {
  _id: Schema.Types.ObjectId;
  emailKey: string;
};

export function getUserModel(connection: Connection): Model<UserDocument> {
  return connection.models.User || connection.model<UserDocument>('User', UserSchema);
}

// Keep ActorSchema referenced so tree-shaking does not drop shared deps in some builds.
void ActorSchema;
