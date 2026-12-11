import { useQueryClient } from '@tanstack/react-query';
import { useAccess } from '../../app/providers/AccessContext';
export const transferInvalidations = [
  'transfers',
  'transfer',
  'transfer-stock',
  'counts',
  'count',
  'count-blockers',
  'inventory',
  'inventory-context',
  'movements',
  'movements-context',
  'product',
  'products',
  'master-options',
  'warehouse',
  'warehouses',
  'bin',
  'bins',
  'workspace-settings',
  'billing',
  'dashboard',
  'reports',
  'warehouse-archive-preview',
  'bin-archive-preview',
  'product-archive-preview',
];
export function useTransferRefresh() {
  const cache = useQueryClient(),
    access = useAccess();
  return async () => {
    if (!access.current(access.epoch) || access.phase !== 'private') return;
    await cache.invalidateQueries(
      { predicate: (q) => transferInvalidations.includes(String(q.queryKey[0])) },
      { throwOnError: true },
    );
  };
}
