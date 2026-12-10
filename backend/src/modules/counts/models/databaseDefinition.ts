import {
  actor,
  and,
  array,
  date,
  decimal,
  defineCollection,
  delta,
  enumeration,
  eq,
  every,
  isNull,
  lineIdentity,
  mutable,
  nullable,
  object,
  or,
  present,
  qty,
  reference,
  revision,
  scopedIndex,
  text,
  when,
} from '../../../infrastructure/database/definitions.js';
import {
  balance,
  bin,
  product,
  stamp,
  warehouse,
} from '../../inventory/models/databaseSnapshots.js';

const line = object({
  lineId: { bsonType: 'objectId' },
  product,
  initialSnapshot: balance,
  snapshot: balance,
  counted: nullable(qty),
  variance: nullable(delta),
});
const complete = every('$lines', present('$$item.counted'));
const reviewMatches = and(present('$review'), eq('$review.generation', '$snapshotGeneration'));
export const stockCountDefinition = defineCollection(
  'stock_counts',
  {
    ...mutable,
    reference: reference('CT'),
    status: enumeration('draft', 'reviewed', 'posted', 'cancelled'),
    warehouse,
    bin,
    initialCapturedAt: date,
    capturedAt: date,
    snapshotGeneration: revision,
    lines: array(line, 1, 100),
    reason: nullable(text(500)),
    review: nullable(object({ at: date, actor, reviewedRevision: revision, generation: revision })),
    posted: nullable(stamp),
    cancelled: nullable(object({ at: date, actor })),
  },
  [
    ...lineIdentity,
    eq('$bin.warehouseId', '$warehouse.warehouseId'),
    every(
      '$lines',
      and(
        eq('$$item.initialSnapshot.balanceId', '$$item.snapshot.balanceId'),
        { $lte: ['$$item.initialSnapshot.reserved', '$$item.initialSnapshot.onHand'] },
        { $lte: ['$$item.snapshot.reserved', '$$item.snapshot.onHand'] },
        when(
          isNull('$$item.counted'),
          isNull('$$item.variance'),
          eq(decimal('$$item.variance'), {
            $subtract: [decimal('$$item.counted'), decimal('$$item.snapshot.onHand')],
          }),
        ),
      ),
    ),
    or(
      and(eq('$status', 'draft'), isNull('$review'), isNull('$posted'), isNull('$cancelled')),
      and(
        eq('$status', 'reviewed'),
        complete,
        reviewMatches,
        eq('$review.reviewedRevision', '$revision'),
        isNull('$posted'),
        isNull('$cancelled'),
      ),
      and(
        eq('$status', 'posted'),
        complete,
        reviewMatches,
        eq(decimal('$revision'), { $add: [decimal('$review.reviewedRevision'), 1] }),
        present('$posted'),
        isNull('$cancelled'),
        or(present('$reason'), every('$lines', eq('$$item.variance', 0))),
      ),
      and(eq('$status', 'cancelled'), isNull('$posted'), present('$cancelled')),
    ),
  ],
  [
    scopedIndex('uq_stock_counts_reference', { reference: 1 }, true),
    scopedIndex('ix_counts_bin_state', { 'bin.binId': 1, status: 1, createdAt: -1, _id: -1 }),
    scopedIndex('ix_counts_product', {
      'lines.product.productId': 1,
      status: 1,
      createdAt: -1,
      _id: -1,
    }),
  ],
);
