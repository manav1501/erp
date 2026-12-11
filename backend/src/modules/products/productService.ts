import { domainId, creationSeed } from '../workspaces/domainIdentities.js';
import type { DomainDependencies, DomainRequest } from '../workspaces/domainExecution.js';
import type {
  ArchivePreview,
  Currency,
  Expected,
  ProductAppliedQuery,
  ProductCreate,
  ProductPatch,
  ProductRetainSchema,
  ProductSelectSchema,
} from '@stockroom/contracts';
import { Long, MongoServerError, ObjectId, type ClientSession, type Db } from 'mongodb';
import type { z } from 'zod';
import { ApiProblem } from '../../http/apiResponse.js';
import { maxRevision, type StoredActor, type Workspace } from '../auth/ownerRepository.js';
import { domainMutation as masterMutation } from '../workspaces/domainExecution.js';
import {
  domainSnapshot as workspaceSnapshot,
  type ReadDependencies,
} from '../workspaces/domainSnapshot.js';
import { target, type Ref } from '../workspaces/scopeObservations.js';
import { archivePreview, observeProductBlockers } from './productArchive.js';
import { productSnapshot, projectProduct } from './productMapper.js';
import {
  acquireProductControl,
  findProductById,
  findProductBySku,
  listProducts,
  productCollection,
  searchKey,
  type ProductRecord,
} from './productRepository.js';

export { projectProduct, productSnapshot };

type ProductSelect = z.infer<typeof ProductSelectSchema>;
type ProductRetain = z.infer<typeof ProductRetainSchema>;
type Saved = { record: ProductRecord; changed: boolean };

function nextRevision(revision: Long): Long {
  if (revision.greaterThanOrEqual(maxRevision))
    throw new ApiProblem(503, 'DATA_INTEGRITY', 'The revision limit was reached.');
  return revision.add(Long.ONE);
}

function productRef(product: ProductRecord): Ref {
  return target('product', product._id, product.sku);
}

function reviewRevision(expectedRevision: string, product: ProductRecord) {
  if (product.revision.toString() !== expectedRevision) {
    throw new ApiProblem(409, 'REVISION_CONFLICT', 'Reload and review the product before saving.', {
      kind: 'revision',
      target: productRef(product),
      expectedRevision,
      currentRevision: product.revision.toString(),
    });
  }
}

function notFound(): ApiProblem {
  return new ApiProblem(404, 'NOT_FOUND', 'The product was not found.');
}

function archivedState(product: ProductRecord): ApiProblem {
  return new ApiProblem(409, 'STATE_CONFLICT', 'Archived products are read-only.', {
    kind: 'state',
    target: productRef(product),
    currentStatus: product.status,
    allowedActions: [],
  });
}

function sameCurrency(a: Currency, b: Currency): boolean {
  return a.code === b.code && a.minorUnit === b.minorUnit;
}

function lockProjection(lock: Workspace['currencyLock']) {
  return lock
    ? {
        source: { ...lock.source, id: lock.source.id.toHexString() },
        at: lock.at.toISOString(),
        actor: { kind: lock.actor.kind, displayName: lock.actor.displayName },
      }
    : null;
}

/** Reviewed money context must match the workspace currency under currency control. */
export function requireWorkspaceCurrency(workspace: Workspace, reviewed: Currency) {
  if (!sameCurrency(workspace.currency, reviewed)) {
    throw new ApiProblem(
      409,
      'MASTER_CHANGED',
      'The workspace currency changed. Review the amounts in the current currency.',
      {
        kind: 'currency',
        currency: workspace.currency,
        lock: lockProjection(workspace.currencyLock),
        blockers: [],
      },
    );
  }
}

function duplicateSku(existing: ProductRecord | null): ApiProblem {
  return new ApiProblem(
    409,
    'DUPLICATE_IDENTITY',
    'A product with this SKU already exists.',
    existing ? { kind: 'duplicate', target: productRef(existing) } : null,
  );
}

function isDuplicateKey(error: unknown): boolean {
  return error instanceof MongoServerError && error.code === 11000;
}

async function controlledProduct(
  db: Db,
  workspaceId: ObjectId,
  productId: ObjectId,
  session: ClientSession,
  remaining: () => number,
) {
  const product = await acquireProductControl(db, workspaceId, productId, {
    session,
    timeoutMS: remaining(),
  });
  if (!product) throw notFound();
  return product;
}

