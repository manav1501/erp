import { domainId, creationSeed } from '../workspaces/domainIdentities.js';
import type { DomainDependencies, DomainRequest } from '../workspaces/domainExecution.js';
import type { Assignment, SOCreate, SODraftReplace } from '@stockroom/contracts';
import { BSON, Long, ObjectId } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import { assertRev } from '../../infrastructure/database/checkedPrimitives.js';
import { CoreRetryableConflict } from '../../infrastructure/database/transactionRunner.js';
import { acquireProductControl } from '../products/productRepository.js';
import { acquireContactControl } from '../contacts/contactRepository.js';
import { admitPartyReference } from '../contacts/contactService.js';
import {
  admitProductReference,
  markProductUnitUsed,
  requireWorkspaceCurrency,
} from '../products/productService.js';
import { acquireWarehouseControl } from '../warehouses/warehouseRepository.js';
import {
  domainMutation as workspaceMutation,
  type DomainAttempt as WorkspaceAttempt,
} from '../workspaces/domainExecution.js';
import { humanReference } from '../inventory/postingModels.js';
import { canonicalIntentJson } from '../inventory/postingIntent.js';
import { stockLong } from '../inventory/inventoryKernel.js';
import {
  salesOrders,
  salesEvents,
  projectSO,
  type SalesOrderRecord,
  type SOLineRecord,
} from './salesRepository.js';

