import {
  and,
  array,
  base,
  currency,
  date,
  decimal,
  defineCollection,
  distinct,
  enumeration,
  eq,
  every,
  flatten,
  isNull,
  idReference,
  lineAmounts,
  lineIdentity,
  minor,
  mutable,
  nullable,
  object,
  oid,
  or,
  positiveQty,
  present,
  qty,
  reference,
  scopedIndex,
  size,
  sum,
  text,
} from '../../../infrastructure/database/definitions.js';
import {
  address,
  bin,
  day,
  party,
  product,
  stamp,
  warehouse,
} from '../../inventory/models/databaseSnapshots.js';

const poLine = object({
  lineId: oid,
  product,
  ordered: positiveQty,
  unitCostMinor: minor,
  lineAmountMinor: minor,
  received: qty,
  closedRemainder: qty,
});
const zeroProgress = every(
  '$lines',
  and(eq('$$item.received', 0), eq('$$item.closedRemainder', 0)),
);
const noClosed = every('$lines', eq('$$item.closedRemainder', 0));
const noTerminal = and(isNull('$cancelled'), isNull('$closure'));
export const purchaseOrderDefinition = defineCollection(
  'purchase_orders',
  {
    ...mutable,
    reference: reference('PO'),
    status: enumeration('draft', 'issued', 'partiallyReceived', 'received', 'cancelled', 'closed'),
    supplier: party,
    supplierAddress: nullable(address),
    warehouse,
    expectedDate: day,
    currency,
    lines: array(poLine, 1, 100),
    issued: nullable(stamp),
    cancelled: nullable(stamp),
    closure: nullable(object({ action: stamp, reason: text(500) })),
  },
  [
    ...lineIdentity,
    lineAmounts('ordered', 'unitCostMinor'),
    every('$lines', {
      $lte: [
        { $add: [decimal('$$item.received'), decimal('$$item.closedRemainder')] },
        decimal('$$item.ordered'),
      ],
    }),
    or(
      and(eq('$status', 'draft'), isNull('$issued'), noTerminal, zeroProgress),
      and(eq('$status', 'issued'), present('$issued'), noTerminal, zeroProgress),
      and(
        eq('$status', 'partiallyReceived'),
        present('$issued'),
        noTerminal,
        noClosed,
        { $gt: [sum('$lines', '$$item.received'), 0] },
        { $lt: [sum('$lines', '$$item.received'), sum('$lines', '$$item.ordered')] },
      ),
      and(
        eq('$status', 'received'),
        present('$issued'),
        noTerminal,
        noClosed,
        every('$lines', eq('$$item.received', '$$item.ordered')),
      ),
      and(eq('$status', 'cancelled'), present('$cancelled'), isNull('$closure'), zeroProgress),
      and(
        eq('$status', 'closed'),
        present('$issued'),
        present('$closure'),
        isNull('$cancelled'),
        { $gt: [sum('$lines', '$$item.received'), 0] },
        { $gt: [sum('$lines', '$$item.closedRemainder'), 0] },
        every(
          '$lines',
          eq(
            { $add: [decimal('$$item.received'), decimal('$$item.closedRemainder')] },
            decimal('$$item.ordered'),
          ),
        ),
      ),
    ),
  ],
  [
    scopedIndex('uq_purchase_orders_reference', { reference: 1 }, true),
    scopedIndex('ix_po_queue', { status: 1, 'warehouse.warehouseId': 1, expectedDate: 1, _id: 1 }),
    scopedIndex('ix_po_supplier', { 'supplier.partyId': 1, expectedDate: 1, _id: 1 }),
    scopedIndex('ix_po_product', { 'lines.product.productId': 1, status: 1, _id: 1 }),
  ],
);

const placement = object({ placementId: oid, bin, balanceId: oid, quantity: positiveQty });
const receiptLine = object({
  lineId: oid,
  purchaseOrderLineId: oid,
  product,
  unitCostMinor: minor,
  received: positiveQty,
  placements: array(placement, 1),
});
const placements = flatten('$lines', 'placements');
export const receiptDefinition = defineCollection(
  'receipts',
  {
    ...base,
    reference: reference('RC'),
    operationId: oid,
    purchaseOrderId: oid,
    purchaseOrderReference: reference('PO'),
    supplier: party,
    warehouse,
    currency,
    postedAt: date,
    lines: array(receiptLine, 1, 100),
  },
  [
    ...lineIdentity,
    distinct('$lines', '$$item.purchaseOrderLineId'),
    distinct(placements, '$$item.placementId'),
    { $lte: [size(placements), 200] },
    eq('$postedAt', '$createdAt'),
    eq('$purchaseOrderReference', idReference('PO', '$purchaseOrderId')),
    every(
      '$lines',
      and(
        distinct('$$item.placements', '$$item.bin.binId'),
        eq(sum('$$item.placements', '$$item.quantity'), decimal('$$item.received')),
        every(
          '$$item.placements',
          eq('$$placement.bin.warehouseId', '$warehouse.warehouseId'),
          'placement',
        ),
      ),
    ),
  ],
  [
    scopedIndex('uq_receipts_reference', { reference: 1 }, true),
    scopedIndex('uq_receipts_operation', { operationId: 1 }, true),
    scopedIndex('ix_receipts_source', { purchaseOrderId: 1, postedAt: -1, _id: -1 }),
    scopedIndex('ix_receipts_warehouse_time', {
      'warehouse.warehouseId': 1,
      postedAt: -1,
      _id: -1,
    }),
  ],
);
