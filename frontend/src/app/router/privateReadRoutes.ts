import { validStockDestination } from '../../features/inventory/readPolicy';
import { validPurchaseDestination } from '../../features/purchasing/readPolicy';

import { validSalesDestination } from '../../features/sales/readPolicy';

import { validFulfillmentDestination } from '../../features/sales/fulfillmentPolicy';
import { validTransferDestination } from '../../features/transfers/readPolicy';
import { validReportDestination } from '../../features/reports/readPolicy';
import { REPORT_KINDS } from '@stockroom/contracts';
import { validCountDestination } from '../../features/counts/readPolicy';
export const privateHome = '/app';
export const settingsSegment = 'settings';
export const privateSettings = `${privateHome}/${settingsSegment}`;

/** Only implemented reads can be resumed. Unavailable route placeholders are not reads. */
export function privateReadDestination(value: string): string {
  if (/[\\#\p{Cc}]/u.test(value) || /%(?![a-f0-9]{2})/i.test(value)) return privateHome;
  const [path, query, extra] = value.split('?');
  if (extra !== undefined || path?.includes('%')) return privateHome;
  if (path === privateSettings && query === undefined) return privateSettings;
  for (const kind of REPORT_KINDS)
    if (path === `/app/reports/${kind}`)
      return validReportDestination(new URLSearchParams(query ?? ''), kind) ? value : privateHome;
  if (path === '/app/reports')
    return validReportDestination(new URLSearchParams(query ?? ''), 'current-inventory')
      ? value
      : privateHome;
  if (path === '/app/counts')
    return validCountDestination(new URLSearchParams(query ?? '')) ? value : privateHome;
  if (/^\/app\/counts\/[a-f0-9]{24}$/.test(path ?? '') && query === undefined) return value;
  if (path === '/app/transfers')
    return validTransferDestination(new URLSearchParams(query ?? '')) ? value : privateHome;
  if (/^\/app\/transfers\/[a-f0-9]{24}$/.test(path ?? '') && query === undefined) return value;
  if (path === '/app/shipments')
    return validFulfillmentDestination(new URLSearchParams(query ?? '')) ? value : privateHome;
  if (/^\/app\/shipments\/[a-f0-9]{24}$/.test(path ?? '') && query === undefined) return value;
  if (/^\/app\/sales-orders\/[a-f0-9]{24}\/pick-list$/.test(path ?? '') && query === undefined)
    return value;
  if (path === '/app/sales-orders')
    return validSalesDestination(new URLSearchParams(query ?? '')) ? value : privateHome;
  if (/^\/app\/sales-orders\/[a-f0-9]{24}$/.test(path ?? '') && query === undefined) return value;
  if (path === '/app/purchase-orders' || path === '/app/receipts')
    return validPurchaseDestination(new URLSearchParams(query ?? ''), path === '/app/receipts')
      ? value
      : privateHome;
  if (/^\/app\/(?:purchase-orders|receipts)\/[a-f0-9]{24}$/.test(path ?? '') && query === undefined)
    return value;
  if (path === '/app/inventory' || path === '/app/movements') {
    return validStockDestination(new URLSearchParams(query ?? ''), path === '/app/movements')
      ? value
      : privateHome;
  }
  if (/^\/app\/movements\/[a-f0-9]{24}$/.test(path ?? '') && query === undefined) return value;
  if (path !== privateHome || !query) return privateHome;

  // D28 dashboard scope: one warehouse or the explicit all-active scope, never both.
  return /^(?:warehouseId=[a-f0-9]{24}|warehouseScope=active)$/.test(query)
    ? `${privateHome}?${query}`
    : privateHome;
}

export function loginDestination(search: string): string {
  const entries = [...new URLSearchParams(search)];
  const entry = entries[0];
  return entries.length === 1 && entry?.[0] === 'returnTo'
    ? privateReadDestination(entry[1])
    : privateHome;
}

export function loginRedirect(destination: string): string {
  const safe = privateReadDestination(destination);
  return safe === privateHome ? '/login' : `/login?${new URLSearchParams({ returnTo: safe })}`;
}
