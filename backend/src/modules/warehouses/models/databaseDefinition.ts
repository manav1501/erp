import {
  archiveConsistent,
  code,
  defineCollection,
  eq,
  isNull,
  master,
  nullable,
  oid,
  scopedIndex,
  text,
} from '../../../infrastructure/database/definitions.js';

export const warehouseDefinition = defineCollection(
  'warehouses',
  { ...master, code, name: text(160), nameKey: text(512), description: nullable(text(500)) },
  [archiveConsistent],
  [
    scopedIndex('uq_warehouses_workspace_code', { code: 1 }, true),
    scopedIndex('ix_warehouses_active', { status: 1, code: 1, _id: 1 }),
  ],
);
export const binDefinition = defineCollection(
  'bins',
  {
    ...master,
    warehouseId: oid,
    code,
    name: nullable(text(120)),
    nameKey: nullable(text(512)),
    description: nullable(text(500)),
  },
  [archiveConsistent, eq(isNull('$name'), isNull('$nameKey'))],
  [
    scopedIndex('uq_bins_workspace_warehouse_code', { warehouseId: 1, code: 1 }, true),
    scopedIndex('ix_bins_parent_status', { warehouseId: 1, status: 1, code: 1, _id: 1 }),
  ],
);