export const salesTarget = (row: Pick<SalesOrderRecord, '_id' | 'reference'>) => ({
  kind: 'salesOrder' as const,
  id: row._id.toHexString(),
  reference: row.reference,
  parentId: null,
});
export function salesState(
  row: SalesOrderRecord,
  detail = 'This sales order cannot perform that action.',
): never {
  const allowedActions =
    row.status === 'draft'
      ? ['edit', 'confirm', 'cancel']
      : row.status === 'confirmed'
        ? ['pick', 'cancel']
        : row.status === 'picked'
          ? ['ship', 'cancel']
          : [];
  throw new ApiProblem(409, 'STATE_CONFLICT', detail, {
    kind: 'state',
    target: salesTarget(row),
    currentStatus: row.status,
    allowedActions,
  });
}
export function reviewSales(row: SalesOrderRecord, expected: string): void {
  if (row.revision.toString() !== expected)
    throw new ApiProblem(
      409,
      'REVISION_CONFLICT',
      'The sales order changed. Reload and review your original input.',
      {
        kind: 'revision',
        target: salesTarget(row),
        expectedRevision: expected,
        currentRevision: row.revision.toString(),
      },
    );
}
function material(
  row: Pick<
    SalesOrderRecord,
    'customer' | 'shippingAddress' | 'warehouse' | 'shipDate' | 'currency' | 'lines'
  >,
) {
  return {
    customer: row.customer,
    shippingAddress: row.shippingAddress,
    warehouse: row.warehouse,
    shipDate: row.shipDate,
    currency: row.currency,
    lines: row.lines,
  };
}
async function draftMaterial(
  deps: DomainDependencies,
  attempt: WorkspaceAttempt,
  input: SOCreate | SODraftReplace,
  original: SalesOrderRecord | null,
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
  const linesByInput = new Map<(typeof input.lines)[number], SOLineRecord>();
  const productIds = new Map(
    [
      ...input.lines.map((l) => new ObjectId(l.product.productId)),
      ...(original?.lines.map((l) => l.product.productId) ?? []),
    ].map((id) => [id.toHexString(), id]),
  );
  for (const id of [...productIds.values()].sort((a, b) =>
    a.toHexString().localeCompare(b.toHexString()),
  ))
    if (
      !(await acquireProductControl(deps.db, workspaceId, id, { session, timeoutMS: remaining() }))
    )
      throw new ApiProblem(409, 'MASTER_CHANGED', 'A referenced product is unavailable.');
  // All master controls follow product → customer → warehouse order, independent of screen order.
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
    const amount = BigInt(line.quantity) * BigInt(line.unitPriceMinor);
    if (amount > 9_000_000_000_000n)
      throw new ApiProblem(422, 'INPUT_INVALID', 'The line amount exceeds the supported range.');
    linesByInput.set(line, {
      lineId: saved?.lineId ?? identities.get(line.clientKey!)!,
      product: line.product.mode === 'retain' ? saved!.product : snapshot,
      quantity: Long.fromString(line.quantity),
      unitPriceMinor: Long.fromString(line.unitPriceMinor),
      lineAmountMinor: Long.fromBigInt(amount),
    });
    await markProductUnitUsed(context, product, actor, new Date(deps.now()));
  }
  if (
    input.customer.mode === 'retain' &&
    original?.customer.partyId.toHexString() !== input.customer.partyId
  )
    throw new ApiProblem(
      422,
      'RELATIONSHIP_INVALID',
      'A retained customer must be the saved customer.',
    );
  const customerIds = new Map(
    [new ObjectId(input.customer.partyId), ...(original ? [original.customer.partyId] : [])].map(
      (id) => [id.toHexString(), id],
    ),
  );
  for (const id of [...customerIds.values()].sort((a, b) =>
    a.toHexString().localeCompare(b.toHexString()),
  ))
    if (
      !(await acquireContactControl(deps.db, 'customer', workspaceId, id, {
        session,
        timeoutMS: remaining(),
      }))
    )
      throw new ApiProblem(409, 'MASTER_CHANGED', 'A referenced customer is unavailable.');
  const controlled = await acquireContactControl(
    deps.db,
    'customer',
    workspaceId,
    new ObjectId(input.customer.partyId),
    { session, timeoutMS: remaining() },
  );
  if (!controlled) throw new ApiProblem(409, 'MASTER_CHANGED', 'The customer is unavailable.');
  const customer = await admitPartyReference(
    deps.db,
    'customer',
    workspaceId,
    input.customer,
    session,
    remaining,
  );
  const addressId = input.customer.mode === 'select' ? input.customer.addressId : null;
  const selectedAddress = addressId
    ? customer.addresses.find((row) => row.addressId.toHexString() === addressId)
    : null;
  const address = selectedAddress
    ? (({ labelKey: _key, ...values }) => ({
        ...values,
        partyId: customer._id,
        partyRevision: customer.revision,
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
  const warehouseIds = new Map(
    [
      new ObjectId(input.warehouse.warehouseId),
      ...(original ? [original.warehouse.warehouseId] : []),
    ].map((id) => [id.toHexString(), id]),
  );
  for (const id of [...warehouseIds.values()].sort((a, b) =>
    a.toHexString().localeCompare(b.toHexString()),
  ))
    if (
      !(await acquireWarehouseControl(deps.db, workspaceId, id, {
        session,
        timeoutMS: remaining(),
      }))
    )
      throw new ApiProblem(409, 'MASTER_CHANGED', 'A referenced warehouse is unavailable.');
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
    customer:
      input.customer.mode === 'retain'
        ? original!.customer
        : {
            partyId: customer._id,
            partyRevision: customer.revision,
            businessName: customer.businessName,
            contactName: customer.contactName,
            email: customer.email,
            phone: customer.phone,
          },
    shippingAddress: input.customer.mode === 'retain' ? original!.shippingAddress : address,
    warehouse:
      input.warehouse.mode === 'retain'
        ? original!.warehouse
        : { warehouseId: warehouse._id, code: warehouse.code, name: warehouse.name },
    shipDate: input.shipDate,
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
export function saveSalesDraft(
  deps: DomainDependencies,
  req: DomainRequest,
  input: SOCreate | SODraftReplace,
  id?: ObjectId,
) {
  const orderId = id ?? domainId('sales_orders');
  const eventId = domainId('sales_order_events', 'draft');
  const identities = new Map<string, ObjectId>();
  const assignments: Assignment[] = [];
  for (const line of input.lines)
    if (line.clientKey) {
      const lineId = domainId('embedded.line', line.clientKey!);
      identities.set(line.clientKey, lineId);
      assignments.push({ clientKey: line.clientKey, id: lineId.toHexString() });
    }
  return workspaceMutation(deps, req, 'currency', async (attempt) => {
    const collection = salesOrders(deps.db);
    const options = () => ({ session: attempt.session, timeoutMS: attempt.remaining() });
    const original = id
      ? await collection.findOne({ _id: id, workspaceId: attempt.workspace._id }, options())
      : null;
    if (id && !original) throw new ApiProblem(404, 'NOT_FOUND', 'The sales order was not found.');
    if (original) {
      reviewSales(original, (input as SODraftReplace).expectedRevision);
      if (original.status !== 'draft') salesState(original);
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
    const record: SalesOrderRecord = original
      ? { ...original, ...nextMaterial, revision, updatedAt: now, updatedBy: attempt.actor }
      : {
          _id: orderId,
          schemaVersion: 1,
          workspaceId: attempt.workspace._id,
          seed: creationSeed(orderId),
          createdAt: now,
          createdBy: attempt.actor,
          updatedAt: now,
          updatedBy: attempt.actor,
          revision,
          reference: humanReference('SO', orderId),
          status: 'draft',
          allocations: [],
          confirmed: null,
          picked: null,
          shipped: null,
          shipmentId: null,
          cancellation: null,
          ...nextMaterial,
        };
    projectSO(record);
    if (BSON.calculateObjectSize(record) > 1_048_576)
      throw new ApiProblem(422, 'REQUEST_TOO_LARGE', 'The sales order exceeds its storage bounds.');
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
        throw new CoreRetryableConflict('Sales Draft source contention');
    } else await collection.insertOne(record, options());
    await salesEvents(deps.db).insertOne(
      {
        _id: eventId,
        schemaVersion: 1,
        workspaceId: attempt.workspace._id,
        seed: creationSeed(eventId),
        createdAt: now,
        createdBy: attempt.actor,
        salesOrderId: record._id,
        sourceRevision: revision,
        eventType: original ? 'draftUpdated' : 'draftCreated',
        operationId: null,
        reservationEffect: 'none',
        allocations: [],
        acknowledgements: [],
        shipmentId: null,
      },
      options(),
    );
    return { record, changed: true, assignments };
  });
}
