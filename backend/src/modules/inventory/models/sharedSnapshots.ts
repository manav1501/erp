import { Schema } from 'mongoose';
import {
  ActorSchema,
  CurrencyEmbeddedSchema,
} from '../../../infrastructure/database/schemaPrimitives.js';

export const ProductSnapshotSchema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, required: true },
    productRevision: { type: Schema.Types.BigInt, required: true },
    sku: { type: String, required: true, maxlength: 64 },
    name: { type: String, required: true, maxlength: 160 },
    nameKey: { type: String, required: true, maxlength: 512 },
    unit: { type: String, required: true, maxlength: 24 },
  },
  { _id: false, id: false, strict: 'throw' },
);

export const WarehouseSnapshotSchema = new Schema(
  {
    warehouseId: { type: Schema.Types.ObjectId, required: true },
    code: { type: String, required: true, maxlength: 64 },
    name: { type: String, required: true, maxlength: 160 },
  },
  { _id: false, id: false, strict: 'throw' },
);

export const BinSnapshotSchema = new Schema(
  {
    binId: { type: Schema.Types.ObjectId, required: true },
    warehouseId: { type: Schema.Types.ObjectId, required: true },
    code: { type: String, required: true, maxlength: 64 },
    name: { type: String, default: null, maxlength: 120 },
  },
  { _id: false, id: false, strict: 'throw' },
);

export const PartySnapshotSchema = new Schema(
  {
    partyId: { type: Schema.Types.ObjectId, required: true },
    partyRevision: { type: Schema.Types.BigInt, required: true },
    businessName: { type: String, required: true, maxlength: 160 },
    contactName: { type: String, default: null, maxlength: 120 },
    email: { type: String, default: null, maxlength: 254 },
    phone: { type: String, default: null, maxlength: 40 },
  },
  { _id: false, id: false, strict: 'throw' },
);

export const AddressSnapshotSchema = new Schema(
  {
    addressId: { type: Schema.Types.ObjectId, required: true },
    label: { type: String, required: true, maxlength: 60 },
    recipient: { type: String, default: null, maxlength: 120 },
    line1: { type: String, required: true, maxlength: 160 },
    line2: { type: String, default: null, maxlength: 160 },
    city: { type: String, default: null, maxlength: 100 },
    region: { type: String, default: null, maxlength: 100 },
    postalCode: { type: String, default: null, maxlength: 24 },
    country: { type: String, required: true, maxlength: 2 },
    partyId: { type: Schema.Types.ObjectId, required: true },
    partyRevision: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

export const ActionStampSchema = new Schema(
  {
    operationId: { type: Schema.Types.ObjectId, required: true },
    at: { type: Date, required: true },
    actor: { type: ActorSchema, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

export const SourceRefSchema = new Schema(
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

export const BalanceSnapshotSchema = new Schema(
  {
    balanceId: { type: Schema.Types.ObjectId, required: true },
    revision: { type: Schema.Types.BigInt, required: true },
    onHand: { type: Schema.Types.BigInt, required: true },
    reserved: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

export { CurrencyEmbeddedSchema };
