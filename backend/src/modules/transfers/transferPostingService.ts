import { creationSeed } from '../workspaces/domainIdentities.js';
import type { PublicAction } from '@stockroom/contracts';
import { Long, ObjectId } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import type { PostingAttempt, PostingAuthority } from '../inventory/postingAuthority.js';
import type { FrozenPosting } from '../inventory/postingIntent.js';
import { postSourceAction, type TransferPostingOwner } from '../inventory/sourcePosting.js';
import {
  acceptedRecords,
  movementRecords,
  type StoredResult,
  type BalanceRecord,
} from '../inventory/postingModels.js';
import {
  admitStockTuples,
  readStockBalance,
  materializeStockBalance,
  changeStockBalance,
  markTupleUnitUsed,
  stockLong,
  stockIntegrity,
  type StockTuple,
  type StockSelection,
} from '../inventory/inventoryKernel.js';
import { requireWorkspaceCurrency } from '../products/productService.js';
import { acquireWarehouseControl } from '../warehouses/warehouseRepository.js';
import { transfers, projectTransfer, type TransferRecord } from './transferRepository.js';
import { reviewTransfer, transferState } from './transferDraftService.js';
async function source(
  c: PostingAttempt,
  id: string,
  revision: string,
  states: TransferRecord['status'][],
) {
  const r = await transfers(c.db).findOne(
    { _id: new ObjectId(id), workspaceId: c.workspaceId },
    { session: c.session, timeoutMS: c.remaining() },
  );
  if (!r) throw new ApiProblem(404, 'NOT_FOUND', 'The transfer was not found.');
  reviewTransfer(r, revision);
  if (!states.includes(r.status)) transferState(r);
  projectTransfer(r);
  return r;
}
async function tuples(c: PostingAttempt, r: TransferRecord, selections: StockSelection[]) {
  const result = await admitStockTuples(c, selections, async () => {
    const ids = [r.sourceWarehouse.warehouseId, r.destinationWarehouse.warehouseId].sort((a, b) =>
      a.toHexString().localeCompare(b.toHexString()),
    );
    for (const id of ids) {
      const row = await acquireWarehouseControl(c.db, c.workspaceId, id, {
        session: c.session,
        timeoutMS: c.remaining(),
      });
      if (!row || row.status !== 'active')
        throw new ApiProblem(409, 'MASTER_CHANGED', 'A transfer warehouse is unavailable.');
    }
  });
  for (const t of result) {
    const saved = r.lines.find((l) => l.product.productId.equals(t.product._id));
    if (!saved || saved.product.unit !== t.product.unit || saved.product.sku !== t.product.sku)
      stockIntegrity('The saved transfer unit or SKU is inconsistent.');
    requireWorkspaceCurrency(c.workspace, t.product.currency);
  }
  return result;
}
const selections = (r: TransferRecord) =>
  r.lines.flatMap((l) =>
    l.sourceAllocations.map((a) => ({
      productId: l.product.productId,
      warehouseId: r.sourceWarehouse.warehouseId,
      binId: a.bin.binId,
    })),
  );
