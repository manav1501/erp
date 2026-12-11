import { domainId, creationSeed } from '../workspaces/domainIdentities.js';
import type { DomainDependencies, DomainRequest } from '../workspaces/domainExecution.js';
import type {
  BinCreate,
  BinPatch,
  BinRetainSchema,
  BinSelectSchema,
  Expected,
  WarehouseAppliedQuery,
  WarehouseCreate,
  WarehousePatch,
  WarehouseRetainSchema,
  WarehouseSelectSchema,
} from '@stockroom/contracts';
import { Long, MongoServerError, ObjectId, type ClientSession } from 'mongodb';
import type { z } from 'zod';
import { ApiProblem } from '../../http/apiResponse.js';
import { maxRevision, type StoredActor } from '../auth/ownerRepository.js';
import { canAdmitWarehouse, planEntitlements } from '../billing/billingPolicy.js';
import { domainMutation as masterMutation } from '../workspaces/domainExecution.js';
import { target, type Ref } from '../workspaces/scopeObservations.js';
import {
  domainSnapshot as workspaceSnapshot,
  type ReadDependencies,
} from '../workspaces/domainSnapshot.js';
import { archivePreview, observeBinBlockers, observeWarehouseBlockers } from './locationArchive.js';
import { projectBin } from './binMapper.js';
import { projectWarehouse } from './warehouseMapper.js';
import {
  acquireBinControl,
  acquireWarehouseControl,
  binCollection,
  countActiveWarehouses,
  findBinByCode,
  findBinById,
  findWarehouseByCode,
  findWarehouseById,
  listBins,
  listWarehouses,
  searchKey,
  warehouseCollection,
  type BinAppliedQuery,
  type BinRecord,
  type WarehouseRecord,
} from './warehouseRepository.js';

export { projectBin, projectWarehouse };

type WarehouseSelect = z.infer<typeof WarehouseSelectSchema>;
type WarehouseRetain = z.infer<typeof WarehouseRetainSchema>;
type BinSelect = z.infer<typeof BinSelectSchema>;
type BinRetain = z.infer<typeof BinRetainSchema>;
type SavedWarehouse = { record: WarehouseRecord; changed: boolean };
type SavedBin = { record: BinRecord; changed: boolean };

function nextRevision(revision: Long): Long {
  if (revision.greaterThanOrEqual(maxRevision))
    throw new ApiProblem(503, 'DATA_INTEGRITY', 'The revision limit was reached.');
  return revision.add(Long.ONE);
}

function warehouseRef(warehouse: WarehouseRecord): Ref {
  return target('warehouse', warehouse._id, warehouse.code);
}

function binRef(bin: BinRecord): Ref {
  return {
    kind: 'bin',
    id: bin._id.toHexString(),
    reference: bin.code,
    parentId: bin.warehouseId.toHexString(),
  };
}

function reviewRevision(expectedRevision: string, current: Long, ref: Ref) {
  if (current.toString() !== expectedRevision) {
    throw new ApiProblem(
      409,
      'REVISION_CONFLICT',
      'Reload and review the current values before saving.',
      {
        kind: 'revision',
        target: ref,
        expectedRevision,
        currentRevision: current.toString(),
      },
    );
  }
}

function notFound(kind: 'warehouse' | 'bin'): ApiProblem {
  return new ApiProblem(404, 'NOT_FOUND', `The ${kind} was not found.`);
}

function isDuplicateKey(error: unknown): boolean {
  return error instanceof MongoServerError && error.code === 11000;
}

