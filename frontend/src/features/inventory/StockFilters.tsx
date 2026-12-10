import { useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useAccess } from '../../app/providers/AccessContext';
import { IdentitySelect } from '../../components/forms/IdentitySelect';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
import type { ReadUrl } from '../../lib/query/readUrl';

function StockSelector({
  family,
  id,
  warehouseId,
  choose,
}: {
  family: 'product' | 'warehouse' | 'bin';
  id?: string;
  warehouseId?: string;
  choose: (id: string | null) => void;
}) {
  const api = useCatalogApi();
  const access = useAccess();
  const [search, setSearch] = useState('');
  const enabled = access.phase === 'private' && (family !== 'bin' || Boolean(warehouseId));
  const query = useInfiniteQuery({
    queryKey: ['stock-filter-options', access.epoch, family, warehouseId, search],
    enabled,
    initialPageParam: 1,
    queryFn: async ({ pageParam, signal }) => {
      const params = new URLSearchParams({
        state: 'all',
        page: String(pageParam),
        ...(search ? { q: search } : {}),
      });
      if (family === 'product') {
        const result = await api.listProducts(params, signal);
        return {
          options: result.data.map((row) => ({
            id: row.id,
            label: `${row.sku} — ${row.name}${row.status === 'archived' ? ' (archived)' : ''}`,
          })),
          page: result.meta.page,
        };
      }
      if (family === 'warehouse') {
        const result = await api.listWarehouses(params, signal);
        return {
          options: result.data.map((row) => ({
            id: row.id,
            label: `${row.code} — ${row.name}${row.status === 'archived' ? ' (archived)' : ''}`,
          })),
          page: result.meta.page,
        };
      }
      const result = await api.listBins(warehouseId!, params, signal);
      return {
        options: result.data.map((row) => ({
          id: row.id,
          label: `${row.code}${row.name ? ` — ${row.name}` : ''}${row.status === 'archived' ? ' (archived)' : ''}`,
        })),
        page: result.meta.page,
      };
    },
    getNextPageParam: (last) => (last.page?.hasNext ? last.page.number + 1 : undefined),
  });
  const options = query.data?.pages.flatMap((page) => page.options) ?? [];
  return (
    <IdentitySelect
      label={family === 'product' ? 'Product' : family === 'warehouse' ? 'Warehouse' : 'Bin'}
      selection={
        id ? (options.find((row) => row.id === id) ?? { id, label: `Record ${id}` }) : null
      }
      search={search}
      options={options}
      state={
        !enabled
          ? 'gated'
          : query.isPaused
            ? 'paused'
            : query.isPending
              ? 'loading'
              : query.isError
                ? 'failed'
                : 'ready'
      }
      onSearch={setSearch}
      onPick={(value) => choose(value.id)}
      clear={() => choose(null)}
      {...(query.hasNextPage && !query.isFetchingNextPage
        ? {
            loadMore: () => {
              void query.fetchNextPage();
            },
          }
        : {})}
    />
  );
}
export function StockFilters({
  applied,
  change,
}: {
  applied: ReadUrl;
  change: (filters: Record<string, string>) => void;
}) {
  const set = (key: string, value: string | null) => {
    const filters = { ...applied.filters };
    if (value) filters[key] = value;
    else delete filters[key];
    if (key === 'warehouseId') {
      delete filters.binId;
      delete filters.warehouseScope;
    }
    change(filters);
  };
  return (
    <div className="list-toolbar">
      <StockSelector
        family="product"
        {...(applied.filters.productId ? { id: applied.filters.productId } : {})}
        choose={(value) => set('productId', value)}
      />
      <StockSelector
        family="warehouse"
        {...(applied.filters.warehouseId ? { id: applied.filters.warehouseId } : {})}
        choose={(value) => set('warehouseId', value)}
      />
      <StockSelector
        key={applied.filters.warehouseId ?? 'no-warehouse'}
        family="bin"
        {...(applied.filters.binId ? { id: applied.filters.binId } : {})}
        {...(applied.filters.warehouseId ? { warehouseId: applied.filters.warehouseId } : {})}
        choose={(value) => set('binId', value)}
      />
      {!applied.filters.warehouseId && (
        <label>
          <input
            type="checkbox"
            checked={applied.filters.warehouseScope === 'active'}
            onChange={(event) => set('warehouseScope', event.target.checked ? 'active' : null)}
          />{' '}
          Active warehouses only
        </label>
      )}
    </div>
  );
}
