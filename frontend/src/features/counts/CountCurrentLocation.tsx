import { useQuery } from '@tanstack/react-query';
import type { StockCount } from '@stockroom/contracts';
import { RefreshCw } from 'lucide-react';
import { useAccess } from '../../app/providers/AccessContext';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
import { Button } from '../../components/ui/button';
import { SectionCard } from '../../components/ui/card';
import { StatusBadge } from '../../components/ui/badge';
import { InlineNotice } from '../../components/feedback/InlineNotice';

function placeStatus(status: string) {
  if (status === 'active') return 'Active';
  if (status === 'archived') return 'Archived';
  return status;
}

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
    <SectionCard
      title="Current location metadata"
      description="These current labels and archive states supplement the recorded count facts above."
    >
      <div className="stack">
        {(warehouse.isPending || bin.isPending) && (
          <InlineNotice role="status">Loading current location…</InlineNotice>
        )}
        {(warehouse.isError || bin.isError) && (
          <InlineNotice tone="danger">
            Current location refresh failed. Recorded count history remains separate.{' '}
            <Button
              type="button"
              variant="outline"
              size="compact"
              onClick={() => {
                void warehouse.refetch();
                void bin.refetch();
              }}
            >
              <RefreshCw className="size-4" aria-hidden />
              Retry current metadata
            </Button>
          </InlineNotice>
        )}
        {warehouse.data && (
          <p className="flex flex-wrap items-center gap-2">
            Warehouse now: {warehouse.data.data.code} — {warehouse.data.data.name}
            <StatusBadge label={placeStatus(warehouse.data.data.status)} />
          </p>
        )}
        {bin.data && (
          <p className="flex flex-wrap items-center gap-2">
            Bin now: {bin.data.data.code} {bin.data.data.name}
            <StatusBadge label={placeStatus(bin.data.data.status)} />
          </p>
        )}
        {(warehouse.data?.data.status === 'archived' || bin.data?.data.status === 'archived') && (
          <InlineNotice tone="warning" role="status">
            Archived location history remains readable. New count admission requires active parents;
            an unposted inconsistent legacy count may only use its authorized cleanup path.
          </InlineNotice>
        )}
      </div>
    </SectionCard>
  );
}
