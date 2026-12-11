import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
import { type Movement } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { ServerTable } from '../../../components/tables/ServerTable';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import {
  movementPolicy,
  stockApiParams,
  MOVEMENT_SLUGS,
} from '../../../features/inventory/readPolicy';
import { ReportHeader } from '../../../features/reports/ReportHeader';
import { StockFilters } from '../../../features/inventory/StockFilters';
import { formatQuantity } from '../../../lib/formatters';

const columns: ColumnDef<Movement>[] = [
  {
    id: 'posted-at',
    header: 'Posted',
    cell: ({ row }) => (
      <Link to={`/app/movements/${row.original.id}`}>{row.original.postedAt}</Link>
    ),
  },
  { id: 'type', header: 'Type', enableSorting: false, accessorKey: 'type' },
  {
    id: 'product',
    header: 'Recorded product',
    enableSorting: false,
    cell: ({ row }) => (
      <>
        {row.original.product.sku} — {row.original.product.name}
      </>
    ),
  },
  {
    id: 'location',
    header: 'Recorded location',
    enableSorting: false,
    cell: ({ row }) => `${row.original.warehouse.code} / ${row.original.bin.code}`,
  },
  {
    id: 'source',
    header: 'Reference',
    enableSorting: false,
    cell: ({ row }) => row.original.source.reference,
  },
  {
    id: 'delta',
    header: 'Change',
    enableSorting: false,
    cell: ({ row }) =>
      `${formatQuantity(row.original.quantityDelta, true)} ${row.original.product.unit}`,
  },
];
export function MovementsPage({ report = false }: { report?: boolean }) {
  const access = useAccess();
  const api = useCatalogApi();
  const list = useReadList(movementPolicy);
  const params = list.applied ? stockApiParams(list.applied, true) : null;
  const query = useQuery({
    queryKey: [
      report ? 'reports' : 'movements',
      access.epoch,
      report ? 'movements' : 'stock',
      params?.toString(),
    ],
    enabled: access.phase === 'private' && params !== null,
    queryFn: ({ signal }) =>
      report ? api.listMovementReport(params!, signal) : api.listMovements(params!, signal),
  });
  const setFilter = (key: string, value: string) => {
    const filters = { ...list.applied!.filters };
    if (value) filters[key] = value;
    else delete filters[key];
    list.apply({ filters });
  };
  const state = !params
    ? 'gated'
    : query.isPaused
      ? 'paused'
      : query.isPending
        ? 'loading'
        : query.isError
          ? query.data
            ? 'stale'
            : 'failed'
          : query.isFetching
            ? 'refreshing'
            : 'ready';
  return (
    <section className="surface stack">
      <h1>{report ? 'Movement report' : 'Stock movements'}</h1>
      {report && <ReportHeader kind="movements" params={params} />}
      {query.data?.meta.observation && (
        <p>
          Observed {query.data.meta.observation.observedAt} ({query.data.meta.observation.timezone}
          ); one response snapshot.
        </p>
      )}
      <p>
        Immutable physical stock changes. Dates use {access.me?.workspace.timezone}; the end date
        includes the complete local day.
      </p>
      <label>
        Search movement history
        <input {...list.searchInput} disabled={!list.applied} />
      </label>
      {list.applied && (
        <>
          <StockFilters applied={list.applied} change={(filters) => list.apply({ filters })} />
          <div className="list-toolbar">
            <label>
              Movement type
              <select
                multiple
                value={list.applied.filters.movementType?.split(',') ?? []}
                onChange={(event) =>
                  setFilter(
                    'movementType',
                    Array.from(event.target.selectedOptions, (o) => o.value).join(','),
                  )
                }
              >
                {MOVEMENT_SLUGS.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label>
              From
              <input
                type="date"
                value={list.applied.filters.from ?? ''}
                onChange={(event) => setFilter('from', event.target.value)}
              />
            </label>
            <label>
              Through
              <input
                type="date"
                value={list.applied.filters.to ?? ''}
                onChange={(event) => setFilter('to', event.target.value)}
              />
            </label>
          </div>
        </>
      )}
      {!params && (
        <p role="alert">
          This history URL contains invalid or incompatible filters.{' '}
          <button type="button" onClick={list.clear}>
            Clear filters
          </button>
        </p>
      )}
      <ServerTable
        caption="Movement history"
        rows={query.data?.data ?? []}
        columns={columns}
        rowId={(row) => row.id}
        state={state}
        page={list.applied?.page ?? 1}
        pageSize={list.applied?.pageSize ?? 25}
        totalRows={query.data?.meta.page?.totalRows ?? 0}
        sorting={list.applied ? [{ id: 'posted-at', desc: list.applied.sort.startsWith('-') }] : []}
        onPage={(page, size) => list.apply({ page, pageSize: size as 25 | 50 | 100 })}
        onSort={(next) => {
          if (next[0]) list.apply({ sort: next[0].desc ? '-posted-at' : 'posted-at' });
        }}
        retry={() => {
          void query.refetch();
        }}
      />
      {query.data?.meta.summary && (
        <section>
          <h2>Net changes for groups on this page</h2>
          <p>
            Totals include all matching pages, grouped by recorded product, unit and affected
            warehouse.
          </p>
          <ul>
            {query.data.meta.summary.groups.map((group) => {
              const row = query.data!.data.find(
                (movement) =>
                  movement.product.productId === group.key.productId &&
                  movement.product.unit === group.key.unit &&
                  movement.warehouse.warehouseId === group.key.warehouseId,
              );
              return (
                <li key={`${group.key.productId}:${group.key.unit}:${group.key.warehouseId}`}>
                  {row?.product.sku} / {row?.warehouse.code}: {group.netChange > 0 ? '+' : ''}
                  {group.netChange} {group.key.unit}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </section>
  );
}
