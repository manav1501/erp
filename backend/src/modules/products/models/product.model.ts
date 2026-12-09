import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { productDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  ArchiveSchema,
  CurrencyEmbeddedSchema,
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';

const ProductSchema = new Schema(
  {
    ...baseMutableFields(true),
    sku: { type: String, required: true, maxlength: 64 },
    name: { type: String, required: true, maxlength: 160 },
    nameKey: { type: String, required: true, maxlength: 512 },
    category: { type: String, default: null, maxlength: 80 },
    unit: { type: String, required: true, maxlength: 24 },
    lowStockThreshold: { type: Schema.Types.BigInt, required: true },
    defaultPurchaseCostMinor: { type: Schema.Types.BigInt, required: true },
    defaultSalesPriceMinor: { type: Schema.Types.BigInt, required: true },
    currency: { type: CurrencyEmbeddedSchema, required: true },
    unitLocked: { type: Boolean, required: true, default: false },
    status: { type: String, enum: ['active', 'archived'], required: true },
    archived: { type: ArchiveSchema, default: null },
    eligibilityRevision: { type: Schema.Types.BigInt, required: true },
  },
  { ...stockroomSchemaOptions, collection: 'products' },
);

ProductSchema.index(
  { workspaceId: 1, 'seed.datasetKey': 1, 'seed.entityKey': 1 },
  {
    unique: true,
    name: 'uq_products_seed',
    partialFilterExpression: {
      'seed.datasetKey': { $type: 'string' },
      'seed.entityKey': { $type: 'string' },
    },
  },
);

applyModelDefinition(ProductSchema, productDefinition);

export type ProductDocument = { _id: Schema.Types.ObjectId; sku: string };

export function getProductModel(connection: Connection): Model<ProductDocument> {
  return connection.models.Product || connection.model<ProductDocument>('Product', ProductSchema);
}
