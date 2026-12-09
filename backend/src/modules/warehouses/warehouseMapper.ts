import type { Warehouse } from '@stockroom/contracts';
import { projectActor } from '../products/productMapper.js';
import type { WarehouseRecord } from './warehouseRepository.js';

function projectArchived(archived: WarehouseRecord['archived']) {
  return archived
    ? { at: archived.at.toISOString(), actor: projectActor(archived.actor) }
    : null;
}

/** D29 warehouse record → D30 Warehouse DTO; internal controls and actor user IDs stay private. */
export function projectWarehouse(record: WarehouseRecord): Warehouse {
  return {
    id: record._id.toHexString(),
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
    revision: record.revision.toString(),
    code: record.code,
    name: record.name,
    description: record.description,
    status: record.status,
    archived: projectArchived(record.archived),
  };
}

/** D29 WarehouseSnapshot captured from the reviewed descriptive version. */
export function warehouseSnapshot(record: WarehouseRecord) {
  return { warehouseId: record._id, code: record.code, name: record.name };
}
