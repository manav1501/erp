import type { Bin } from '@stockroom/contracts';
import { projectActor } from '../products/productMapper.js';
import type { BinRecord } from './warehouseRepository.js';

/** D29 bin record → D30 Bin DTO; internal controls and actor user IDs stay private. */
export function projectBin(record: BinRecord): Bin {
  return {
    id: record._id.toHexString(),
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
    revision: record.revision.toString(),
    warehouseId: record.warehouseId.toHexString(),
    code: record.code,
    name: record.name,
    description: record.description,
    status: record.status,
    archived: record.archived
      ? { at: record.archived.at.toISOString(), actor: projectActor(record.archived.actor) }
      : null,
  };
}

/** D29 BinSnapshot captured from the reviewed descriptive version. */
export function binSnapshot(record: BinRecord) {
  return {
    binId: record._id,
    warehouseId: record.warehouseId,
    code: record.code,
    name: record.name,
  };
}
