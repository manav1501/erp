import type { ArchivePreview } from '@stockroom/contracts';
import type { ClientSession, Db, ObjectId } from 'mongodb';
import { examples, group, type Blocker, type Ref } from '../workspaces/scopeObservations.js';
import type { ContactFamily, ContactRecord } from './contactRepository.js';

const EXAMPLE_LIMIT = 25;

export async function observeContactBlockers(
  db: Db,
  family: ContactFamily,
  contact: ContactRecord,
  session: ClientSession,
  remaining: () => number,
): Promise<Blocker[]> {
  const blockers: Blocker[] = [];
  let capacity = EXAMPLE_LIMIT;
  if (family === 'supplier') {
    const filter = {
      workspaceId: contact.workspaceId,
      'supplier.partyId': contact._id,
      status: { $in: ['draft', 'issued', 'partiallyReceived'] },
    };
    const count = await db
      .collection('purchase_orders')
      .countDocuments(filter, { session, timeoutMS: remaining() });
    if (count) {
      const rows = await examples(
        db,
        'purchase_orders',
        filter,
        'purchaseOrder',
        session,
        remaining,
        capacity,
      );
      blockers.push(group('openPurchaseOrders', count, rows));
    }
    return blockers;
  }

  const soFilter = {
    workspaceId: contact.workspaceId,
    'customer.partyId': contact._id,
    status: { $in: ['draft', 'confirmed', 'picked'] },
  };
  const openSales = await db
    .collection('sales_orders')
    .countDocuments(soFilter, { session, timeoutMS: remaining() });
  if (openSales) {
    const rows = await examples(
      db,
      'sales_orders',
      soFilter,
      'salesOrder',
      session,
      remaining,
      capacity,
    );
    blockers.push(group('openSalesOrders', openSales, rows));
    capacity -= rows.length;
  }
  const customerOrderIds = await db
    .collection<{ _id: ObjectId }>('sales_orders')
    .distinct(
      '_id',
      { workspaceId: contact.workspaceId, 'customer.partyId': contact._id },
      { session, timeoutMS: remaining() },
    );
  if (customerOrderIds.length > 0) {
    const reservationFilter = {
      workspaceId: contact.workspaceId,
      salesOrderId: { $in: customerOrderIds },
      status: 'active',
    };
    const reservedOrderIds = await db
      .collection<{ salesOrderId: ObjectId }>('reservations')
      .distinct('salesOrderId', reservationFilter, { session, timeoutMS: remaining() });
    if (reservedOrderIds.length > 0) {
      const rows = await examples(
        db,
        'sales_orders',
        {
          workspaceId: contact.workspaceId,
          _id: { $in: reservedOrderIds },
        },
        'salesOrder' as Ref['kind'],
        session,
        remaining,
        capacity,
      );
      blockers.push(group('reservations', reservedOrderIds.length, rows));
    }
  }
  return blockers;
}

export function archivePreview(
  status: 'active' | 'archived',
  blockers: Blocker[],
): ArchivePreview {
  const alreadyArchived = status === 'archived';
  return {
    eligible: !alreadyArchived && blockers.length === 0,
    alreadyArchived,
    blockers: alreadyArchived ? [] : blockers,
  };
}

export type { ObjectId };
