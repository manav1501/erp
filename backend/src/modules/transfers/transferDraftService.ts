import { domainId, creationSeed } from '../workspaces/domainIdentities.js';
import type { DomainDependencies, DomainRequest } from '../workspaces/domainExecution.js';
import type { Assignment, TransferCreate, TransferDraftReplace } from '@stockroom/contracts';
import { BSON, Long, ObjectId } from 'mongodb';
import { requireTransferPlan } from '../billing/billingPolicy.js';
import { ApiProblem } from '../../http/apiResponse.js';
import { assertRev } from '../../infrastructure/database/checkedPrimitives.js';
import { CoreRetryableConflict } from '../../infrastructure/database/transactionRunner.js';
import { domainMutation as workspaceMutation } from '../workspaces/domainExecution.js';
import { acquireProductControl } from '../products/productRepository.js';
import {
  admitProductReference,
  markProductUnitUsed,
  requireWorkspaceCurrency,
} from '../products/productService.js';
import {
  acquireWarehouseControl,
  acquireBinControl,
  warehouseCollection,
  binCollection,
} from '../warehouses/warehouseRepository.js';
import { balanceRecords, humanReference } from '../inventory/postingModels.js';
import { stockLong } from '../inventory/inventoryKernel.js';
import { canonicalIntentJson } from '../inventory/postingIntent.js';
import {
  transfers,
  projectTransfer,
  type TransferRecord,
  type TransferLine,
} from './transferRepository.js';
export const transferTarget = (r: TransferRecord) => ({
  kind: 'transfer' as const,
  id: r._id.toHexString(),
  reference: r.reference,
  parentId: null,
});
export function transferState(r: TransferRecord): never {
  throw new ApiProblem(
    409,
    'STATE_CONFLICT',
    'Inspect the current transfer before choosing another action.',
    {
      kind: 'state',
      target: transferTarget(r),
      currentStatus: r.status,
      allowedActions:
        r.status === 'draft'
          ? ['edit', 'dispatch', 'cancel']
          : r.status === 'inTransit'
            ? ['receive']
            : [],
    },
  );
}
export function reviewTransfer(r: TransferRecord, expected: string) {
  if (r.revision.toString() !== expected)
    throw new ApiProblem(
      409,
      'REVISION_CONFLICT',
      'The transfer changed. Reload and review the saved plan.',
      {
        kind: 'revision',
        target: transferTarget(r),
        expectedRevision: expected,
        currentRevision: r.revision.toString(),
      },
    );
}
const material = (
  r: Pick<TransferRecord, 'sourceWarehouse' | 'destinationWarehouse' | 'lines'>,
) => ({
  sourceWarehouse: r.sourceWarehouse,
  destinationWarehouse: r.destinationWarehouse,
  lines: r.lines,
});
const unique = (ids: ObjectId[]) =>
  [...new Map(ids.map((id) => [id.toHexString(), id])).values()].sort((a, b) =>
    a.toHexString().localeCompare(b.toHexString()),
  );
