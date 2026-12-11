import { domainId, creationSeed } from '../workspaces/domainIdentities.js';
import type { DomainDependencies, DomainRequest } from '../workspaces/domainExecution.js';
import type { CountCreate, CountPatch } from '@stockroom/contracts';
import { Long, ObjectId } from 'mongodb';
import {
  domainMutation as workspaceMutation,
  type DomainAttempt as WorkspaceAttempt,
} from '../workspaces/domainExecution.js';
import type { PostingAttempt } from '../inventory/postingAuthority.js';
import {
  admitStockTuples,
  materializeStockBalance,
  markTupleUnitUsed,
  changeStockBalance,
  stockIntegrity,
  stockLong,
} from '../inventory/inventoryKernel.js';
import { humanReference } from '../inventory/postingModels.js';
import { requireWorkspaceCurrency } from '../products/productService.js';
import { acquireProductControl } from '../products/productRepository.js';
import { acquireWarehouseControl, acquireBinControl } from '../warehouses/warehouseRepository.js';
import { ApiProblem } from '../../http/apiResponse.js';
import { assertRev } from '../../infrastructure/database/checkedPrimitives.js';
import { CoreRetryableConflict } from '../../infrastructure/database/transactionRunner.js';
import {
  counts,
  snapshot,
  countTarget,
  projectCount,
  type CountRecord,
} from './countRepository.js';
import { observeCount } from './countObservation.js';
export const countAttempt = (deps: DomainDependencies, c: WorkspaceAttempt): PostingAttempt => ({
  db: deps.db,
  client: deps.client,
  workspace: c.workspace,
  workspaceId: c.workspace._id,
  actor: c.actor,
  now: new Date(deps.now()),
  session: c.session,
  remaining: c.remaining,
});
export function checkCountRevision(r: CountRecord, expected: string) {
  if (r.revision.toString() !== expected)
    throw new ApiProblem(
      409,
      'REVISION_CONFLICT',
      'The count changed. Inspect it before saving again.',
      {
        kind: 'revision',
        target: countTarget(r),
        expectedRevision: expected,
        currentRevision: r.revision.toString(),
      },
    );
}
export function countState(r: CountRecord): never {
  throw new ApiProblem(409, 'STATE_CONFLICT', 'This action is unavailable for the current count.', {
    kind: 'state',
    target: countTarget(r),
    currentStatus: r.status,
    allowedActions:
      r.status === 'draft'
        ? ['edit', 'review', 'recount', 'cancel']
        : r.status === 'reviewed'
          ? ['edit', 'post', 'recount', 'cancel']
          : [],
  });
}
export async function requireCount(c: PostingAttempt, id: ObjectId) {
  const row = await counts(c.db).findOne(
    { _id: id, workspaceId: c.workspaceId },
    { session: c.session, timeoutMS: c.remaining() },
  );
  if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The count was not found.');
  return row;
}
export async function controlCountScope(c: PostingAttempt, r: CountRecord, cleanup = false) {
  if (!cleanup) {
    const tuples = await admitStockTuples(
      c,
      [...r.lines]
        .sort((a, b) =>
          a.product.productId.toHexString().localeCompare(b.product.productId.toHexString()),
        )
        .map((l) => ({
          productId: l.product.productId,
          warehouseId: r.warehouse.warehouseId,
          binId: r.bin.binId,
        })),
    );
    for (const t of tuples) {
      const line = r.lines.find((l) => l.product.productId.equals(t.product._id))!;
      if (line.product.unit !== t.product.unit || line.product.sku !== t.product.sku)
        stockIntegrity('The saved count product unit is inconsistent.');
      requireWorkspaceCurrency(c.workspace, t.product.currency);
    }
  } else {
    const options = () => ({ session: c.session, timeoutMS: c.remaining() });
    for (const l of [...r.lines].sort((a, b) =>
      a.product.productId.toHexString().localeCompare(b.product.productId.toHexString()),
    ))
      if (!(await acquireProductControl(c.db, c.workspaceId, l.product.productId, options())))
        stockIntegrity('The count product cannot be reconciled.');
    if (
      !(await acquireWarehouseControl(c.db, c.workspaceId, r.warehouse.warehouseId, options())) ||
      !(await acquireBinControl(
        c.db,
        c.workspaceId,
        r.bin.binId,
        options(),
        r.warehouse.warehouseId,
      ))
    )
      stockIntegrity('The count parents cannot be reconciled.');
  }
}
export async function fenceCountBalances(
  c: PostingAttempt,
  observation: Awaited<ReturnType<typeof observeCount>>,
) {
  for (const b of [...observation.balances.values()].sort((a, b) =>
    a.productId.toHexString().localeCompare(b.productId.toHexString()),
  ))
    await changeStockBalance(c, b, { kind: 'control' });
}
async function replaceCount(c: PostingAttempt, old: CountRecord, next: CountRecord) {
  const result = await counts(c.db).replaceOne(
    {
      _id: old._id,
      workspaceId: c.workspaceId,
      revision: old.revision,
      status: old.status,
      snapshotGeneration: old.snapshotGeneration,
    },
    next,
    { session: c.session, timeoutMS: c.remaining() },
  );
  if (result.modifiedCount !== 1) throw new CoreRetryableConflict('Count source changed');
}
export function createCount(deps: DomainDependencies, req: DomainRequest, input: CountCreate) {
  const id = domainId('stock_counts'),
    ids = new Map(
      input.products.map((p) => [
        p.productId,
        {
          line: domainId('embedded.line', p.productId),
          balance: domainId('stock_balances', p.productId),
        },
      ]),
    );
  return workspaceMutation(deps, req, 'currency', async (a) => {
    const c = countAttempt(deps, a);
    const selections = [...input.products]
      .sort((a, b) => a.productId.localeCompare(b.productId))
      .map((p) => ({
        productId: new ObjectId(p.productId),
        productRevision: p.expectedRevision,
        warehouseId: new ObjectId(input.warehouse.warehouseId),
        warehouseRevision: input.warehouse.expectedRevision,
        binId: new ObjectId(input.bin.binId),
        binRevision: input.bin.expectedRevision,
      }));
    const tuples = await admitStockTuples(c, selections);
    const lines: CountRecord['lines'] = [];
    for (const t of tuples) {
      requireWorkspaceCurrency(c.workspace, t.product.currency);
      const b = await materializeStockBalance(c, t, ids.get(t.product._id.toHexString())!.balance);
      await markTupleUnitUsed(c, t);
      await changeStockBalance(c, b, { kind: 'control' });
      const s = snapshot(b);
      lines.push({
        lineId: ids.get(t.product._id.toHexString())!.line,
        product: {
          productId: t.product._id,
          productRevision: t.product.revision,
          sku: t.product.sku,
          name: t.product.name,
          nameKey: t.product.nameKey,
          unit: t.product.unit,
        },
        initialSnapshot: s,
        snapshot: s,
        counted: null,
        variance: null,
      });
    }
    const t = tuples[0]!;
    const row: CountRecord = {
      _id: id,
      schemaVersion: 1,
      workspaceId: c.workspaceId,
      createdAt: c.now,
      createdBy: c.actor,
      updatedAt: c.now,
      updatedBy: c.actor,
      revision: Long.ONE,
      seed: creationSeed(id),
      reference: humanReference('CT', id),
      status: 'draft',
      warehouse: { warehouseId: t.warehouse._id, code: t.warehouse.code, name: t.warehouse.name },
      bin: { binId: t.bin._id, warehouseId: t.bin.warehouseId, code: t.bin.code, name: t.bin.name },
      initialCapturedAt: c.now,
      capturedAt: c.now,
      snapshotGeneration: Long.ONE,
      lines,
      reason: null,
      review: null,
      posted: null,
      cancelled: null,
    };
    const dto = projectCount(row, (await observeCount(c, row)).eligibility);
    await counts(c.db).insertOne(row, { session: c.session, timeoutMS: c.remaining() });
    return dto;
  });
}
export function mutateCount(
  deps: DomainDependencies,
  req: DomainRequest,
  id: ObjectId,
  action: 'save' | 'review' | 'recount' | 'cancel',
  input: { expectedRevision: string } | CountPatch,
) {
  return workspaceMutation(deps, req, undefined, async (a) => {
    const c = countAttempt(deps, a),
      r = await requireCount(c, id);
    checkCountRevision(r, input.expectedRevision);
    if (!['draft', 'reviewed'].includes(r.status) || (action === 'review' && r.status !== 'draft'))
      countState(r);
    await controlCountScope(c, r, action === 'cancel');
    const observation = await observeCount(c, r);
    projectCount(r, observation.eligibility);
    await fenceCountBalances(c, observation);
    // Validate the new material revision only after the unchanged-save return.
    const revision = Long.fromBigInt(stockLong(r.revision) + 1n);
    let next: CountRecord = { ...r, revision, updatedAt: c.now, updatedBy: c.actor };
    if (action === 'save') {
      const patch = input as CountPatch;
      if (
        patch.entries &&
        (patch.entries.length !== r.lines.length ||
          patch.entries.some((e) => !r.lines.some((l) => l.lineId.toHexString() === e.lineId)))
      )
        throw new ApiProblem(422, 'INPUT_INVALID', 'Supply every fixed count line exactly once.');
      const lines = r.lines.map((l) => {
        const entry = patch.entries?.find((e) => e.lineId === l.lineId.toHexString());
        const counted = entry
          ? entry.counted === null
            ? null
            : Long.fromString(entry.counted)
          : l.counted;
        return {
          ...l,
          counted,
          variance:
            counted === null
              ? null
              : Long.fromBigInt(stockLong(counted) - stockLong(l.snapshot.onHand)),
        };
      });
      const reason = patch.reason === undefined ? r.reason : patch.reason;
      const changed =
        reason !== r.reason ||
        lines.some((l, i) => l.counted?.toString() !== r.lines[i]!.counted?.toString());
      if (!changed) return { dto: projectCount(r, observation.eligibility), changed: false };
      next = { ...next, lines, reason, status: 'draft', review: null };
    } else if (action === 'review') {
      if (!observation.eligibility.complete)
        throw new ApiProblem(
          422,
          'INPUT_INVALID',
          'Enter and save every counted quantity before review.',
        );
      if (!observation.eligibility.fresh)
        throw new ApiProblem(
          409,
          'COUNT_STALE',
          'Stock changed. Recount the entire fixed scope.',
          observation.context,
        );
      next = {
        ...next,
        status: 'reviewed',
        review: {
          at: c.now,
          actor: c.actor,
          reviewedRevision: revision,
          generation: r.snapshotGeneration,
        },
      };
    } else if (action === 'recount') {
      next = {
        ...next,
        status: 'draft',
        snapshotGeneration: Long.fromBigInt(assertRev(stockLong(r.snapshotGeneration) + 1n)),
        capturedAt: c.now,
        review: null,
        lines: r.lines.map((l) => ({
          ...l,
          snapshot: snapshot(observation.balances.get(l.lineId.toHexString())!),
          counted: null,
          variance: null,
        })),
      };
    } else
      next = {
        ...next,
        status: 'cancelled',
        review: null,
        cancelled: { at: c.now, actor: c.actor },
      };
    assertRev(stockLong(next.revision));
    const dto = projectCount(
      next,
      next.status === 'cancelled' ? null : (await observeCount(c, next)).eligibility,
    );
    await replaceCount(c, r, next);
    return { dto, changed: true };
  });
}
