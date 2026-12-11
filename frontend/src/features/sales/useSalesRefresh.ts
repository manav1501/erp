import { useQueryClient } from '@tanstack/react-query';
import { useAccess } from '../../app/providers/AccessContext';

export function useSalesRefresh() {
  const cache = useQueryClient();
  const access = useAccess();
  return async () => {
    if (!access.current(access.epoch) || access.phase !== 'private') return;
    const families = new Set([
      'sales-orders',
      'sales-order',
      'customer-sales-orders',
      'master-options',
      'sales-events',
      'sales-preview',
      'shipments',
      'fulfillment',
      'shipment',
      'pick-list',
      'customer-shipments',
      'dashboard',
      'reports',
      'counts',
      'count',
      'count-blockers',
      'inventory',
      'inventory-context',
      'movements',
      'movements-context',
      'product',
      'products',
      'workspace-settings',
      'billing',
      'customer-archive-preview',
      'warehouse-archive-preview',
      'bin-archive-preview',
      'product-archive-preview',
    ]);
    await cache.invalidateQueries(
      { predicate: (query) => families.has(String(query.queryKey[0])) },
      { throwOnError: true },
    );
  };
}
