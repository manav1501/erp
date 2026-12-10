import {
  archiveConsistent,
  bool,
  code,
  currency,
  defineCollection,
  master,
  minor,
  nullable,
  qty,
  scopedIndex,
  text,
} from '../../../infrastructure/database/definitions.js';

export const productDefinition = defineCollection(
  'products',
  {
    ...master,
    sku: code,
    name: text(160),
    nameKey: text(512),
    category: nullable(text(80)),
    unit: text(24),
    lowStockThreshold: qty,
    defaultPurchaseCostMinor: minor,
    defaultSalesPriceMinor: minor,
    currency,
    unitLocked: bool,
  },
  [archiveConsistent],
  [
    scopedIndex('uq_products_workspace_sku', { sku: 1 }, true),
    scopedIndex('ix_products_status_sku', { status: 1, sku: 1, _id: 1 }),
    scopedIndex('ix_products_status_name', { status: 1, nameKey: 1, sku: 1, _id: 1 }),
  ],
);
