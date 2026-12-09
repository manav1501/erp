import {
  and,
  array,
  base,
  date,
  defineCollection,
  delta,
  distinct,
  enumeration,
  eq,
  every,
  isNull,
  mutable,
  ne,
  nullable,
  object,
  oid,
  or,
  positiveQty,
  present,
  qty,
  reference,
  revision,
  scopedIndex,
  size,
  text,
  when,
} from '../../../infrastructure/database/definitions.js';
import { bin, product, source, sourceIdentity, stamp, warehouse } from './databaseSnapshots.js';

export const balanceDefinition = defineCollection(
  'stock_balances',
  {
    ...mutable,
    productId: oid,
    warehouseId: oid,
    binId: oid,
    onHand: qty,
    reserved: qty,
    controlRevision: revision,
    firstUse: nullable(
      object({
        operationId: oid,
        action: enumeration(
          'opening.post',
          'purchase.receive',
          'sales.confirm',
          'transfer.dispatch',
          'transfer.receive',
          'count.post',
        ),
        at: date,
      }),
    ),
  },
  [{ $lte: ['$reserved', '$onHand'] }],
  [
    scopedIndex('uq_balances_tuple', { productId: 1, binId: 1 }, true),
    scopedIndex('ix_balances_warehouse_product', { warehouseId: 1, productId: 1, binId: 1 }),
    scopedIndex('ix_balances_bin', { binId: 1, productId: 1 }),
  ],
);

export const reservationDefinition = defineCollection(
  'reservations',
  {
    ...mutable,
    salesOrderId: oid,
    salesOrderLineId: oid,
    allocationId: oid,
    productId: oid,
    warehouseId: oid,
    binId: oid,
    balanceId: oid,
    quantity: positiveQty,
    status: enumeration('active', 'consumed', 'released'),
    confirmationOperationId: oid,
    terminal: nullable(stamp),
  },
  [eq(eq('$status', 'active'), isNull('$terminal'))],
  [
    scopedIndex('uq_reservations_allocation', { salesOrderId: 1, allocationId: 1 }, true),
    scopedIndex(
      'uq_reservations_line_bin',
      { salesOrderId: 1, salesOrderLineId: 1, binId: 1 },
      true,
    ),
    scopedIndex('ix_reservations_balance_active', { balanceId: 1, status: 1, salesOrderId: 1 }),
    scopedIndex('ix_reservations_order', { salesOrderId: 1, status: 1, allocationId: 1 }),
  ],
);

const movementFamilies = [
  ['opening', 'opening', 'opening', 1],
  ['purchaseReceipt', 'receipt', 'receipt', 1],
  ['salesShipment', 'shipment', 'shipment', -1],
  ['transferDispatch', 'dispatch', 'transfer', -1],
  ['transferReceipt', 'transferReceipt', 'transfer', 1],
  ['countAdjustment', 'adjustment', 'stockCount', 0],
] as const;
export const movementDefinition = defineCollection(
  'stock_movements',
  {
    ...base,
    operationId: oid,
    source,
    sourceLineId: oid,
    contributionId: oid,
    leg: enumeration(...movementFamilies.map((v) => v[1])),
    type: enumeration(...movementFamilies.map((v) => v[0])),
    product,
    warehouse,
    bin,
    balanceId: oid,
    quantityDelta: delta,
    reason: nullable(text(500)),
    counterpartWarehouse: nullable(warehouse),
    postedAt: date,
  },
  [
    sourceIdentity('$source'),
    ne('$quantityDelta', 0),
    eq('$bin.warehouseId', '$warehouse.warehouseId'),
    eq('$postedAt', '$createdAt'),
    or(
      ...movementFamilies.map(([type, leg, family, sign]) =>
        and(
          eq('$type', type),
          eq('$leg', leg),
          eq('$source.type', family),
          sign ? { [sign === 1 ? '$gt' : '$lt']: ['$quantityDelta', 0] } : true,
        ),
      ),
    ),
    eq(present('$reason'), { $in: ['$type', ['opening', 'countAdjustment']] }),
    eq(present('$counterpartWarehouse'), {
      $in: ['$type', ['transferDispatch', 'transferReceipt']],
    }),
    when(
      present('$counterpartWarehouse'),
      ne('$counterpartWarehouse.warehouseId', '$warehouse.warehouseId'),
    ),
  ],
  [
    scopedIndex(
      'uq_movements_source_effect',
      { 'source.type': 1, 'source.id': 1, sourceLineId: 1, contributionId: 1, leg: 1 },
      true,
    ),
    ...[
      ['ix_movements_time', {}],
      ['ix_movements_product_time', { 'product.productId': 1 }],
      ['ix_movements_warehouse_time', { 'warehouse.warehouseId': 1 }],
      ['ix_movements_bin_time', { 'bin.binId': 1 }],
      ['ix_movements_type_time', { type: 1 }],
    ].map(([name, keys]) =>
      scopedIndex(name as string, { ...(keys as Record<string, number>), postedAt: -1, _id: -1 }),
    ),
  ],
);

