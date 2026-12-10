import { TransferSchema, type Transfer, type TransferRow } from '@stockroom/contracts';
import type { Db, ObjectId, Long } from 'mongodb';
import { projectActor } from '../products/productMapper.js';
import type {
  StoredMutable,
  ProductSnapshot,
  WarehouseSnapshot,
  BinSnapshot,
} from '../inventory/postingModels.js';
import type { ActionStamp } from '../purchasing/purchaseRepository.js';
export type TransferLine = {
  lineId: ObjectId;
  product: ProductSnapshot;
  quantity: Long;
  sourceAllocations: {
    allocationId: ObjectId;
    bin: BinSnapshot;
    quantity: Long;
    balanceId: ObjectId | null;
  }[];
  destinationPlacements: {
    placementId: ObjectId;
    bin: BinSnapshot;
    balanceId: ObjectId;
    quantity: Long;
  }[];
};
export type TransferRecord = StoredMutable & {
  reference: string;
  status: Transfer['status'];
  sourceWarehouse: WarehouseSnapshot;
  destinationWarehouse: WarehouseSnapshot;
  lines: TransferLine[];
  dispatch: ActionStamp | null;
  receipt: ActionStamp | null;
  cancellation: ActionStamp | null;
};
export const transfers = (db: Db) =>
  db.collection<TransferRecord>('transfers', { promoteLongs: false });
const bin = (b: BinSnapshot) => ({
  binId: b.binId.toHexString(),
  warehouseId: b.warehouseId.toHexString(),
  code: b.code,
  name: b.name,
});
const warehouse = (w: WarehouseSnapshot) => ({
  warehouseId: w.warehouseId.toHexString(),
  code: w.code,
  name: w.name,
});
const stamp = (s: ActionStamp | null) =>
  s
    ? {
        operationId: s.operationId.toHexString(),
        at: s.at.toISOString(),
        actor: projectActor(s.actor),
      }
    : null;
export function projectTransfer(r: TransferRecord): Transfer {
  return TransferSchema.parse({
    id: r._id.toHexString(),
    reference: r.reference,
    status: r.status,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
    revision: r.revision.toString(),
    sourceWarehouse: warehouse(r.sourceWarehouse),
    destinationWarehouse: warehouse(r.destinationWarehouse),
    lines: r.lines.map((l) => ({
      lineId: l.lineId.toHexString(),
      product: {
        productId: l.product.productId.toHexString(),
        sku: l.product.sku,
        name: l.product.name,
        unit: l.product.unit,
      },
      quantity: Number(l.quantity.toString()),
      sourceAllocations: l.sourceAllocations.map((a) => ({
        allocationId: a.allocationId.toHexString(),
        bin: bin(a.bin),
        quantity: Number(a.quantity.toString()),
        balanceId: a.balanceId?.toHexString() ?? null,
      })),
      destinationPlacements: l.destinationPlacements.map((p) => ({
        placementId: p.placementId.toHexString(),
        bin: bin(p.bin),
        balanceId: p.balanceId.toHexString(),
        quantity: Number(p.quantity.toString()),
      })),
      transit: r.status === 'inTransit' ? Number(l.quantity.toString()) : 0,
    })),
    dispatch: stamp(r.dispatch),
    receipt: stamp(r.receipt),
    cancellation: stamp(r.cancellation),
  });
}
export function projectTransferRow(r: TransferRecord): TransferRow {
  const d = projectTransfer(r);
  return {
    id: d.id,
    reference: d.reference,
    status: d.status,
    createdAt: d.createdAt,
    updatedAt: d.updatedAt,
    revision: d.revision,
    sourceWarehouse: d.sourceWarehouse,
    destinationWarehouse: d.destinationWarehouse,
    lineCount: d.lines.length,
  };
}
export const UNFINISHED_TRANSFER_STATES = ['draft', 'inTransit'] as const;
