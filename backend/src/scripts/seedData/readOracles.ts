import type { ClientSession } from 'mongodb';
import type { Workspace } from '../../modules/auth/ownerRepository.js';
import { sampleSnapshot, type ReadDependencies } from '../../modules/workspaces/domainSnapshot.js';
import {
  readDashboard,
  reportObservation,
  reportPage,
  normalizedReport,
} from '../../modules/reports/reportReadService.js';
import type { DemoManifest } from './analyze.js';
import { readCount } from '../../modules/counts/countReadService.js';

/** Independent D32 read expectations, evaluated by verify inside its caller-owned snapshot. */
export async function reconcileReadOracles(
  deps: ReadDependencies,
  m: DemoManifest,
  workspace: Workspace,
  session: ClientSession,
  remaining: () => number,
): Promise<string[]> {
  const scope = sampleSnapshot(deps, workspace, session, remaining),
    issues: string[] = [];
  for (const [warehouseId, expected] of [
    [null, [6, 2, 2]],
    ['srt', [1, 1, 2]],
    ['amd', [6, 1, 0]],
  ] as const) {
    const id = warehouseId
      ? m.records.get(`warehouses:warehouse.${warehouseId}`)!.id.toHexString()
      : null;
    const { data } = await readDashboard(deps, scope, id ? { warehouseId: id } : {});
    if (
      data.lowStockSkuCount !== expected[0] ||
      data.openReceiptOrderCount !== expected[1] ||
      data.awaitingDispatchOrderCount !== expected[2] ||
      data.recentMovements.length !== 10
    )
      issues.push(`dashboard ${warehouseId ?? 'all'}: literal cards/history differ.`);
  }
  for (const [kind, count] of [
    ['current-inventory', 25],
    ['low-stock', 7],
    ['outstanding-purchases', 2],
    ['movements', 30],
  ] as const) {
    const descriptor = normalizedReport(kind, {}),
      r = await reportObservation(deps, scope, (s) => reportPage(s, descriptor));
    if (r.totalRows !== count) issues.push(`${kind}: literal full-match total differs.`);
    if (kind === 'outstanding-purchases') {
      const expected = [
        ['po.po02', 'product.p02', 15],
        ['po.po03', 'product.p04', 12],
      ] as const;
      for (const [source, product, qty] of expected) {
        const po = m.records.get(`purchase_orders:${source}`)!.id.toHexString(),
          p = m.records.get(`products:${product}`)!.id.toHexString();
        if (
          !r.rows.some(
            (row) =>
              'purchaseOrderId' in row &&
              row.purchaseOrderId === po &&
              'product' in row &&
              row.product.productId === p &&
              'openReceivable' in row &&
              row.openReceivable === qty,
          )
        )
          issues.push(`${source}: incoming expectation differs.`);
      }
    }
  }
  const movements = await reportObservation(deps, scope, (s) =>
    reportPage(s, normalizedReport('movements', { page: '2' })),
  );
  if (movements.rows.length !== 5 || movements.totalRows !== 30)
    issues.push('movements: second page differs.');
  for (const [key, fresh, postable] of [
    ['count.ct03', true, true],
    ['count.ct05', true, false],
    ['count.ct06', false, false],
  ] as const) {
    const r = await readCount(deps, scope, m.records.get(`stock_counts:${key}`)!.id);
    if (r.dto.eligibility?.fresh !== fresh || r.dto.eligibility.postable !== postable)
      issues.push(`${key}: count eligibility differs.`);
  }
  return issues;
}