export function saveTransferDraft(
  deps: DomainDependencies,
  req: DomainRequest,
  input: TransferCreate | TransferDraftReplace,
  id?: ObjectId,
) {
  const sourceId = id ?? domainId('transfers'),
    identities = new Map<string, ObjectId>(),
    assignments: Assignment[] = [];
  for (const row of input.lines.flatMap((l) => [l, ...l.sourceAllocations]))
    if (row.clientKey) {
      const assigned = domainId(
        'allocationId' in row ? 'embedded.allocation' : 'embedded.line',
        row.clientKey,
      );
      identities.set(row.clientKey, assigned);
      assignments.push({ clientKey: row.clientKey, id: assigned.toHexString() });
    }
  return workspaceMutation(deps, req, 'plan', async (c) => {
    const workspaceId = c.workspace._id,
      options = () => ({ session: c.session, timeoutMS: c.remaining() });
    await requireTransferPlan(deps.db, c.workspace, c.session, c.remaining);
    const original = id
      ? await transfers(deps.db).findOne({ _id: id, workspaceId }, options())
      : null;
    if (id && !original) throw new ApiProblem(404, 'NOT_FOUND', 'The transfer was not found.');
    if (original) {
      reviewTransfer(original, (input as TransferDraftReplace).expectedRevision);
      if (original.status !== 'draft') transferState(original);
    }
    for (const productId of unique([
      ...input.lines.map((l) => new ObjectId(l.product.productId)),
      ...(original?.lines.map((l) => l.product.productId) ?? []),
    ]))
      if (!(await acquireProductControl(deps.db, workspaceId, productId, options())))
        throw new ApiProblem(409, 'MASTER_CHANGED', 'A referenced product is unavailable.');
    const context = { db: deps.db, workspaceId, session: c.session, remaining: c.remaining };
    const products = new Map<string, Awaited<ReturnType<typeof admitProductReference>>>();
    for (const l of [...input.lines].sort((a, b) =>
      a.product.productId.localeCompare(b.product.productId),
    )) {
      const admitted = await admitProductReference(context, l.product);
      requireWorkspaceCurrency(c.workspace, admitted.product.currency);
      products.set(l.product.productId, admitted);
    }
    for (const warehouseId of unique([
      new ObjectId(input.sourceWarehouse.warehouseId),
      new ObjectId(input.destinationWarehouse.warehouseId),
      ...(original
        ? [original.sourceWarehouse.warehouseId, original.destinationWarehouse.warehouseId]
        : []),
    ]))
      if (!(await acquireWarehouseControl(deps.db, workspaceId, warehouseId, options())))
        throw new ApiProblem(409, 'MASTER_CHANGED', 'A referenced warehouse is unavailable.');
    async function header(
      selection: typeof input.sourceWarehouse,
      old: TransferRecord['sourceWarehouse'] | undefined,
    ) {
      if (selection.mode === 'retain' && old?.warehouseId.toHexString() !== selection.warehouseId)
        throw new ApiProblem(422, 'RELATIONSHIP_INVALID', 'Retain only the saved warehouse.');
      const current = await warehouseCollection(deps.db).findOne(
        { _id: new ObjectId(selection.warehouseId), workspaceId },
        options(),
      );
      if (
        !current ||
        current.status !== 'active' ||
        (selection.mode === 'select' && current.revision.toString() !== selection.expectedRevision)
      )
        throw new ApiProblem(409, 'MASTER_CHANGED', 'A warehouse changed or is unavailable.');
      return selection.mode === 'retain'
        ? old!
        : { warehouseId: current._id, code: current.code, name: current.name };
    }
    const sourceWarehouse = await header(input.sourceWarehouse, original?.sourceWarehouse),
      destinationWarehouse = await header(
        input.destinationWarehouse,
        original?.destinationWarehouse,
      );
    for (const binId of unique([
      ...input.lines.flatMap((l) => l.sourceAllocations.map((a) => new ObjectId(a.bin.binId))),
      ...(original?.lines.flatMap((l) => l.sourceAllocations.map((a) => a.bin.binId)) ?? []),
    ]))
      if (!(await acquireBinControl(deps.db, workspaceId, binId, options())))
        throw new ApiProblem(409, 'MASTER_CHANGED', 'A referenced source bin is unavailable.');
    const lines: TransferLine[] = [];
    for (const l of input.lines) {
      const saved = l.lineId
        ? original?.lines.find((o) => o.lineId.toHexString() === l.lineId)
        : undefined;
      if (
        (l.lineId && (!saved || saved.product.productId.toHexString() !== l.product.productId)) ||
        (l.product.mode === 'retain' && !saved)
      )
        throw new ApiProblem(
          422,
          'RELATIONSHIP_INVALID',
          'Existing lines must retain their original product.',
        );
      const admitted = products.get(l.product.productId)!;
      const sourceAllocations: TransferLine['sourceAllocations'] = [];
      for (const a of l.sourceAllocations) {
        const old = a.allocationId
          ? saved?.sourceAllocations.find((o) => o.allocationId.toHexString() === a.allocationId)
          : undefined;
        if (
          (a.allocationId && (!old || old.bin.binId.toHexString() !== a.bin.binId)) ||
          (a.bin.mode === 'retain' &&
            (!old || !old.bin.warehouseId.equals(sourceWarehouse.warehouseId)))
        )
          throw new ApiProblem(
            422,
            'RELATIONSHIP_INVALID',
            'Existing allocations must retain their original source bin and parent.',
          );
        const current = await binCollection(deps.db).findOne(
          { _id: new ObjectId(a.bin.binId), workspaceId, warehouseId: sourceWarehouse.warehouseId },
          options(),
        );
        if (!current)
          throw new ApiProblem(
            422,
            'RELATIONSHIP_INVALID',
            'Select a bin in the source warehouse.',
          );
        if (
          current.status !== 'active' ||
          (a.bin.mode === 'select' && current.revision.toString() !== a.bin.expectedRevision)
        )
          throw new ApiProblem(409, 'MASTER_CHANGED', 'A source bin changed or is unavailable.');
        const balance = await balanceRecords(deps.db).findOne(
          {
            workspaceId,
            productId: admitted.product._id,
            warehouseId: sourceWarehouse.warehouseId,
            binId: current._id,
          },
          options(),
        );
        sourceAllocations.push({
          allocationId: old?.allocationId ?? identities.get(a.clientKey!)!,
          bin:
            a.bin.mode === 'retain'
              ? old!.bin
              : {
                  binId: current._id,
                  warehouseId: current.warehouseId,
                  code: current.code,
                  name: current.name,
                },
          quantity: Long.fromString(a.quantity),
          balanceId: a.bin.mode === 'retain' ? old!.balanceId : (balance?._id ?? null),
        });
      }
      lines.push({
        lineId: saved?.lineId ?? identities.get(l.clientKey!)!,
        product: l.product.mode === 'retain' ? saved!.product : admitted.snapshot,
        quantity: Long.fromString(l.quantity),
        sourceAllocations,
        destinationPlacements: [],
      });
      await markProductUnitUsed(context, admitted.product, c.actor, new Date(deps.now()));
    }
    const next = { sourceWarehouse, destinationWarehouse, lines };
    if (
      original &&
      canonicalIntentJson(BSON.EJSON.serialize(material(original), { relaxed: false })) ===
        canonicalIntentJson(BSON.EJSON.serialize(next, { relaxed: false }))
    )
      return { record: original, changed: false, assignments: [] as Assignment[] };
    const now = new Date(deps.now()),
      revision = original
        ? Long.fromBigInt(assertRev(stockLong(original.revision) + 1n))
        : Long.ONE;
    const record: TransferRecord = original
      ? { ...original, ...next, revision, updatedAt: now, updatedBy: c.actor }
      : {
          _id: sourceId,
          schemaVersion: 1,
          workspaceId,
          seed: creationSeed(sourceId),
          createdAt: now,
          createdBy: c.actor,
          updatedAt: now,
          updatedBy: c.actor,
          revision,
          reference: humanReference('TR', sourceId),
          status: 'draft',
          dispatch: null,
          receipt: null,
          cancellation: null,
          ...next,
        };
    projectTransfer(record);
    if (BSON.calculateObjectSize(record) > 1_048_576)
      throw new ApiProblem(422, 'REQUEST_TOO_LARGE', 'The transfer exceeds its storage bounds.');
    if (original) {
      const result = await transfers(deps.db).updateOne(
        { _id: original._id, workspaceId, revision: original.revision, status: 'draft' },
        { $set: { ...next, revision, updatedAt: now, updatedBy: c.actor } },
        options(),
      );
      if (result.modifiedCount !== 1) throw new CoreRetryableConflict('Transfer Draft contention');
    } else await transfers(deps.db).insertOne(record, options());
    return { record, changed: true, assignments };
  });
}
