import {
  and,
  array,
  decimal,
  defineCollection,
  distinct,
  enumeration,
  eq,
  every,
  flatten,
  isNull,
  lineIdentity,
  mutable,
  ne,
  nullable,
  object,
  oid,
  or,
  positiveQty,
  present,
  reference,
  scopedIndex,
  size,
  sum,
} from '../../../infrastructure/database/definitions.js';
import { bin, product, stamp, warehouse } from '../../inventory/models/databaseSnapshots.js';

const sourceAllocation = object({
  allocationId: oid,
  bin,
  quantity: positiveQty,
  balanceId: nullable(oid),
});
const destinationPlacement = object({
  placementId: oid,
  bin,
  balanceId: oid,
  quantity: positiveQty,
});
const line = object({
  lineId: oid,
  product,
  quantity: positiveQty,
  sourceAllocations: array(sourceAllocation, 1),
  destinationPlacements: array(destinationPlacement),
});
const sources = flatten('$lines', 'sourceAllocations');
const destinations = flatten('$lines', 'destinationPlacements');
export const transferDefinition = defineCollection(
  'transfers',
  {
    ...mutable,
    reference: reference('TR'),
    status: enumeration('draft', 'inTransit', 'received', 'cancelled'),
    sourceWarehouse: warehouse,
    destinationWarehouse: warehouse,
    lines: array(line, 1, 100),
    dispatch: nullable(stamp),
    receipt: nullable(stamp),
    cancellation: nullable(stamp),
  },
  [
    ...lineIdentity,
    ne('$sourceWarehouse.warehouseId', '$destinationWarehouse.warehouseId'),
    distinct(sources, '$$item.allocationId'),
    distinct(destinations, '$$item.placementId'),
    { $lte: [size(sources), 200] },
    { $lte: [size(destinations), 200] },
    every(
      '$lines',
      and(
        distinct('$$item.sourceAllocations', '$$item.bin.binId'),
        distinct('$$item.destinationPlacements', '$$item.bin.binId'),
        eq(sum('$$item.sourceAllocations', '$$item.quantity'), decimal('$$item.quantity')),
      ),
    ),
    every(sources, eq('$$item.bin.warehouseId', '$sourceWarehouse.warehouseId')),
    every(destinations, eq('$$item.bin.warehouseId', '$destinationWarehouse.warehouseId')),
    or(
      and(
        eq('$status', 'draft'),
        isNull('$dispatch'),
        isNull('$receipt'),
        isNull('$cancellation'),
        eq(size(destinations), 0),
      ),
      and(
        eq('$status', 'cancelled'),
        isNull('$dispatch'),
        isNull('$receipt'),
        present('$cancellation'),
        eq(size(destinations), 0),
      ),
      and(
        eq('$status', 'inTransit'),
        present('$dispatch'),
        isNull('$receipt'),
        isNull('$cancellation'),
        eq(size(destinations), 0),
        every(sources, present('$$item.balanceId')),
      ),
      and(
        eq('$status', 'received'),
        present('$dispatch'),
        present('$receipt'),
        isNull('$cancellation'),
        every(sources, present('$$item.balanceId')),
        every(
          '$lines',
          eq(sum('$$item.destinationPlacements', '$$item.quantity'), decimal('$$item.quantity')),
        ),
      ),
    ),
  ],
  [
    scopedIndex('uq_transfers_reference', { reference: 1 }, true),
    scopedIndex('ix_transfers_state_time', { status: 1, createdAt: -1, _id: -1 }),
    scopedIndex('ix_transfers_source', {
      'sourceWarehouse.warehouseId': 1,
      status: 1,
      createdAt: -1,
      _id: -1,
    }),
    scopedIndex('ix_transfers_destination', {
      'destinationWarehouse.warehouseId': 1,
      status: 1,
      createdAt: -1,
      _id: -1,
    }),
    scopedIndex('ix_transfers_product', {
      'lines.product.productId': 1,
      status: 1,
      createdAt: -1,
      _id: -1,
    }),
  ],
);
