import type { PostingAttempt } from '../inventory/postingAuthority.js';
import { reservationRecords, balanceRecords, acceptedRecords } from '../inventory/postingModels.js';
import {
  assertBalanceCommitments,
  stockLong,
  stockIntegrity,
} from '../inventory/inventoryKernel.js';
import { projectSO, type SalesOrderRecord } from './salesRepository.js';
/** Full saved-plan validation shared by preparation, fulfillment and historical pick-list reads. */
export async function readSalesCommitments(c: PostingAttempt, row: SalesOrderRecord) {
  projectSO(row);
  if (!row.confirmed || !row.shippingAddress || !row.allocations.length)
    stockIntegrity('The recorded confirmed plan is incomplete.');
  const options = () => ({ session: c.session, timeoutMS: c.remaining() });
  const reservations = await reservationRecords(c.db)
    .find({ workspaceId: c.workspaceId, salesOrderId: row._id }, options())
    .limit(201)
    .toArray();
  const status =
    row.status === 'shipped' ? 'consumed' : row.status === 'cancelled' ? 'released' : 'active';
  if (reservations.length !== row.allocations.length)
    stockIntegrity('The complete commitment history is unavailable.');
  for (const line of row.lines) {
    if (
      row.allocations
        .filter(
          (a) =>
            a.salesOrderLineId.equals(line.lineId) && a.productId.equals(line.product.productId),
        )
        .reduce((n, a) => n + stockLong(a.quantity), 0n) !== stockLong(line.quantity)
    )
      stockIntegrity('The recorded plan does not fully cover its lines.');
  }
  const terminal =
    row.status === 'shipped'
      ? row.shipped
      : row.status === 'cancelled'
        ? row.cancellation?.action
        : null;
  for (const a of row.allocations) {
    const r = reservations.find((r) => r._id.equals(a.reservationId));
    if (
      !r ||
      r.status !== status ||
      !r.allocationId.equals(a.allocationId) ||
      !r.salesOrderLineId.equals(a.salesOrderLineId) ||
      !r.productId.equals(a.productId) ||
      !r.warehouseId.equals(row.warehouse.warehouseId) ||
      !r.binId.equals(a.bin.binId) ||
      !r.balanceId.equals(a.balanceId) ||
      stockLong(r.quantity) !== stockLong(a.quantity) ||
      !r.confirmationOperationId.equals(row.confirmed.operationId) ||
      (status === 'active'
        ? r.terminal !== null
        : !terminal || !r.terminal?.operationId.equals(terminal.operationId))
    )
      stockIntegrity('A commitment differs from the recorded source.');
  }
  const confirmed = await acceptedRecords(c.db).findOne(
    {
      _id: row.confirmed.operationId,
      workspaceId: c.workspaceId,
      action: 'sales.confirm',
      'source.id': row._id,
    },
    options(),
  );
  if (
    !confirmed ||
    confirmed.result.reservationIds.length !== reservations.length ||
    !reservations.every((r) => confirmed.result.reservationIds.some((id) => id.equals(r._id)))
  )
    stockIntegrity('The accepted confirmation provenance is unavailable.');
  for (const id of [
    ...new Map(row.allocations.map((a) => [a.balanceId.toHexString(), a.balanceId])).values(),
  ]) {
    const a = row.allocations.find((a) => a.balanceId.equals(id))!;
    const balance = await balanceRecords(c.db).findOne(
      {
        _id: id,
        workspaceId: c.workspaceId,
        productId: a.productId,
        warehouseId: row.warehouse.warehouseId,
        binId: a.bin.binId,
      },
      options(),
    );
    if (!balance) stockIntegrity('The recorded commitment balance is missing.');
    await assertBalanceCommitments(c, balance);
  }
  return reservations;
}
