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
  map,
  minor,
  mutable,
  nullable,
  object,
  oid,
  or,
  positiveQty,
  present,
  reference,
  revision,
  scopedIndex,
  size,
  sum,
  when,
} from '../../../infrastructure/database/definitions.js';
import {
  acknowledgements,
  address,
  bin,
  day,
  party,
  product,
  stamp,
  warehouse,
} from '../../inventory/models/databaseSnapshots.js';

const line = object({
  lineId: oid,
  product,
  quantity: positiveQty,
  unitPriceMinor: minor,
  lineAmountMinor: minor,
});
const allocation = object({
  allocationId: oid,
  salesOrderLineId: oid,
  productId: oid,
  bin,
  balanceId: oid,
  reservationId: oid,
  quantity: positiveQty,
});
const noShipment = and(isNull('$shipped'), isNull('$shipmentId'));
const allocated = and(
  present('$shippingAddress'),
  { $gt: [size('$allocations'), 0] },
  every(
    '$lines',
    eq(
      decimal('$$item.quantity'),
      sum(
        {
          $filter: {
            input: { $cond: [{ $isArray: '$allocations' }, '$allocations', []] },
            as: 'allocation',
            cond: eq('$$allocation.salesOrderLineId', '$$item.lineId'),
          },
        },
        '$$item.quantity',
      ),
    ),
  ),
);
export const salesOrderDefinition = defineCollection(
  'sales_orders',
  {
    ...mutable,
    reference: reference('SO'),
    status: enumeration('draft', 'confirmed', 'picked', 'shipped', 'cancelled'),
    customer: party,
    shippingAddress: nullable(address),
    warehouse,
    shipDate: day,
    currency,
    lines: array(line, 1, 100),
    allocations: array(allocation),
    confirmed: nullable(stamp),
    picked: nullable(stamp),
    shipped: nullable(stamp),
    shipmentId: nullable(oid),
    cancellation: nullable(object({ action: stamp, returns: acknowledgements })),
  },
  [
    ...lineIdentity,
    lineAmounts('quantity', 'unitPriceMinor'),
    distinct('$allocations', '$$item.allocationId'),
    distinct('$allocations', '$$item.reservationId'),
    distinct('$allocations', ['$$item.salesOrderLineId', '$$item.bin.binId']),
    every(
      '$allocations',
      and(eq('$$item.bin.warehouseId', '$warehouse.warehouseId'), {
        $in: [
          ['$$item.salesOrderLineId', '$$item.productId'],
          map('$lines', ['$$item.lineId', '$$item.product.productId']),
        ],
      }),
    ),
    or(
      and(
        eq('$status', 'draft'),
        eq(size('$allocations'), 0),
        isNull('$confirmed'),
        isNull('$picked'),
        noShipment,
        isNull('$cancellation'),
      ),
      and(
        eq('$status', 'confirmed'),
        allocated,
        present('$confirmed'),
        isNull('$picked'),
        noShipment,
        isNull('$cancellation'),
      ),
      and(
        eq('$status', 'picked'),
        allocated,
        present('$confirmed'),
        present('$picked'),
        noShipment,
        isNull('$cancellation'),
      ),
      and(
        eq('$status', 'shipped'),
        allocated,
        present('$confirmed'),
        present('$picked'),
        present('$shipped'),
        present('$shipmentId'),
        isNull('$cancellation'),
      ),
      and(
        eq('$status', 'cancelled'),
        noShipment,
        present('$cancellation'),
        when(present('$confirmed'), allocated, and(eq(size('$allocations'), 0), isNull('$picked'))),
        when(
          present('$picked'),
          and(distinct('$cancellation.returns', '$$item.allocationId'), {
            $setEquals: [
              map('$cancellation.returns', ['$$item.allocationId', '$$item.quantity']),
              map('$allocations', ['$$item.allocationId', '$$item.quantity']),
            ],
          }),
          eq(size('$cancellation.returns'), 0),
        ),
      ),
    ),
  ],
  [
    scopedIndex('uq_sales_orders_reference', { reference: 1 }, true),
    scopedIndex('ix_so_queue', { status: 1, 'warehouse.warehouseId': 1, shipDate: 1, _id: 1 }),
    scopedIndex('ix_so_customer', { 'customer.partyId': 1, shipDate: 1, _id: 1 }),
    scopedIndex('ix_so_product', { 'lines.product.productId': 1, status: 1, _id: 1 }),
  ],
);

