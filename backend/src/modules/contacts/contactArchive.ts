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
      supplierId: contact._id,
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
    customerId: contact._id,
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
  const reservationFilter = {
    workspaceId: contact.workspaceId,
    customerId: contact._id,
    status: 'active',
  };
  const reservations = await db
    .collection('reservations')
    .countDocuments(reservationFilter, { session, timeoutMS: remaining() });
  if (reservations) {
    const rows = await examples(
      db,
      'sales_orders',
      {
        workspaceId: contact.workspaceId,
        customerId: contact._id,
        status: { $in: ['confirmed', 'picked'] },
      },
      'salesOrder' as Ref['kind'],
      session,
      remaining,
      capacity,
    );
    blockers.push(group('reservations', reservations, rows));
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
