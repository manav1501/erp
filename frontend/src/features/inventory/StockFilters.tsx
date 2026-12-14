import { useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useAccess } from '../../app/providers/AccessContext';
import { IdentitySelect } from '../../components/forms/IdentitySelect';
import { Checkbox } from '../../components/ui/checkbox';
import { Label } from '../../components/ui/label';
import { useCatalogApi } from '../../lib/api/useCatalogApi';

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
  filters,
  onChange,
}: {
  filters: Record<string, string>;
  onChange: (filters: Record<string, string>) => void;
}) {
  const set = (key: string, value: string | null) => {
    const next = { ...filters };
    if (value) next[key] = value;
    else delete next[key];
    if (key === 'warehouseId') {
      delete next.binId;
      delete next.warehouseScope;
    }
    onChange(next);
  };
  return (
    <div className="grid gap-4">
      <StockSelector
        family="product"
        {...(filters.productId ? { id: filters.productId } : {})}
        choose={(value) => set('productId', value)}
      />
      <StockSelector
        family="warehouse"
        {...(filters.warehouseId ? { id: filters.warehouseId } : {})}
        choose={(value) => set('warehouseId', value)}
      />
      <StockSelector
        key={filters.warehouseId ?? 'no-warehouse'}
        family="bin"
        {...(filters.binId ? { id: filters.binId } : {})}
        {...(filters.warehouseId ? { warehouseId: filters.warehouseId } : {})}
        choose={(value) => set('binId', value)}
      />
      {!filters.warehouseId && (
        <div className="flex items-center gap-2">
          <Checkbox
            id="stock-active-warehouses"
            checked={filters.warehouseScope === 'active'}
            onCheckedChange={(checked) => set('warehouseScope', checked === true ? 'active' : null)}
          />
          <Label htmlFor="stock-active-warehouses">Active warehouses only</Label>
        </div>
      )}
    </div>
  );
}