export async function createWarehouse(
  deps: DomainDependencies,
  req: DomainRequest,
  input: WarehouseCreate,
) {
  const recordId = domainId('warehouses');
  return masterMutation(deps, req, 'plan', async ({ workspace, actor, session, remaining }) => {
    const active = await countActiveWarehouses(deps.db, workspace._id, {
      session,
      timeoutMS: remaining(),
    });
    if (!canAdmitWarehouse(workspace.plan, active)) {
      throw new ApiProblem(
        403,
        'PLAN_LIMIT',
        'The active warehouse limit for this plan is reached.',
        {
          kind: 'plan',
          plan: workspace.plan,
          activeWarehouses: active,
          warehouseLimit: planEntitlements(workspace.plan).warehouseLimit,
          requiredPlan: workspace.plan === 'starter' ? 'pro' : null,
        },
      );
    }
    const existing = await findWarehouseByCode(deps.db, workspace._id, input.code, {
      session,
      timeoutMS: remaining(),
    });
    if (existing) {
      throw new ApiProblem(
        409,
        'DUPLICATE_IDENTITY',
        'A warehouse with this code already exists.',
        {
          kind: 'duplicate',
          target: warehouseRef(existing),
        },
      );
    }
    const now = new Date(deps.now());
    const record: WarehouseRecord = {
      _id: recordId,
      schemaVersion: 1,
      workspaceId: workspace._id,
      createdAt: now,
      createdBy: actor,
      seed: creationSeed(recordId),
      updatedAt: now,
      updatedBy: actor,
      revision: Long.ONE,
      code: input.code,
      name: input.name,
      nameKey: searchKey(input.name),
      description: input.description,
      status: 'active',
      archived: null,
      eligibilityRevision: Long.ONE,
    };
    try {
      await warehouseCollection(deps.db).insertOne(record, { session, timeoutMS: remaining() });
    } catch (error) {
      if (isDuplicateKey(error)) {
        throw new ApiProblem(
          409,
          'DUPLICATE_IDENTITY',
          'A warehouse with this code already exists.',
        );
      }
      throw error;
    }
    return record;
  });
}

export async function createBin(
  deps: DomainDependencies,
  req: DomainRequest,
  warehouseId: ObjectId,
  input: BinCreate,
) {
  const recordId = domainId('bins');
  return masterMutation(deps, req, undefined, async ({ workspace, actor, session, remaining }) => {
    const warehouse = await acquireWarehouseControl(deps.db, workspace._id, warehouseId, {
      session,
      timeoutMS: remaining(),
    });
    if (!warehouse) throw notFound('warehouse');
    if (warehouse.status !== 'active') {
      throw new ApiProblem(
        409,
        'STATE_CONFLICT',
        'Bins can only be created under an active warehouse.',
        {
          kind: 'state',
          target: warehouseRef(warehouse),
          currentStatus: warehouse.status,
          allowedActions: [],
        },
      );
    }
    const existing = await findBinByCode(deps.db, workspace._id, warehouseId, input.code, {
      session,
      timeoutMS: remaining(),
    });
    if (existing) {
      throw new ApiProblem(
        409,
        'DUPLICATE_IDENTITY',
        'A bin with this code already exists in the warehouse.',
        {
          kind: 'duplicate',
          target: binRef(existing),
        },
      );
    }
    const now = new Date(deps.now());
    const record: BinRecord = {
      _id: recordId,
      schemaVersion: 1,
      workspaceId: workspace._id,
      warehouseId,
      createdAt: now,
      createdBy: actor,
      seed: creationSeed(recordId),
      updatedAt: now,
      updatedBy: actor,
      revision: Long.ONE,
      code: input.code,
      name: input.name,
      nameKey: input.name ? searchKey(input.name) : null,
      description: input.description,
      status: 'active',
      archived: null,
      eligibilityRevision: Long.ONE,
    };
    try {
      await binCollection(deps.db).insertOne(record, { session, timeoutMS: remaining() });
    } catch (error) {
      if (isDuplicateKey(error)) {
        throw new ApiProblem(
          409,
          'DUPLICATE_IDENTITY',
          'A bin with this code already exists in the warehouse.',
        );
      }
      throw error;
    }
    return record;
  });
}