export async function createProduct(
  deps: DomainDependencies,
  req: DomainRequest,
  input: ProductCreate,
): Promise<ProductRecord> {
  const recordId = domainId('products');
  return masterMutation(deps, req, 'currency', async ({ workspace, actor, session, remaining }) => {
    requireWorkspaceCurrency(workspace, input.currency);
    const existing = await findProductBySku(deps.db, workspace._id, input.sku, {
      session,
      timeoutMS: remaining(),
    });
    if (existing) throw duplicateSku(existing);
    const now = new Date(deps.now());
    const record: ProductRecord = {
      _id: recordId,
      schemaVersion: 1,
      workspaceId: workspace._id,
      createdAt: now,
      createdBy: actor,
      seed: creationSeed(recordId),
      updatedAt: now,
      updatedBy: actor,
      revision: Long.ONE,
      sku: input.sku,
      name: input.name,
      nameKey: searchKey(input.name),
      category: input.category,
      unit: input.unit,
      lowStockThreshold: Long.fromString(input.lowStockThreshold),
      defaultPurchaseCostMinor: Long.fromString(input.defaultPurchaseCostMinor),
      defaultSalesPriceMinor: Long.fromString(input.defaultSalesPriceMinor),
      currency: { code: workspace.currency.code, minorUnit: workspace.currency.minorUnit },
      unitLocked: false,
      status: 'active',
      archived: null,
      eligibilityRevision: Long.ONE,
    };
    try {
      await productCollection(deps.db).insertOne(record, { session, timeoutMS: remaining() });
    } catch (error) {
      if (isDuplicateKey(error)) throw duplicateSku(null);
      throw error;
    }
    return record;
  });
}

export async function patchProduct(
  deps: DomainDependencies,
  req: DomainRequest,
  productId: ObjectId,
  patch: ProductPatch,
): Promise<Saved> {
  const control = patch.currency ? 'currency' : undefined;
  return masterMutation(deps, req, control, async ({ workspace, actor, session, remaining }) => {
    const product = await controlledProduct(deps.db, workspace._id, productId, session, remaining);
    reviewRevision(patch.expectedRevision, product);
    if (product.status !== 'active') throw archivedState(product);
    if (patch.currency) {
      requireWorkspaceCurrency(workspace, patch.currency);
      if (!sameCurrency(product.currency, patch.currency))
        throw new ApiProblem(503, 'DATA_INTEGRITY', 'Stored product currency is inconsistent.');
    }
    if (patch.unit !== undefined && patch.unit !== product.unit && product.unitLocked) {
      throw new ApiProblem(
        409,
        'UNIT_LOCKED',
        'The unit cannot change after the product is used.',
        {
          kind: 'state',
          target: productRef(product),
          currentStatus: product.status,
          allowedActions: ['edit', 'archive'],
        },
      );
    }
    const long = (value: string | undefined, current: Long) =>
      value === undefined ? current : Long.fromString(value);
    const next = {
      name: patch.name ?? product.name,
      category: patch.category !== undefined ? patch.category : product.category,
      unit: patch.unit ?? product.unit,
      lowStockThreshold: long(patch.lowStockThreshold, product.lowStockThreshold),
      defaultPurchaseCostMinor: long(
        patch.defaultPurchaseCostMinor,
        product.defaultPurchaseCostMinor,
      ),
      defaultSalesPriceMinor: long(patch.defaultSalesPriceMinor, product.defaultSalesPriceMinor),
    };
    const changed =
      next.name !== product.name ||
      next.category !== product.category ||
      next.unit !== product.unit ||
      !next.lowStockThreshold.equals(product.lowStockThreshold) ||
      !next.defaultPurchaseCostMinor.equals(product.defaultPurchaseCostMinor) ||
      !next.defaultSalesPriceMinor.equals(product.defaultSalesPriceMinor);
    if (!changed) return { record: product, changed: false };
    const update = {
      ...next,
      nameKey: searchKey(next.name),
      revision: nextRevision(product.revision),
      updatedAt: new Date(deps.now()),
      updatedBy: actor,
    };
    const result = await productCollection(deps.db).updateOne(
      {
        _id: product._id,
        workspaceId: workspace._id,
        revision: product.revision,
        status: 'active',
      },
      { $set: update },
      { session, timeoutMS: remaining() },
    );
    if (result.modifiedCount !== 1)
      throw new ApiProblem(503, 'DATA_INTEGRITY', 'The product could not be updated.');
    return { record: { ...product, ...update }, changed: true };
  });
}

