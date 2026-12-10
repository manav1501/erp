import type { Db, ClientSession, ObjectId } from 'mongodb';
import { salesOrders } from './salesRepository.js';
/** Same-session source boundary for fulfillment and scoped dependency consumers. */
export function readSalesSource(
  db: Db,
  workspaceId: ObjectId,
  id: ObjectId,
  session: ClientSession,
  remaining: () => number,
) {
  return salesOrders(db).findOne({ _id: id, workspaceId }, { session, timeoutMS: remaining() });
}
export const OPEN_SALES_STATES = ['draft', 'confirmed', 'picked'] as const;