export async function patchWarehouse(
  deps: DomainDependencies,
  req: DomainRequest,
  warehouseId: ObjectId,
  patch: WarehousePatch,
): Promise<SavedWarehouse> {
  return masterMutation(deps, req, undefined, async ({ workspace, actor, session, remaining }) => {
    const warehouse = await acquireWarehouseControl(deps.db, workspace._id, warehouseId, {
      session,
      timeoutMS: remaining(),
    });
    if (!warehouse) throw notFound('warehouse');
    reviewRevision(patch.expectedRevision, warehouse.revision, warehouseRef(warehouse));
    if (warehouse.status !== 'active') {
      throw new ApiProblem(409, 'STATE_CONFLICT', 'Archived warehouses are read-only.', {
        kind: 'state',
        target: warehouseRef(warehouse),
        currentStatus: warehouse.status,
        allowedActions: [],
      });
    }
    const next = {
      name: patch.name ?? warehouse.name,
      description: patch.description !== undefined ? patch.description : warehouse.description,
    };
    const changed = next.name !== warehouse.name || next.description !== warehouse.description;
    if (!changed) return { record: warehouse, changed: false };
    const update = {
      ...next,
      nameKey: searchKey(next.name),
      revision: nextRevision(warehouse.revision),
      updatedAt: new Date(deps.now()),
      updatedBy: actor,
    };
    const result = await warehouseCollection(deps.db).updateOne(
      {
        _id: warehouse._id,
        workspaceId: workspace._id,
        revision: warehouse.revision,
        status: 'active',
      },
      { $set: update },
      { session, timeoutMS: remaining() },
    );
    if (result.modifiedCount !== 1)
      throw new ApiProblem(503, 'DATA_INTEGRITY', 'The warehouse could not be updated.');
    return { record: { ...warehouse, ...update }, changed: true };
  });
}

export async function patchBin(
  deps: DomainDependencies,
  req: DomainRequest,
  warehouseId: ObjectId,
  binId: ObjectId,
  patch: BinPatch,
): Promise<SavedBin> {
  return masterMutation(deps, req, undefined, async ({ workspace, actor, session, remaining }) => {
    const warehouse = await acquireWarehouseControl(deps.db, workspace._id, warehouseId, {
      session,
      timeoutMS: remaining(),
    });
    if (!warehouse || warehouse.status !== 'active') throw notFound('bin');
    const bin = await acquireBinControl(
      deps.db,
      workspace._id,
      binId,
      {
        session,
        timeoutMS: remaining(),
      },
      warehouseId,
    );
    if (!bin) throw notFound('bin');
    reviewRevision(patch.expectedRevision, bin.revision, binRef(bin));
    if (bin.status !== 'active') {
      throw new ApiProblem(409, 'STATE_CONFLICT', 'Archived bins are read-only.', {
        kind: 'state',
        target: binRef(bin),
        currentStatus: bin.status,
        allowedActions: [],
      });
    }
    const next = {
      name: patch.name !== undefined ? patch.name : bin.name,
      description: patch.description !== undefined ? patch.description : bin.description,
    };
    const changed = next.name !== bin.name || next.description !== bin.description;
    if (!changed) return { record: bin, changed: false };
    const update = {
      ...next,
      nameKey: next.name ? searchKey(next.name) : null,
      revision: nextRevision(bin.revision),
      updatedAt: new Date(deps.now()),
      updatedBy: actor,
    };
    const result = await binCollection(deps.db).updateOne(
      {
        _id: bin._id,
        workspaceId: workspace._id,
        warehouseId,
        revision: bin.revision,
        status: 'active',
      },
      { $set: update },
      { session, timeoutMS: remaining() },
    );
    if (result.modifiedCount !== 1)
      throw new ApiProblem(503, 'DATA_INTEGRITY', 'The bin could not be updated.');
    return { record: { ...bin, ...update }, changed: true };
  });
}