function result(
  r: TransferRecord,
  status: TransferRecord['status'],
  movementIds: ObjectId[] = [],
): StoredResult {
  return {
    sourceRevision: Long.fromBigInt(stockLong(r.revision) + 1n),
    sourceStatus: status,
    receiptId: null,
    shipmentId: null,
    movementIds,
    reservationIds: [],
    salesOrderEventId: null,
  };
}
async function movement(
  c: PostingAttempt,
  r: TransferRecord,
  f: FrozenPosting,
  index: number,
  line: TransferRecord['lines'][number],
  contributionId: ObjectId,
  bin: TransferRecord['lines'][number]['sourceAllocations'][number]['bin'],
  balanceId: ObjectId,
  quantity: Long,
  receipt: boolean,
) {
  const id = f.effectIds[index]!;
  await movementRecords(c.db).insertOne(
    {
      _id: id,
      schemaVersion: 1,
      workspaceId: c.workspaceId,
      createdAt: c.now,
      createdBy: c.actor,
      seed: creationSeed(id),
      operationId: f.operationId,
      source: { type: 'transfer', id: r._id, reference: r.reference },
      sourceLineId: line.lineId,
      contributionId,
      leg: receipt ? 'transferReceipt' : 'dispatch',
      type: receipt ? 'transferReceipt' : 'transferDispatch',
      product: line.product,
      warehouse: receipt ? r.destinationWarehouse : r.sourceWarehouse,
      bin,
      balanceId,
      quantityDelta: receipt ? quantity : Long.fromBigInt(-stockLong(quantity)),
      reason: null,
      counterpartWarehouse: receipt ? r.sourceWarehouse : r.destinationWarehouse,
      postedAt: c.now,
    },
    { session: c.session, timeoutMS: c.remaining() },
  );
  return id;
}
async function dispatchProof(c: PostingAttempt, r: TransferRecord) {
  if (!r.dispatch) stockIntegrity('The dispatch stamp is missing.');
  const options = () => ({ session: c.session, timeoutMS: c.remaining() });
  const accepted = await acceptedRecords(c.db).findOne(
    {
      _id: r.dispatch.operationId,
      workspaceId: c.workspaceId,
      action: 'transfer.dispatch',
      'source.id': r._id,
    },
    options(),
  );
  const allocations = r.lines.flatMap((l) =>
    l.sourceAllocations.map((a) => ({ line: l, allocation: a })),
  );
  if (!accepted || accepted.result.movementIds.length !== allocations.length)
    stockIntegrity('The accepted dispatch evidence is incomplete.');
  const rows = await movementRecords(c.db)
    .find(
      {
        workspaceId: c.workspaceId,
        operationId: r.dispatch.operationId,
        'source.type': 'transfer',
        'source.id': r._id,
        leg: 'dispatch',
      },
      options(),
    )
    .limit(201)
    .toArray();
  if (rows.length !== allocations.length) stockIntegrity('The dispatch movements are incomplete.');
  for (const { line, allocation: a } of allocations) {
    if (
      !a.balanceId ||
      !rows.some(
        (m) =>
          accepted.result.movementIds.some((id) => id.equals(m._id)) &&
          m.sourceLineId.equals(line.lineId) &&
          m.contributionId.equals(a.allocationId) &&
          m.bin.binId.equals(a.bin.binId) &&
          m.balanceId.equals(a.balanceId!) &&
          m.warehouse.warehouseId.equals(r.sourceWarehouse.warehouseId) &&
          m.counterpartWarehouse?.warehouseId.equals(r.destinationWarehouse.warehouseId) &&
          m.product.productId.equals(line.product.productId) &&
          stockLong(m.quantityDelta) === -stockLong(a.quantity),
      )
    )
      stockIntegrity('An original dispatch contribution differs from its source.');
  }
}
const cancel: TransferPostingOwner<'transfer.cancel', TransferRecord> = {
  action: 'transfer.cancel',
  allowedStates: ['draft'],
  prepare: async (c, input, f) => {
    const r = await source(c, f.sourceId, input.expectedRevision, ['draft']);
    await tuples(c, r, selections(r));
    if (
      await acceptedRecords(c.db).findOne(
        { workspaceId: c.workspaceId, action: 'transfer.dispatch', 'source.id': r._id },
        { session: c.session, timeoutMS: c.remaining() },
      )
    )
      stockIntegrity('The Draft has accepted dispatch history.');
    return r;
  },
  apply: async (c, _input, r, f) => ({
    changes: {
      status: 'cancelled',
      cancellation: { operationId: f.operationId, at: c.now, actor: c.actor },
    },
    result: result(r, 'cancelled'),
  }),
};
type DispatchPrepared = {
  r: TransferRecord;
  items: {
    line: TransferRecord['lines'][number];
    allocation: TransferRecord['lines'][number]['sourceAllocations'][number];
    tuple: StockTuple;
    balance: BalanceRecord;
  }[];
};
const dispatch: TransferPostingOwner<'transfer.dispatch', DispatchPrepared> = {
  action: 'transfer.dispatch',
  allowedStates: ['draft'],
  prepare: async (c, input, f) => {
    const r = await source(c, f.sourceId, input.expectedRevision, ['draft']);
    const selected = r.lines.flatMap((line) =>
        line.sourceAllocations.map((allocation) => ({ line, allocation })),
      ),
      admitted = await tuples(c, r, selections(r));
    const items: DispatchPrepared['items'] = [];
    const shortages: {
      lineId: string;
      product: { productId: string; sku: string; name: string; unit: string };
      requested: number;
      available: number;
      shortage: number;
    }[] = [];
    for (const l of r.lines) {
      let usable = 0n;
      for (const [i, s] of selected.entries()) {
        if (!s.line.lineId.equals(l.lineId)) continue;
        const balance = await readStockBalance(c, admitted[i]!);
        const qty = stockLong(s.allocation.quantity);
        if (balance) {
          if (s.allocation.balanceId && !s.allocation.balanceId.equals(balance._id))
            stockIntegrity('A saved source balance identity differs from its tuple.');
          const h = stockLong(balance.onHand),
            reserved = stockLong(balance.reserved);
          if (reserved < 0n || h < reserved) stockIntegrity('Source stock arithmetic is invalid.');
          const available = h - reserved;
          usable += available < qty ? available : qty;
          items.push({ ...s, tuple: admitted[i]!, balance });
        }
      }
      const requested = stockLong(l.quantity);
      if (usable < requested)
        shortages.push({
          lineId: l.lineId.toHexString(),
          product: {
            productId: l.product.productId.toHexString(),
            sku: l.product.sku,
            name: l.product.name,
            unit: l.product.unit,
          },
          requested: Number(requested),
          available: Number(usable),
          shortage: Number(requested - usable),
        });
    }
    if (shortages.length)
      throw new ApiProblem(
        409,
        'STOCK_SHORTAGE',
        'The full saved plan needs sufficient available stock in every selected source bin.',
        { kind: 'shortages', lines: shortages },
      );
    return { r, items };
  },
  apply: async (c, _input, { r, items }, f) => {
    const movementIds: ObjectId[] = [];
    const lines = r.lines.map((l) => ({
      ...l,
      sourceAllocations: l.sourceAllocations.map((a) => ({ ...a })),
    }));
    for (const item of [...items].sort(
      (a, b) =>
        a.line.product.productId
          .toHexString()
          .localeCompare(b.line.product.productId.toHexString()) ||
        a.allocation.bin.binId.toHexString().localeCompare(b.allocation.bin.binId.toHexString()),
    )) {
      await markTupleUnitUsed(c, item.tuple);
      await changeStockBalance(
        c,
        item.balance,
        { kind: 'dispatch', quantity: stockLong(item.allocation.quantity) },
        { action: 'transfer.dispatch', operationId: f.operationId },
      );
      const allocation = lines
        .find((l) => l.lineId.equals(item.line.lineId))!
        .sourceAllocations.find((a) => a.allocationId.equals(item.allocation.allocationId))!;
      allocation.balanceId = item.balance._id;
      movementIds.push(
        await movement(
          c,
          r,
          f,
          movementIds.length,
          item.line,
          allocation.allocationId,
          allocation.bin,
          item.balance._id,
          allocation.quantity,
          false,
        ),
      );
    }
    return {
      changes: {
        status: 'inTransit',
        lines,
        dispatch: { operationId: f.operationId, at: c.now, actor: c.actor },
      },
      result: result(r, 'inTransit', movementIds),
    };
  },
};
type ReceivePrepared = {
  r: TransferRecord;
  items: {
    line: TransferRecord['lines'][number];
    tuple: StockTuple;
    quantity: Long;
    ordinal: number;
  }[];
};
const receive: TransferPostingOwner<'transfer.receive', ReceivePrepared> = {
  action: 'transfer.receive',
  allowedStates: ['inTransit'],
  prepare: async (c, input, f) => {
    const r = await source(c, f.sourceId, input.expectedRevision, ['inTransit']);
    await dispatchProof(c, r);
    if (input.lines.length !== r.lines.length)
      throw new ApiProblem(
        422,
        'RELATIONSHIP_INVALID',
        'Receive every dispatched line exactly once.',
      );
    const raw: Omit<ReceivePrepared['items'][number], 'tuple'>[] = [],
      selected: StockSelection[] = [];
    for (const l of input.lines) {
      const saved = r.lines.find((s) => s.lineId.toHexString() === l.transferLineId);
      if (
        !saved ||
        l.placements.reduce((n, p) => n + BigInt(p.quantity), 0n) !== stockLong(saved.quantity)
      )
        throw new ApiProblem(
          422,
          'INPUT_INVALID',
          'Destination placements must equal each entire dispatched line.',
        );
      for (const p of l.placements) {
        selected.push({
          productId: saved.product.productId,
          warehouseId: r.destinationWarehouse.warehouseId,
          binId: new ObjectId(p.bin.binId),
          binRevision: p.bin.expectedRevision,
        });
        raw.push({ line: saved, quantity: Long.fromString(p.quantity), ordinal: raw.length });
      }
    }
    const admitted = await tuples(c, r, selected);
    return { r, items: raw.map((p, i) => ({ ...p, tuple: admitted[i]! })) };
  },
  apply: async (c, _input, { r, items }, f) => {
    const lines = r.lines.map((l) => ({
      ...l,
      destinationPlacements: [] as TransferRecord['lines'][number]['destinationPlacements'],
    }));
    const movementIds: ObjectId[] = [];
    for (const p of [...items].sort(
      (a, b) =>
        a.line.product.productId
          .toHexString()
          .localeCompare(b.line.product.productId.toHexString()) ||
        a.tuple.bin._id.toHexString().localeCompare(b.tuple.bin._id.toHexString()),
    )) {
      const balance = await materializeStockBalance(c, p.tuple, f.balanceIds[p.ordinal]!);
      await markTupleUnitUsed(c, p.tuple);
      await changeStockBalance(
        c,
        balance,
        { kind: 'intake', quantity: stockLong(p.quantity) },
        { action: 'transfer.receive', operationId: f.operationId },
      );
      const placement = {
        placementId: f.identities.contributionIds[p.ordinal]!,
        bin: {
          binId: p.tuple.bin._id,
          warehouseId: p.tuple.bin.warehouseId,
          code: p.tuple.bin.code,
          name: p.tuple.bin.name,
        },
        balanceId: balance._id,
        quantity: p.quantity,
      };
      lines.find((l) => l.lineId.equals(p.line.lineId))!.destinationPlacements.push(placement);
      movementIds.push(
        await movement(
          c,
          r,
          f,
          p.ordinal,
          p.line,
          placement.placementId,
          placement.bin,
          balance._id,
          p.quantity,
          true,
        ),
      );
    }
    return {
      changes: {
        status: 'received',
        lines,
        receipt: { operationId: f.operationId, at: c.now, actor: c.actor },
      },
      result: result(r, 'received', movementIds),
    };
  },
};
export function postTransferAction<A extends Extract<PublicAction, `transfer.${string}`>>(
  authority: PostingAuthority,
  f: FrozenPosting<A>,
) {
  switch (f.action) {
    case 'transfer.dispatch':
      return postSourceAction(authority, f as FrozenPosting<'transfer.dispatch'>, dispatch);
    case 'transfer.receive':
      return postSourceAction(authority, f as FrozenPosting<'transfer.receive'>, receive);
    case 'transfer.cancel':
      return postSourceAction(authority, f as FrozenPosting<'transfer.cancel'>, cancel);
    default:
      throw new ApiProblem(422, 'INPUT_INVALID', 'Unsupported transfer action.');
  }
}
