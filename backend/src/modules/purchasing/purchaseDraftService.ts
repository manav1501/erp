import type { Assignment, POCreate, PODraftReplace } from '@stockroom/contracts';
import { BSON, Long, ObjectId } from 'mongodb';
import type { Request } from 'express';
import { ApiProblem } from '../../http/apiResponse.js';
import { assertRev } from '../../infrastructure/database/checkedPrimitives.js';
import type { AccessDependencies } from '../auth/accessRoutes.js';
import { acquireContactControl } from '../contacts/contactRepository.js';
import { admitPartyReference } from '../contacts/contactService.js';
import {
  admitProductReference,
  markProductUnitUsed,
  requireWorkspaceCurrency,
} from '../products/productService.js';
import { acquireWarehouseControl } from '../warehouses/warehouseRepository.js';
import { workspaceMutation, type WorkspaceAttempt } from '../workspaces/workspaceAccess.js';
import { humanReference } from '../inventory/postingModels.js';
import { canonicalIntentJson } from '../inventory/postingIntent.js';
import { stockLong } from '../inventory/inventoryKernel.js';
import {
  purchaseOrders,
  projectPO,
  type PurchaseOrderRecord,
  type POLineRecord,
} from './purchaseRepository.js';

export const purchaseTarget = (row: PurchaseOrderRecord) => ({
  kind: 'purchaseOrder' as const,
  id: row._id.toHexString(),
  reference: row.reference,
  parentId: null,
});
export function purchaseState(
  row: PurchaseOrderRecord,
  detail = 'This purchase order cannot perform that action.',
): never {
  const allowedActions =
    row.status === 'draft'
      ? ['edit', 'issue', 'cancel']
      : row.status === 'issued'
        ? ['receive', 'cancel']
        : row.status === 'partiallyReceived'
          ? ['receive', 'closeRemainder']
          : [];
  throw new ApiProblem(409, 'STATE_CONFLICT', detail, {
    kind: 'state',
    target: purchaseTarget(row),
    currentStatus: row.status,
    allowedActions,
  });
}
export function reviewPurchase(row: PurchaseOrderRecord, expected: string): void {
  if (row.revision.toString() !== expected)
    throw new ApiProblem(
      409,
      'REVISION_CONFLICT',
      'The purchase order changed. Reload and review your original input.',
      {
        kind: 'revision',
        target: purchaseTarget(row),
        expectedRevision: expected,
        currentRevision: row.revision.toString(),
      },
    );
}
function material(
  row: Pick<
    PurchaseOrderRecord,
    'supplier' | 'supplierAddress' | 'warehouse' | 'expectedDate' | 'currency' | 'lines'
  >,
) {
  return {
    supplier: row.supplier,
    supplierAddress: row.supplierAddress,
    warehouse: row.warehouse,
    expectedDate: row.expectedDate,
    currency: row.currency,
    lines: row.lines,
  };
}
async function draftMaterial(
  deps: AccessDependencies,
  attempt: WorkspaceAttempt,
  input: POCreate | PODraftReplace,
  original: PurchaseOrderRecord | null,
  identities: Map<string, ObjectId>,
) {
  const workspaceId = attempt.workspace._id;
  const { session, remaining, actor } = attempt;
  requireWorkspaceCurrency(attempt.workspace, input.currency);
  if (
    original &&
    (original.currency.code !== input.currency.code ||
      original.currency.minorUnit !== input.currency.minorUnit)
  )
    throw new ApiProblem(409, 'MASTER_CHANGED', 'Review the saved order currency before saving.');
  const linesByInput = new Map<(typeof input.lines)[number], POLineRecord>();
  // All master controls follow product → supplier → warehouse order, independent of screen order.
  for (const line of [...input.lines].sort((a, b) =>
    a.product.productId.localeCompare(b.product.productId),
  )) {
    const saved = line.lineId
      ? original?.lines.find((entry) => entry.lineId.toHexString() === line.lineId)
      : undefined;
    if (line.lineId && (!saved || saved.product.productId.toHexString() !== line.product.productId))
      throw new ApiProblem(
        422,
        'RELATIONSHIP_INVALID',
        'Existing lines must belong to this order and retain their product.',
      );
    if (line.product.mode === 'retain' && !saved)
      throw new ApiProblem(
        422,
        'RELATIONSHIP_INVALID',
        'A retained product needs its original saved line.',
      );
    const context = { db: deps.db, workspaceId, session, remaining };
    const { product, snapshot } = await admitProductReference(context, line.product);
    requireWorkspaceCurrency(attempt.workspace, product.currency);
    const amount = BigInt(line.ordered) * BigInt(line.unitCostMinor);
    if (amount > 9_000_000_000_000n)
      throw new ApiProblem(422, 'INPUT_INVALID', 'The line amount exceeds the supported range.');
    linesByInput.set(line, {
      lineId: saved?.lineId ?? identities.get(line.clientKey!)!,
      product: line.product.mode === 'retain' ? saved!.product : snapshot,
      ordered: Long.fromString(line.ordered),
      unitCostMinor: Long.fromString(line.unitCostMinor),
      lineAmountMinor: Long.fromBigInt(amount),
      received: Long.ZERO,
      closedRemainder: Long.ZERO,
    });
    await markProductUnitUsed(context, product, actor, new Date(deps.now()));
  }
  if (
    input.supplier.mode === 'retain' &&
    original?.supplier.partyId.toHexString() !== input.supplier.partyId
  )
    throw new ApiProblem(
      422,
      'RELATIONSHIP_INVALID',
      'A retained supplier must be the saved supplier.',
    );
  const controlled = await acquireContactControl(
    deps.db,
    'supplier',
    workspaceId,
    new ObjectId(input.supplier.partyId),
    { session, timeoutMS: remaining() },
  );
  if (!controlled) throw new ApiProblem(409, 'MASTER_CHANGED', 'The supplier is unavailable.');
  const supplier = await admitPartyReference(
    deps.db,
    'supplier',
    workspaceId,
    input.supplier,
    session,
    remaining,
  );
  const addressId = input.supplier.mode === 'select' ? input.supplier.addressId : null;
  const selectedAddress = addressId
    ? supplier.addresses.find((row) => row.addressId.toHexString() === addressId)
    : null;
  const address = selectedAddress
    ? (({ labelKey: _key, ...values }) => ({
        ...values,
        partyId: supplier._id,
        partyRevision: supplier.revision,
      }))(selectedAddress)
    : null;
  if (
    input.warehouse.mode === 'retain' &&
    original?.warehouse.warehouseId.toHexString() !== input.warehouse.warehouseId
  )
    throw new ApiProblem(
      422,
      'RELATIONSHIP_INVALID',
      'A retained warehouse must be the saved receiving warehouse.',
    );
  const warehouse = await acquireWarehouseControl(
    deps.db,
    workspaceId,
    new ObjectId(input.warehouse.warehouseId),
    { session, timeoutMS: remaining() },
  );
  if (
    !warehouse ||
    warehouse.status !== 'active' ||
    (input.warehouse.mode === 'select' &&
      warehouse.revision.toString() !== input.warehouse.expectedRevision)
  )
    throw new ApiProblem(
      409,
      'MASTER_CHANGED',
      'The receiving warehouse changed or is unavailable.',
    );
  const result = {
    supplier:
      input.supplier.mode === 'retain'
        ? original!.supplier
        : {
            partyId: supplier._id,
            partyRevision: supplier.revision,
            businessName: supplier.businessName,
            contactName: supplier.contactName,
            email: supplier.email,
            phone: supplier.phone,
          },
    supplierAddress: input.supplier.mode === 'retain' ? original!.supplierAddress : address,
    warehouse:
      input.warehouse.mode === 'retain'
        ? original!.warehouse
        : { warehouseId: warehouse._id, code: warehouse.code, name: warehouse.name },
    expectedDate: input.expectedDate,
    currency: input.currency,
    lines: input.lines.map((line) => linesByInput.get(line)!),
  };
  if (
    result.lines.reduce((sum, line) => sum + stockLong(line.lineAmountMinor), 0n) >
    9_000_000_000_000n
  )
    throw new ApiProblem(422, 'INPUT_INVALID', 'The order amount exceeds the supported range.');
  return result;
}
export function savePurchaseDraft(
  deps: AccessDependencies,
  req: Request,
  input: POCreate | PODraftReplace,
  id?: ObjectId,
) {
  const orderId = id ?? new ObjectId();
  const identities = new Map<string, ObjectId>();
  const assignments: Assignment[] = [];
  for (const line of input.lines)
    if (line.clientKey) {
      const lineId = new ObjectId();
      identities.set(line.clientKey, lineId);
      assignments.push({ clientKey: line.clientKey, id: lineId.toHexString() });
    }
  return workspaceMutation(deps, req, 'currency', async (attempt) => {
    const collection = purchaseOrders(deps.db);
    const options = () => ({ session: attempt.session, timeoutMS: attempt.remaining() });
    const original = id
      ? await collection.findOne({ _id: id, workspaceId: attempt.workspace._id }, options())
      : null;
    if (id && !original)
      throw new ApiProblem(404, 'NOT_FOUND', 'The purchase order was not found.');
    if (original) {
      reviewPurchase(original, (input as PODraftReplace).expectedRevision);
      if (original.status !== 'draft') purchaseState(original);
    }
    const nextMaterial = await draftMaterial(deps, attempt, input, original, identities);
    const now = new Date(deps.now());
    const unchanged =
      original &&
      canonicalIntentJson(BSON.EJSON.serialize(material(original), { relaxed: false })) ===
        canonicalIntentJson(BSON.EJSON.serialize(nextMaterial, { relaxed: false }));
    if (unchanged) return { record: original, changed: false, assignments: [] as Assignment[] };
    const revision = original
      ? Long.fromBigInt(assertRev(stockLong(original.revision) + 1n))
      : Long.ONE;
    const record: PurchaseOrderRecord = original
      ? { ...original, ...nextMaterial, revision, updatedAt: now, updatedBy: attempt.actor }
      : {
          _id: orderId,
          schemaVersion: 1,
          workspaceId: attempt.workspace._id,
          seed: null,
          createdAt: now,
          createdBy: attempt.actor,
          updatedAt: now,
          updatedBy: attempt.actor,
          revision,
          reference: humanReference('PO', orderId),
          status: 'draft',
          issued: null,
          cancelled: null,
          closure: null,
          ...nextMaterial,
        };
    projectPO(record);
    if (BSON.calculateObjectSize(record) > 1_048_576)
      throw new ApiProblem(
        422,
        'REQUEST_TOO_LARGE',
        'The purchase order exceeds its storage bounds.',
      );
    if (original) {
      const update = await collection.updateOne(
        {
          _id: original._id,
          workspaceId: original.workspaceId,
          revision: original.revision,
          status: 'draft',
        },
        { $set: { ...nextMaterial, revision, updatedAt: now, updatedBy: attempt.actor } },
        options(),
      );
      if (update.matchedCount !== 1 || update.modifiedCount !== 1)
        throw new ApiProblem(
          409,
          'REVISION_CONFLICT',
          'The purchase order changed. Reload and review.',
          {
            kind: 'revision',
            target: purchaseTarget(original),
            expectedRevision: original.revision.toString(),
            currentRevision: original.revision.toString(),
          },
        );
    } else await collection.insertOne(record, options());
    return { record, changed: true, assignments };
  });
}