export async function archiveWarehouse(
  deps: DomainDependencies,
  req: DomainRequest,
  warehouseId: ObjectId,
  expected: Expected,
): Promise<SavedWarehouse> {
  return masterMutation(deps, req, 'plan', async ({ workspace, actor, session, remaining }) => {
    const warehouse = await acquireWarehouseControl(deps.db, workspace._id, warehouseId, {
      session,
      timeoutMS: remaining(),
    });
    if (!warehouse) throw notFound('warehouse');
    reviewRevision(expected.expectedRevision, warehouse.revision, warehouseRef(warehouse));
    if (warehouse.status === 'archived') return { record: warehouse, changed: false };
    const blockers = await observeWarehouseBlockers(deps.db, warehouse, session, remaining);
    if (blockers.length) {
      throw new ApiProblem(409, 'ARCHIVE_BLOCKED', 'Resolve the warehouse dependencies first.', {
        kind: 'blockers',
        target: warehouseRef(warehouse),
        groups: blockers,
      });
    }
    const now = new Date(deps.now());
    const update = {
      status: 'archived' as const,
      archived: { at: now, actor },
      revision: nextRevision(warehouse.revision),
      updatedAt: now,
      updatedBy: actor,
    };
    const result = await warehouseCollection(deps.db).updateOne(
      {
        _id: warehouse._id,
        workspaceId: workspace._id,
        revision: warehouse.revision,
        status: 'active',
      },
      { $set: update },
      { session, timeoutMS: remaining() },
    );
    if (result.modifiedCount !== 1)
      throw new ApiProblem(503, 'DATA_INTEGRITY', 'The warehouse could not be archived.');
    return { record: { ...warehouse, ...update }, changed: true };
  });
}

export async function archiveBin(
  deps: DomainDependencies,
  req: DomainRequest,
  warehouseId: ObjectId,
  binId: ObjectId,
  expected: Expected,
): Promise<SavedBin> {
  return masterMutation(deps, req, undefined, async ({ workspace, actor, session, remaining }) => {
    const warehouse = await acquireWarehouseControl(deps.db, workspace._id, warehouseId, {
      session,
      timeoutMS: remaining(),
    });
    if (!warehouse) throw notFound('bin');
    const bin = await acquireBinControl(
      deps.db,
      workspace._id,
      binId,
      {
        session,
        timeoutMS: remaining(),
      },
      warehouseId,
    );
    if (!bin) throw notFound('bin');
    reviewRevision(expected.expectedRevision, bin.revision, binRef(bin));
    if (bin.status === 'archived') return { record: bin, changed: false };
    const blockers = await observeBinBlockers(deps.db, bin, session, remaining);
    if (blockers.length) {
      throw new ApiProblem(409, 'ARCHIVE_BLOCKED', 'Resolve the bin dependencies first.', {
        kind: 'blockers',
        target: binRef(bin),
        groups: blockers,
      });
    }
    const now = new Date(deps.now());
    const update = {
      status: 'archived' as const,
      archived: { at: now, actor },
      revision: nextRevision(bin.revision),
      updatedAt: now,
      updatedBy: actor,
    };
    const result = await binCollection(deps.db).updateOne(
      {
        _id: bin._id,
        workspaceId: workspace._id,
        warehouseId,
        revision: bin.revision,
        status: 'active',
      },
      { $set: update },
      { session, timeoutMS: remaining() },
    );
    if (result.modifiedCount !== 1)
      throw new ApiProblem(503, 'DATA_INTEGRITY', 'The bin could not be archived.');
    return { record: { ...bin, ...update }, changed: true };
  });
}

export async function readWarehouse(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  warehouseId: ObjectId,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const warehouse = await findWarehouseById(deps.db, fresh.workspace._id, warehouseId, {
      session,
      timeoutMS: remaining(),
    });
    if (!warehouse) throw notFound('warehouse');
    return warehouse;
  });
}

