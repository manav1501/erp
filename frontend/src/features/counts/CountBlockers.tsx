import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { StockCount, FloorBlocker } from '@stockroom/contracts';
import type { ColumnDef } from '@tanstack/react-table';
import { useAccess } from '../../app/providers/AccessContext';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
import { ServerTable } from '../../components/tables/ServerTable';
import { SectionCard } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { Select } from '../../components/ui/select';
const columns: ColumnDef<FloorBlocker>[] = [
  {
    id: 'product',
    header: 'Count product',
    enableSorting: false,
    cell: ({ row }) => `${row.original.product.sku} (${row.original.product.unit})`,
  },
  {
    id: 'order',
    header: 'Blocking order',
    enableSorting: false,
    cell: ({ row }) => (
      <Link
        className="font-medium no-underline hover:underline"
        to={`/app/sales-orders/${row.original.salesOrderId}`}
      >
        {row.original.reference}
      </Link>
    ),
  },
  { accessorKey: 'allocationId', header: 'Allocation', enableSorting: false },
  { accessorKey: 'reservationId', header: 'Reservation', enableSorting: false },
  { accessorKey: 'quantity', header: 'Reserved units', enableSorting: false },
];
export function CountBlockers({ record: r }: { record: StockCount }) {
  const access = useAccess(),
    api = useCatalogApi(),
    [page, setPage] = useState(1),
    [pageSize, setSize] = useState<25 | 50 | 100>(25),
    [line, setLine] = useState(''),
    [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
    sort: 'reference',
    order,
    ...(line ? { lineId: line } : {}),
  });
  const query = useQuery({
    queryKey: ['count-blockers', access.epoch, r.id, r.revision, params.toString()],
    enabled: access.phase === 'private' && ['draft', 'reviewed'].includes(r.status),
    queryFn: ({ signal }) => api.listCountBlockers(r.id, params, signal),
  });
  return (
    <SectionCard
      title="Current reservation-floor blockers"
      description="The total counts allocation rows across all matching active commitments, rather than distinct orders. Stock may change after this observation. Resolve reservations through the owning orders; this screen cannot force or clamp a count."
    >
      <div className="stack">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="count-blocker-line">Count line</Label>
          <Select
            id="count-blocker-line"
            value={line}
            onChange={(e) => {
              setLine(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All fixed lines</option>
            {r.lines.map((l) => (
              <option key={l.lineId} value={l.lineId}>
                {l.product.sku}
              </option>
            ))}
          </Select>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="count-blocker-order">Order reference sort</Label>
          <Select
            id="count-blocker-order"
            value={order}
            onChange={(e) => {
              setOrder(e.target.value as 'asc' | 'desc');
              setPage(1);
            }}
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </Select>
        </div>
      </div>
      <ServerTable
        caption="Reservation floor allocation rows"
        columns={columns}
        rows={query.data?.data ?? []}
        rowId={(r) => r.reservationId}
        state={
          query.isPaused
            ? 'paused'
            : query.isPending
              ? 'loading'
              : query.isError
                ? query.data
                  ? 'stale'
                  : 'failed'
                : query.isFetching
                  ? 'refreshing'
                  : 'ready'
        }
        page={page}
        pageSize={pageSize}
        totalRows={query.data?.meta.page?.totalRows ?? 0}
        sorting={[]}
        onPage={(p, s) => {
          setPage(p);
          setSize(s as 25 | 50 | 100);
        }}
        onSort={() => {}}
        retry={() => {
          void query.refetch();
        }}
      />
      </div>
    </SectionCard>
  );
}