const actions = [
  'opening.post',
  'purchase.issue',
  'purchase.cancel',
  'purchase.close',
  'purchase.receive',
  'sales.confirm',
  'sales.pick',
  'sales.cancel',
  'sales.ship',
  'transfer.dispatch',
  'transfer.receive',
  'transfer.cancel',
  'count.post',
];
const openingLine = object({
  lineId: oid,
  product,
  warehouse,
  bin,
  balanceId: oid,
  quantity: positiveQty,
});
const result = object({
  sourceRevision: nullable(revision),
  sourceStatus: nullable(
    enumeration(
      'draft',
      'issued',
      'partiallyReceived',
      'received',
      'cancelled',
      'closed',
      'confirmed',
      'picked',
      'shipped',
      'inTransit',
      'reviewed',
      'posted',
    ),
  ),
  receiptId: nullable(oid),
  shipmentId: nullable(oid),
  movementIds: array(oid),
  reservationIds: array(oid),
  salesOrderEventId: nullable(oid),
});
const actionStatus: Record<string, string[]> = {
  'purchase.issue': ['issued'],
  'purchase.cancel': ['cancelled'],
  'purchase.close': ['closed'],
  'purchase.receive': ['partiallyReceived', 'received'],
  'sales.confirm': ['confirmed'],
  'sales.pick': ['picked'],
  'sales.cancel': ['cancelled'],
  'sales.ship': ['shipped'],
  'transfer.dispatch': ['inTransit'],
  'transfer.receive': ['received'],
  'transfer.cancel': ['cancelled'],
  'count.post': ['posted'],
};
export const operationDefinition = defineCollection(
  'posting_operations',
  {
    ...base,
    operationKey: text(36, '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$'),
    action: enumeration(...actions),
    status: enumeration('accepted'),
    intentVersion: { bsonType: 'int', enum: [1] },
    intentDigest: text(64, '^[0-9a-f]{64}$'),
    source,
    acceptedAt: date,
    result,
    opening: nullable(
      object({ reference: reference('OP'), reason: text(500), lines: array(openingLine, 1, 100) }),
    ),
  },
  [
    sourceIdentity('$source'),
    eq('$acceptedAt', '$createdAt'),
    distinct('$result.movementIds'),
    distinct('$result.reservationIds'),
    eq(eq('$action', 'purchase.receive'), present('$result.receiptId')),
    eq(eq('$action', 'sales.ship'), present('$result.shipmentId')),
    eq(present('$result.salesOrderEventId'), {
      $in: ['$action', ['sales.confirm', 'sales.pick', 'sales.cancel', 'sales.ship']],
    }),
    when(
      eq('$action', 'opening.post'),
      and(
        present('$opening'),
        eq('$source.type', 'opening'),
        eq('$source.id', '$_id'),
        eq('$source.reference', '$opening.reference'),
        isNull('$result.sourceRevision'),
        isNull('$result.sourceStatus'),
        distinct('$opening.lines', '$$item.lineId'),
        distinct('$opening.lines', ['$$item.product.productId', '$$item.bin.binId']),
        every('$opening.lines', eq('$$item.bin.warehouseId', '$$item.warehouse.warehouseId')),
        eq(size('$opening.lines'), size('$result.movementIds')),
      ),
      and(
        isNull('$opening'),
        present('$result.sourceRevision'),
        or(
          ...Object.entries(actionStatus).map(([action, statuses]) =>
            and(
              eq('$action', action),
              { $in: ['$result.sourceStatus', statuses] },
              eq(
                '$source.type',
                action.startsWith('purchase.')
                  ? 'purchaseOrder'
                  : action.startsWith('sales.')
                    ? 'salesOrder'
                    : action.startsWith('transfer.')
                      ? 'transfer'
                      : 'stockCount',
              ),
            ),
          ),
        ),
      ),
    ),
    when(
      {
        $in: [
          '$action',
          [
            'purchase.issue',
            'purchase.cancel',
            'purchase.close',
            'sales.confirm',
            'sales.pick',
            'sales.cancel',
            'transfer.cancel',
          ],
        ],
      },
      eq(size('$result.movementIds'), 0),
    ),
  ],
  [
    scopedIndex('uq_operations_action_key', { action: 1, operationKey: 1 }, true),
    scopedIndex('uq_operations_single_source_action', { action: 1, 'source.id': 1 }, true, {
      action: {
        $in: actions.filter((action) => action !== 'opening.post' && action !== 'purchase.receive'),
      },
    }),
    scopedIndex('ix_operations_source', {
      'source.type': 1,
      'source.id': 1,
      acceptedAt: -1,
      _id: -1,
    }),
  ],
);
