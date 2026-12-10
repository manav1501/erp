import { ConfirmationPreviewSchema, type ConfirmationPreview } from '@stockroom/contracts';
import type { ObjectId, Document } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import type { PostingAttempt } from '../inventory/postingAuthority.js';
import { balanceRecords, type BalanceRecord } from '../inventory/postingModels.js';
import { stockLong, aggregateNumber, stockIntegrity } from '../inventory/inventoryKernel.js';
import { productCollection } from '../products/productRepository.js';
import { warehouseCollection, type BinRecord } from '../warehouses/warehouseRepository.js';
import { findContactById } from '../contacts/contactRepository.js';
import { requireWorkspaceCurrency } from '../products/productService.js';
import { projectSO, type SalesOrderRecord } from './salesRepository.js';
import { salesState, salesTarget } from './salesDraftService.js';
export type Candidate = {
  balance: BalanceRecord;
  bin: BinRecord;
  lineId: ObjectId;
  quantity: bigint;
};
export async function salesAllocation(
  context: PostingAttempt,
  order: SalesOrderRecord,
): Promise<{ preview: ConfirmationPreview; plan: Candidate[] }> {
  const options = () => ({ session: context.session, timeoutMS: context.remaining() });
  if (order.status !== 'draft') salesState(order);
  if (!order.shippingAddress)
    throw new ApiProblem(409, 'SHIPPING_REQUIRED', 'Save a shipping address before confirmation.', {
      kind: 'state',
      target: salesTarget(order),
      currentStatus: order.status,
      allowedActions: ['edit'],
    });
  requireWorkspaceCurrency(context.workspace, order.currency);
  const customer = await findContactById(
    context.db,
    'customer',
    context.workspaceId,
    order.customer.partyId,
    options(),
  );
  const warehouse = await warehouseCollection(context.db).findOne(
    { _id: order.warehouse.warehouseId, workspaceId: context.workspaceId },
    options(),
  );
  if (!customer || customer.status !== 'active' || !warehouse || warehouse.status !== 'active')
    throw new ApiProblem(
      409,
      'MASTER_CHANGED',
      'The customer or fulfillment warehouse is unavailable.',
    );
  const dto = projectSO(order);
  const observations: ConfirmationPreview['lines'] = [];
  const plan: Candidate[] = [];
  let allocationCount = 0;
  for (const line of order.lines) {
    const product = await productCollection(context.db).findOne(
      { _id: line.product.productId, workspaceId: context.workspaceId },
      options(),
    );
    if (!product || product.status !== 'active')
      throw new ApiProblem(409, 'MASTER_CHANGED', 'An ordered product is unavailable.');
    if (product.unit !== line.product.unit || product.sku !== line.product.sku)
      stockIntegrity('The saved sales product unit or SKU is inconsistent.');
    requireWorkspaceCurrency(context.workspace, product.currency);
    const pipeline: Document[] = [
      {
        $match: {
          workspaceId: context.workspaceId,
          warehouseId: warehouse._id,
          productId: product._id,
        },
      },
      { $lookup: { from: 'bins', localField: 'binId', foreignField: '_id', as: 'parent' } },
      { $unwind: { path: '$parent', preserveNullAndEmptyArrays: true } },
      { $sort: { 'parent.code': 1, 'parent._id': 1 } },
    ];
    let available = 0n,
      remaining = stockLong(line.quantity);
    const cursor = balanceRecords(context.db).aggregate<BalanceRecord & { parent: BinRecord }>(
      pipeline,
      options(),
    );
    try {
      for await (const row of cursor) {
        if (
          !row.parent ||
          !row.parent.workspaceId.equals(context.workspaceId) ||
          !row.parent.warehouseId.equals(warehouse._id)
        )
          stockIntegrity('A candidate balance has no valid bin parent.');
        if (row.parent.status !== 'active') continue;
        const h = stockLong(row.onHand),
          r = stockLong(row.reserved);
        if (r < 0n || h < r) stockIntegrity('Invalid candidate stock arithmetic.');
        const a = h - r;
        available += a;
        if (remaining > 0n && a > 0n) {
          const quantity = a < remaining ? a : remaining;
          remaining -= quantity;
          allocationCount++;
          if (plan.length < 201)
            plan.push({ balance: row, bin: row.parent, lineId: line.lineId, quantity });
        }
      }
    } finally {
      await cursor.close();
    }
    observations.push({
      lineId: line.lineId.toHexString(),
      product: dto.lines.find((l) => l.lineId === line.lineId.toHexString())!.product,
      requested: Number(stockLong(line.quantity)),
      available: aggregateNumber(available),
      shortage: Number(remaining),
    });
  }
  const shortage = observations.some((l) => l.shortage > 0);
  if (!shortage && allocationCount > 200)
    throw new ApiProblem(
      409,
      'ALLOCATION_LIMIT',
      'This order requires more than 200 bin allocations. Reduce the order before reviewing again.',
      {
        kind: 'state',
        target: salesTarget(order),
        currentStatus: order.status,
        allowedActions: ['edit'],
      },
    );
  const preview = ConfirmationPreviewSchema.parse({
    salesOrderId: dto.id,
    expectedRevision: dto.revision,
    warehouse: dto.warehouse,
    shippingAddress: dto.shippingAddress,
    lines: observations,
    kind: shortage ? 'shortage' : 'ready',
    allocations: shortage
      ? []
      : plan.map((p) => ({
          salesOrderLineId: p.lineId.toHexString(),
          productId: p.balance.productId.toHexString(),
          bin: {
            binId: p.bin._id.toHexString(),
            warehouseId: p.bin.warehouseId.toHexString(),
            code: p.bin.code,
            name: p.bin.name,
          },
          binRevision: p.bin.revision.toString(),
          balanceId: p.balance._id.toHexString(),
          balanceRevision: p.balance.revision.toString(),
          quantity: Number(p.quantity),
        })),
  });
  return { preview, plan: shortage ? [] : plan };
}
