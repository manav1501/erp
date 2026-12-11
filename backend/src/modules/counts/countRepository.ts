import { StockCountSchema, CountRowSchema, type StockCount } from '@stockroom/contracts';
import { type Db, type ObjectId, type Long } from 'mongodb';
import type {
  StoredMutable,
  ProductSnapshot,
  WarehouseSnapshot,
  BinSnapshot,
  BalanceRecord,
} from '../inventory/postingModels.js';
import type { StoredActor } from '../auth/ownerRepository.js';
import type { ActionStamp } from '../purchasing/purchaseRepository.js';
import { projectActor } from '../products/productMapper.js';
export type BalanceSnapshot = { balanceId: ObjectId; revision: Long; onHand: Long; reserved: Long };
export type CountLine = {
  lineId: ObjectId;
  product: ProductSnapshot;
  initialSnapshot: BalanceSnapshot;
  snapshot: BalanceSnapshot;
  counted: Long | null;
  variance: Long | null;
};
export type CountRecord = StoredMutable & {
  reference: string;
  status: StockCount['status'];
  warehouse: WarehouseSnapshot;
  bin: BinSnapshot;
  initialCapturedAt: Date;
  capturedAt: Date;
  snapshotGeneration: Long;
  lines: CountLine[];
  reason: string | null;
  review: { at: Date; actor: StoredActor; reviewedRevision: Long; generation: Long } | null;
  posted: ActionStamp | null;
  cancelled: { at: Date; actor: StoredActor } | null;
};
export const counts = (db: Db) =>
  db.collection<CountRecord>('stock_counts', { promoteLongs: false });
export const snapshot = (b: BalanceRecord): BalanceSnapshot => ({
  balanceId: b._id,
  revision: b.revision,
  onHand: b.onHand,
  reserved: b.reserved,
});
export const countTarget = (r: CountRecord) => ({
  kind: 'stockCount' as const,
  id: r._id.toHexString(),
  reference: r.reference,
  parentId: null,
});
const balanceDTO = (b: BalanceSnapshot) => ({
  balanceId: b.balanceId.toHexString(),
  revision: b.revision.toString(),
  onHand: Number(b.onHand.toString()),
  reserved: Number(b.reserved.toString()),
});
export const countProductDTO = (p: ProductSnapshot) => ({
  productId: p.productId.toHexString(),
  sku: p.sku,
  name: p.name,
  unit: p.unit,
});
export function countRow(r: CountRecord) {
  return CountRowSchema.parse({
    id: r._id.toHexString(),
    reference: r.reference,
    revision: r.revision.toString(),
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
    status: r.status,
    warehouse: {
      warehouseId: r.warehouse.warehouseId.toHexString(),
      code: r.warehouse.code,
      name: r.warehouse.name,
    },
    bin: {
      binId: r.bin.binId.toHexString(),
      warehouseId: r.bin.warehouseId.toHexString(),
      code: r.bin.code,
      name: r.bin.name,
    },
    lineCount: r.lines.length,
  });
}
export function projectCount(r: CountRecord, eligibility: StockCount['eligibility']): StockCount {
  const { lineCount: _lineCount, ...base } = countRow(r);
  return StockCountSchema.parse({
    ...base,
    initialCapturedAt: r.initialCapturedAt.toISOString(),
    capturedAt: r.capturedAt.toISOString(),
    snapshotGeneration: r.snapshotGeneration.toString(),
    lines: r.lines.map((l) => ({
      lineId: l.lineId.toHexString(),
      product: countProductDTO(l.product),
      initialSnapshot: balanceDTO(l.initialSnapshot),
      snapshot: balanceDTO(l.snapshot),
      counted: l.counted === null ? null : Number(l.counted.toString()),
      variance: l.variance === null ? null : Number(l.variance.toString()),
    })),
    reason: r.reason,
    review: r.review && {
      at: r.review.at.toISOString(),
      actor: projectActor(r.review.actor),
      reviewedRevision: r.review.reviewedRevision.toString(),
      generation: r.review.generation.toString(),
    },
    posted: r.posted && {
      at: r.posted.at.toISOString(),
      actor: projectActor(r.posted.actor),
      operationId: r.posted.operationId.toHexString(),
    },
    cancelled: r.cancelled && {
      at: r.cancelled.at.toISOString(),
      actor: projectActor(r.cancelled.actor),
    },
    eligibility,
  });
}
