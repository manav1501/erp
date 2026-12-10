import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { customerDefinition } from '../../contacts/databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  ArchiveSchema,
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';

const AddressEntrySchema = new Schema(
  {
    addressId: { type: Schema.Types.ObjectId, required: true },
    label: { type: String, required: true, maxlength: 60 },
    labelKey: { type: String, required: true, maxlength: 512 },
    recipient: { type: String, default: null, maxlength: 120 },
    line1: { type: String, required: true, maxlength: 160 },
    line2: { type: String, default: null, maxlength: 160 },
    city: { type: String, default: null, maxlength: 100 },
    region: { type: String, default: null, maxlength: 100 },
    postalCode: { type: String, default: null, maxlength: 24 },
    country: { type: String, required: true, maxlength: 2 },
  },
  { _id: false, id: false, strict: 'throw' },
);

const CustomerSchema = new Schema(
  {
    ...baseMutableFields(true),
    businessName: { type: String, required: true, maxlength: 160 },
    businessNameKey: { type: String, required: true, maxlength: 512 },
    contactName: { type: String, default: null, maxlength: 120 },
    contactNameKey: { type: String, default: null, maxlength: 512 },
    email: { type: String, default: null, maxlength: 254 },
    emailKey: { type: String, default: null, maxlength: 254 },
    phone: { type: String, default: null, maxlength: 40 },
    addresses: { type: [AddressEntrySchema], required: true, default: [] },
    primaryAddressId: { type: Schema.Types.ObjectId, default: null },
    defaultShippingAddressId: { type: Schema.Types.ObjectId, default: null },
    status: { type: String, enum: ['active', 'archived'], required: true },
    archived: { type: ArchiveSchema, default: null },
    eligibilityRevision: { type: Schema.Types.BigInt, required: true },
  },
  { ...stockroomSchemaOptions, collection: 'customers' },
);

CustomerSchema.index(
  { workspaceId: 1, 'seed.datasetKey': 1, 'seed.entityKey': 1 },
  {
    unique: true,
    name: 'uq_customers_seed',
    partialFilterExpression: {
      'seed.datasetKey': { $type: 'string' },
      'seed.entityKey': { $type: 'string' },
    },
  },
);

applyModelDefinition(AddressEntrySchema, customerDefinition);

export type CustomerDocument = { _id: Schema.Types.ObjectId };

export function getCustomerModel(connection: Connection): Model<CustomerDocument> {
  return (
    connection.models.Customer || connection.model<CustomerDocument>('Customer', CustomerSchema)
  );
}