const shippedAllocation = object({
  allocationId: oid,
  reservationId: oid,
  bin,
  balanceId: oid,
  quantity: positiveQty,
});
const shipmentLine = object({
  lineId: oid,
  salesOrderLineId: oid,
  product,
  quantity: positiveQty,
  unitPriceMinor: minor,
  allocations: array(shippedAllocation, 1),
});
const shipped = flatten('$lines', 'allocations');
export const shipmentDefinition = defineCollection(
  'shipments',
  {
    ...base,
    reference: reference('SH'),
    operationId: oid,
    salesOrderId: oid,
    salesOrderReference: reference('SO'),
    customer: party,
    shippingAddress: address,
    warehouse,
    currency,
    trackingReference: nullable({ bsonType: 'string', minLength: 1, maxLength: 120 }),
    postedAt: date,
    lines: array(shipmentLine, 1, 100),
  },
  [
    ...lineIdentity,
    distinct('$lines', '$$item.salesOrderLineId'),
    distinct(shipped, '$$item.allocationId'),
    distinct(shipped, '$$item.reservationId'),
    { $lte: [size(shipped), 200] },
    eq('$postedAt', '$createdAt'),
    eq('$salesOrderReference', idReference('SO', '$salesOrderId')),
    every(
      '$lines',
      and(
        distinct('$$item.allocations', '$$item.bin.binId'),
        eq(sum('$$item.allocations', '$$item.quantity'), decimal('$$item.quantity')),
        every(
          '$$item.allocations',
          eq('$$allocation.bin.warehouseId', '$warehouse.warehouseId'),
          'allocation',
        ),
      ),
    ),
  ],
  [
    scopedIndex('uq_shipments_reference', { reference: 1 }, true),
    scopedIndex('uq_shipments_order', { salesOrderId: 1 }, true),
    scopedIndex('uq_shipments_operation', { operationId: 1 }, true),
    scopedIndex('ix_shipments_customer_time', { 'customer.partyId': 1, postedAt: -1, _id: -1 }),
    scopedIndex('ix_shipments_warehouse_time', {
      'warehouse.warehouseId': 1,
      postedAt: -1,
      _id: -1,
    }),
  ],
);

const eventAllocation = object({
  allocationId: oid,
  reservationId: oid,
  salesOrderLineId: oid,
  productId: oid,
  binId: oid,
  quantity: positiveQty,
});
export const salesEventDefinition = defineCollection(
  'sales_order_events',
  {
    ...base,
    salesOrderId: oid,
    sourceRevision: revision,
    eventType: enumeration(
      'draftCreated',
      'draftUpdated',
      'confirmed',
      'picked',
      'shipped',
      'cancelled',
    ),
    operationId: nullable(oid),
    reservationEffect: enumeration('none', 'reserve', 'consume', 'release'),
    allocations: array(eventAllocation),
    acknowledgements,
    shipmentId: nullable(oid),
  },
  [
    distinct('$allocations', '$$item.allocationId'),
    distinct('$allocations', '$$item.reservationId'),
    distinct('$acknowledgements', '$$item.allocationId'),
    or(
      and(
        { $in: ['$eventType', ['draftCreated', 'draftUpdated']] },
        isNull('$operationId'),
        eq('$reservationEffect', 'none'),
        eq(size('$allocations'), 0),
        eq(size('$acknowledgements'), 0),
        isNull('$shipmentId'),
      ),
      and(
        eq('$eventType', 'confirmed'),
        present('$operationId'),
        eq('$reservationEffect', 'reserve'),
        { $gt: [size('$allocations'), 0] },
        eq(size('$acknowledgements'), 0),
        isNull('$shipmentId'),
      ),
      and(
        eq('$eventType', 'picked'),
        present('$operationId'),
        eq('$reservationEffect', 'none'),
        { $gt: [size('$acknowledgements'), 0] },
        isNull('$shipmentId'),
      ),
      and(
        eq('$eventType', 'shipped'),
        present('$operationId'),
        eq('$reservationEffect', 'consume'),
        { $gt: [size('$allocations'), 0] },
        present('$shipmentId'),
        eq(size('$acknowledgements'), 0),
      ),
      and(
        eq('$eventType', 'cancelled'),
        present('$operationId'),
        isNull('$shipmentId'),
        or(
          and(
            eq('$reservationEffect', 'none'),
            eq(size('$allocations'), 0),
            eq(size('$acknowledgements'), 0),
          ),
          and(
            eq('$reservationEffect', 'release'),
            { $gt: [size('$allocations'), 0] },
            when(
              { $gt: [size('$acknowledgements'), 0] },
              {
                $setEquals: [
                  map('$acknowledgements', ['$$item.allocationId', '$$item.quantity']),
                  map('$allocations', ['$$item.allocationId', '$$item.quantity']),
                ],
              },
            ),
          ),
        ),
      ),
    ),
  ],
  [
    scopedIndex('uq_sales_events_revision', { salesOrderId: 1, sourceRevision: 1 }, true),
    scopedIndex('uq_sales_events_operation', { operationId: 1 }, true, {
      operationId: { $type: 'objectId' },
    }),
    scopedIndex('ix_sales_events_timeline', { salesOrderId: 1, createdAt: 1, _id: 1 }),
  ],
);