export async function archiveProduct(
  deps: DomainDependencies,
  req: DomainRequest,
  productId: ObjectId,
  expected: Expected,
): Promise<Saved> {
  return masterMutation(deps, req, undefined, async ({ workspace, actor, session, remaining }) => {
    const product = await controlledProduct(deps.db, workspace._id, productId, session, remaining);
    reviewRevision(expected.expectedRevision, product);
    if (product.status === 'archived') return { record: product, changed: false };
    const blockers = await observeProductBlockers(deps.db, product, session, remaining);
    if (blockers.length) {
      throw new ApiProblem(409, 'ARCHIVE_BLOCKED', 'Resolve the product dependencies first.', {
        kind: 'blockers',
        target: productRef(product),
        groups: blockers,
      });
    }
    const now = new Date(deps.now());
    const update = {
      status: 'archived' as const,
      archived: { at: now, actor },
      revision: nextRevision(product.revision),
      updatedAt: now,
      updatedBy: actor,
    };
    const result = await productCollection(deps.db).updateOne(
      {
        _id: product._id,
        workspaceId: workspace._id,
        revision: product.revision,
        status: 'active',
      },
      { $set: update },
      { session, timeoutMS: remaining() },
    );
    if (result.modifiedCount !== 1)
      throw new ApiProblem(503, 'DATA_INTEGRITY', 'The product could not be archived.');
    return { record: { ...product, ...update }, changed: true };
  });
}

export async function readProduct(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  productId: ObjectId,
): Promise<ProductRecord> {
  return workspaceSnapshot(deps, current, async ({ workspace }, session, remaining) => {
    const product = await findProductById(deps.db, workspace._id, productId, {
      session,
      timeoutMS: remaining(),
    });
    if (!product) throw notFound();
    return product;
  });
}

export async function listProductPage(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  query: ProductAppliedQuery,
) {
  return workspaceSnapshot(deps, current, ({ workspace }, session, remaining) =>
    listProducts(deps.db, workspace._id, query, { session, timeoutMS: remaining() }),
  );
}

/** Read-only observation; the archive command rechecks under the product control. */
export async function previewProductArchive(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  productId: ObjectId,
): Promise<ArchivePreview> {
  return workspaceSnapshot(deps, current, async ({ workspace }, session, remaining) => {
    const product = await findProductById(deps.db, workspace._id, productId, {
      session,
      timeoutMS: remaining(),
    });
    if (!product) throw notFound();
    if (product.status === 'archived') return archivePreview(product, []);
    return archivePreview(
      product,
      await observeProductBlockers(deps.db, product, session, remaining),
    );
  });
}

export type ProductUseContext = {
  db: Db;
  workspaceId: ObjectId;
  session: ClientSession;
  remaining: () => number;
};

/**
 * Admits a product reference for a dependent source write (D30 §6, D31 §14.1).
 * Acquires the product control, requires an active product and, for select,
 * the reviewed public revision. Returns the reviewed snapshot before any use change.
 */
export async function admitProductReference(
  context: ProductUseContext,
  selection: ProductSelect | ProductRetain,
) {
  const productId = ObjectId.createFromHexString(selection.productId);
  const product = await acquireProductControl(context.db, context.workspaceId, productId, {
    session: context.session,
    timeoutMS: context.remaining(),
  });
  if (!product) {
    throw new ApiProblem(422, 'RELATIONSHIP_INVALID', 'Select an available product.');
  }
  if (selection.mode === 'select' && product.revision.toString() !== selection.expectedRevision) {
    throw new ApiProblem(
      409,
      'MASTER_CHANGED',
      'The product changed. Review it and select again.',
      {
        kind: 'revision',
        target: productRef(product),
        expectedRevision: selection.expectedRevision,
        currentRevision: product.revision.toString(),
      },
    );
  }
  if (product.status !== 'active') throw archivedState(product);
  return { product, snapshot: productSnapshot(product) };
}

/**
 * Records the monotonic unit-use fact. The first false→true change advances
 * the public revision once; later calls are no-ops.
 */
export async function markProductUnitUsed(
  context: ProductUseContext,
  product: ProductRecord,
  actor: StoredActor,
  now: Date,
): Promise<ProductRecord> {
  if (product.unitLocked) return product;
  const update = {
    unitLocked: true,
    revision: nextRevision(product.revision),
    updatedAt: now,
    updatedBy: actor,
  };
  const result = await productCollection(context.db).updateOne(
    {
      _id: product._id,
      workspaceId: context.workspaceId,
      revision: product.revision,
      unitLocked: false,
    },
    { $set: update },
    { session: context.session, timeoutMS: context.remaining() },
  );
  if (result.modifiedCount !== 1)
    throw new ApiProblem(503, 'DATA_INTEGRITY', 'The product use could not be recorded.');
  return { ...product, ...update };
}
