import { useQuery } from '@tanstack/react-query';
import type { StockCount } from '@stockroom/contracts';
import { useAccess } from '../../app/providers/AccessContext';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
export function CountCurrentLocation({ record: r }: { record: StockCount }) {
  const access = useAccess(),
    api = useCatalogApi();
  const warehouse = useQuery({
    queryKey: ['warehouse', access.epoch, r.warehouse.warehouseId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getWarehouse(r.warehouse.warehouseId, signal),
  });
  const bin = useQuery({
    queryKey: ['bin', access.epoch, r.warehouse.warehouseId, r.bin.binId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getBin(r.warehouse.warehouseId, r.bin.binId, signal),
  });
  return (
    <section className="stack">
      <h2>Current location metadata</h2>
      <p>These current labels and archive states supplement the recorded count facts above.</p>
      {(warehouse.isPending || bin.isPending) && <p role="status">Loading current location…</p>}
      {(warehouse.isError || bin.isError) && (
        <p role="alert">
          Current location refresh failed. Recorded count history remains separate.{' '}
          <button
            onClick={() => {
              void warehouse.refetch();
              void bin.refetch();
            }}
          >
            Retry current metadata
          </button>
        </p>
      )}
      {warehouse.data && (
        <p>
          Warehouse now: {warehouse.data.data.code} — {warehouse.data.data.name} (
          {warehouse.data.data.status}).
        </p>
      )}
      {bin.data && (
        <p>
          Bin now: {bin.data.data.code} {bin.data.data.name} ({bin.data.data.status}).
        </p>
      )}
      {(warehouse.data?.data.status === 'archived' || bin.data?.data.status === 'archived') && (
        <p>
          Archived location history remains readable. New count admission requires active parents;
          an unposted inconsistent legacy count may only use its authorized cleanup path.
        </p>
      )}
    </section>
  );
}