export async function readBin(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  warehouseId: ObjectId,
  binId: ObjectId,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const warehouse = await findWarehouseById(deps.db, fresh.workspace._id, warehouseId, {
      session,
      timeoutMS: remaining(),
    });
    if (!warehouse) throw notFound('bin');
    const bin = await findBinById(deps.db, fresh.workspace._id, warehouseId, binId, {
      session,
      timeoutMS: remaining(),
    });
    if (!bin) throw notFound('bin');
    return bin;
  });
}

export async function listWarehousePage(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  query: WarehouseAppliedQuery,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const page = await listWarehouses(deps.db, fresh.workspace._id, query, {
      session,
      timeoutMS: remaining(),
    });
    const activeWarehouses = await countActiveWarehouses(deps.db, fresh.workspace._id, {
      session,
      timeoutMS: remaining(),
    });
    return {
      ...page,
      summary: {
        activeWarehouses,
        warehouseLimit: planEntitlements(fresh.workspace.plan).warehouseLimit,
      },
    };
  });
}

export async function listBinPage(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  warehouseId: ObjectId,
  query: BinAppliedQuery,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const warehouse = await findWarehouseById(deps.db, fresh.workspace._id, warehouseId, {
      session,
      timeoutMS: remaining(),
    });
    if (!warehouse) throw notFound('warehouse');
    return listBins(deps.db, fresh.workspace._id, warehouseId, query, {
      session,
      timeoutMS: remaining(),
    });
  });
}

export async function previewWarehouseArchive(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  warehouseId: ObjectId,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const warehouse = await findWarehouseById(deps.db, fresh.workspace._id, warehouseId, {
      session,
      timeoutMS: remaining(),
    });
    if (!warehouse) throw notFound('warehouse');
    const blockers =
      warehouse.status === 'archived'
        ? []
        : await observeWarehouseBlockers(deps.db, warehouse, session, remaining);
    return archivePreview(warehouse.status, blockers);
  });
}

export async function previewBinArchive(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  warehouseId: ObjectId,
  binId: ObjectId,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const bin = await findBinById(deps.db, fresh.workspace._id, warehouseId, binId, {
      session,
      timeoutMS: remaining(),
    });
    if (!bin) throw notFound('bin');
    const blockers =
      bin.status === 'archived' ? [] : await observeBinBlockers(deps.db, bin, session, remaining);
    return archivePreview(bin.status, blockers);
  });
}

/** Later stock/source callers admit an active warehouse inside their transaction. */
export async function admitWarehouseReference(
  db: Parameters<typeof findWarehouseById>[0],
  workspaceId: ObjectId,
  selection: WarehouseSelect | WarehouseRetain,
  session: ClientSession,
  remaining: () => number,
) {
  const warehouse = await findWarehouseById(
    db,
    workspaceId,
    ObjectId.createFromHexString(selection.warehouseId),
    { session, timeoutMS: remaining() },
  );
  if (!warehouse || warehouse.status !== 'active') {
    throw new ApiProblem(409, 'MASTER_CHANGED', 'The selected warehouse is no longer available.');
  }
  if (selection.mode === 'select' && warehouse.revision.toString() !== selection.expectedRevision) {
    throw new ApiProblem(409, 'MASTER_CHANGED', 'The selected warehouse changed. Review it again.');
  }
  return warehouse;
}

export async function admitBinReference(
  db: Parameters<typeof findBinById>[0],
  workspaceId: ObjectId,
  warehouseId: ObjectId,
  selection: BinSelect | BinRetain,
  session: ClientSession,
  remaining: () => number,
) {
  const bin = await findBinById(
    db,
    workspaceId,
    warehouseId,
    ObjectId.createFromHexString(selection.binId),
    { session, timeoutMS: remaining() },
  );
  if (!bin || bin.status !== 'active') {
    throw new ApiProblem(409, 'MASTER_CHANGED', 'The selected bin is no longer available.');
  }
  if (selection.mode === 'select' && bin.revision.toString() !== selection.expectedRevision) {
    throw new ApiProblem(409, 'MASTER_CHANGED', 'The selected bin changed. Review it again.');
  }
  return bin;
}

export type { StoredActor };
