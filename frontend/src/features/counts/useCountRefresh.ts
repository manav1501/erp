import { useQueryClient } from '@tanstack/react-query';
import { useAccess } from '../../app/providers/AccessContext';
export const countInvalidations = [
  'counts',
  'count',
  'count-blockers',
  'inventory',
  'inventory-context',
  'movements',
  'movements-context',
  'product',
  'products',
  'warehouse',
  'warehouses',
  'bin',
  'bins',
  'master-options',
  'workspace-settings',
  'dashboard',
  'reports',
  'sales-order',
  'sales-orders',
  'reservations',
  'product-archive-preview',
  'warehouse-archive-preview',
  'bin-archive-preview',
];
export function useCountRefresh() {
  const cache = useQueryClient(),
    access = useAccess();
  return async () => {
    if (!access.current(access.epoch) || access.phase !== 'private') return;
    await cache.invalidateQueries(
      { predicate: (q) => countInvalidations.includes(String(q.queryKey[0])) },
      { throwOnError: true },
    );
  };
}
