import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import type { Bin, Contact, Product, Warehouse } from '@stockroom/contracts';
import { useAccess } from '../../app/providers/AccessContext';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
import { IdentitySelect } from './IdentitySelect';
import { FieldError } from './FormErrors';

export type PickedMaster = Bin | Contact | Product | Warehouse;
type Family = 'customer' | 'supplier' | 'product' | 'warehouse' | 'bin';
/** Shared paged selection. A background result never replaces the user's captured selection. */
export function MasterPicker({
  family,
  label,
  inputId,
  selection,
  warehouseId,
  state = 'active',
  disabled = false,
  onPick,
  onPendingChange,
  clear,
  errors = [],
}: {
  family: Family;
  label: string;
  inputId: string;
  selection: { id: string; label: string } | null;
  warehouseId?: string;
  state?: 'active' | 'all';
  disabled?: boolean;
  onPick: (record: PickedMaster) => void;
  onPendingChange?: (pending: boolean) => void;
  clear?: () => void;
  errors?: string[];
}) {
  const api = useCatalogApi();
  const access = useAccess();
  const [search, setSearch] = useState('');
  const [failure, setFailure] = useState<string | null>(null);
  const [selecting, setSelecting] = useState(false);
  const sequence = useRef(0);
  const blocked = useRef(disabled);
  useLayoutEffect(() => {
    blocked.current = disabled;
  }, [disabled]);
  useEffect(
    () => () => {
      sequence.current++;
    },
    [family, warehouseId],
  );
  const enabled =
    !disabled && access.phase === 'private' && (family !== 'bin' || Boolean(warehouseId));
  const query = useInfiniteQuery({
    queryKey: ['master-options', access.epoch, family, warehouseId, state, search],
    enabled,
    initialPageParam: 1,
    queryFn: async ({ pageParam, signal }) => {
      const params = new URLSearchParams({
        state,
        page: String(pageParam),
        ...(search ? { q: search } : {}),
      });
      if (family === 'supplier' || family === 'customer') {
        const response = await (family === 'supplier'
          ? api.listSuppliers(params, signal)
          : api.listCustomers(params, signal));
        return {
          rows: response.data.map((row) => ({
            id: row.id,
            revision: row.revision,
            label: `${row.businessName}${row.status === 'archived' ? ' (archived)' : ''}`,
            record: null as PickedMaster | null,
          })),
          page: response.meta.page,
        };
      }
      if (family === 'product') {
        const response = await api.listProducts(params, signal);
        return {
          rows: response.data.map((row) => ({
            id: row.id,
            revision: row.revision,
            label: `${row.sku} — ${row.name}${row.status === 'archived' ? ' (archived)' : ''}`,
            record: row as PickedMaster | null,
          })),
          page: response.meta.page,
        };
      }
      if (family === 'warehouse') {
        const response = await api.listWarehouses(params, signal);
        return {
          rows: response.data.map((row) => ({
            id: row.id,
            revision: row.revision,
            label: `${row.code} — ${row.name}${row.status === 'archived' ? ' (archived)' : ''}`,
            record: row as PickedMaster | null,
          })),
          page: response.meta.page,
        };
      }
      const response = await api.listBins(warehouseId!, params, signal);
      return {
        rows: response.data.map((row) => ({
          id: row.id,
          revision: row.revision,
          label: `${row.code}${row.name ? ` — ${row.name}` : ''}${row.status === 'archived' ? ' (archived)' : ''}`,
          record: row as PickedMaster | null,
        })),
        page: response.meta.page,
      };
    },
    getNextPageParam: (last) => (last.page?.hasNext ? last.page.number + 1 : undefined),
  });
  const rows = query.data?.pages.flatMap((page) => page.rows) ?? [];
  async function select(id: string) {
    const row = rows.find((entry) => entry.id === id);
    if (!row || selecting || !enabled) return;
    const request = ++sequence.current;
    setSelecting(true);
    onPendingChange?.(true);
    setFailure(null);
    try {
      const record =
        family === 'supplier'
          ? (await api.getSupplier(row.id)).data
          : family === 'customer'
            ? (await api.getCustomer(row.id)).data
            : row.record;
      if (!record || request !== sequence.current || !access.current(access.epoch)) return;
      if (record.revision !== row.revision) {
        void query.refetch();
        throw new Error('This record changed. Select its current version again.');
      }
      if (state === 'active' && record.status !== 'active')
        throw new Error('Select an active record.');
      if (!blocked.current) onPick(record);
    } catch (error) {
      if (request === sequence.current && access.current(access.epoch))
        setFailure(error instanceof Error ? error.message : 'Selection could not be loaded.');
    } finally {
      if (request === sequence.current && access.current(access.epoch)) {
        setSelecting(false);
        onPendingChange?.(false);
      }
    }
  }
  return (
    <div>
      <IdentitySelect
        label={label}
        inputId={inputId}
        {...(errors.length ? { errorId: `${inputId}-error` } : {})}
        selection={selection}
        search={search}
        options={rows}
        state={
          !enabled || selecting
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
        onPick={(option) => {
          void select(option.id);
        }}
        {...(clear && !disabled ? { clear } : {})}
        {...(query.hasNextPage && !query.isFetchingNextPage
          ? {
              loadMore: () => {
                void query.fetchNextPage();
              },
            }
          : {})}
      />
      <FieldError id={`${inputId}-error`} messages={errors} />
      {(failure || query.isError) && (
        <p role="alert">
          {failure ?? 'Options could not be loaded.'}{' '}
          <button
            type="button"
            onClick={() => {
              void query.refetch();
            }}
          >
            Retry options
          </button>
        </p>
      )}
      {selecting && <p role="status">Loading selected record…</p>}
    </div>
  );
}
