import { useQueryClient } from '@tanstack/react-query';
import { useAccess } from '../../app/providers/AccessContext';

export function usePurchaseRefresh() {
  const cache = useQueryClient();
  const access = useAccess();
  return async () => {
    if (!access.current(access.epoch) || access.phase !== 'private') return;
    const families = new Set([
      'purchase-orders',
      'purchase-order',
      'supplier-purchase-orders',
      'master-options',
      'receivable-orders',
      'receipt-history',
      'receipt',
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
      'supplier-archive-preview',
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
