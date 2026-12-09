import { useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { StockContextSection } from '../../../features/inventory/StockContextSection';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';

export function WarehouseDetailPage() {
  const { warehouseId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const queryClient = useQueryClient();
  const archiveButton = useRef<HTMLButtonElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const warehouse = useQuery({
    queryKey: ['warehouse', access.epoch, warehouseId],
    enabled: Boolean(warehouseId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getWarehouse(warehouseId!, signal),
  });
  const bins = useQuery({
    queryKey: ['bins', access.epoch, warehouseId],
    enabled: Boolean(warehouseId) && access.phase === 'private',
    queryFn: ({ signal }) => api.listBins(warehouseId!, new URLSearchParams(), signal),
  });
  const preview = useQuery({
    queryKey: ['warehouse-archive-preview', access.epoch, warehouseId],
    enabled: archiveOpen && Boolean(warehouseId),
    queryFn: ({ signal }) => api.warehouseArchivePreview(warehouseId!, signal),
  });

  const archive = useMutation({
    mutationFn: async () => {
      const token = await access.token();
      return api.archiveWarehouse(
        warehouseId!,
        { expectedRevision: warehouse.data!.data.revision },
        token,
      );
    },
    onSuccess: () => {
      setArchiveOpen(false);
      void queryClient.invalidateQueries({ queryKey: ['warehouse', access.epoch, warehouseId] });
      void queryClient.invalidateQueries({ queryKey: ['warehouses'] });
    },
    onError: (error) => {
      if (error instanceof RequestProblem) setMessage(error.problem.detail);
      else if (error instanceof DeliveryUnknown)
        setMessage('Archive could not be confirmed. Reload before retrying.');
      else setMessage('Archive failed.');
    },
  });

  if (warehouse.isPending) return <p role="status">Loading warehouse…</p>;
  if (warehouse.isError || !warehouse.data)
    return <p role="alert">Warehouse could not be loaded.</p>;
  const row = warehouse.data.data;
  const blocked = preview.data?.data.eligible === false;

  return (
    <section className="surface">
      <header className="page-header">
        <h1>
          {row.code} — {row.name}
        </h1>
        <div className="actions">
          <Link to="/app/warehouses">Back</Link>
          {row.status === 'active' && (
            <Link to={`/app/warehouses/${row.id}/edit`}>Edit</Link>
          )}
          {row.status === 'active' && (
            <Link to={`/app/warehouses/${row.id}/bins/new`}>Add bin</Link>
          )}
          {row.status === 'active' && (
            <button ref={archiveButton} type="button" onClick={() => setArchiveOpen(true)}>
              Archive
            </button>
          )}
        </div>
      </header>
      {message && <p role="alert">{message}</p>}
      <dl>
        <dt>Description</dt>
        <dd>{row.description ?? '—'}</dd>
        <dt>Status</dt>
        <dd>{row.status}</dd>
      </dl>
      <h2>Bins</h2>
      {bins.isPending && <p role="status">Loading bins…</p>}
      {bins.isError && <p role="alert">Bins could not be loaded.</p>}
      {bins.data && bins.data.data.length === 0 && <p>No bins yet.</p>}
      {bins.data && bins.data.data.length > 0 && (
        <ul>
          {bins.data.data.map((bin) => (
            <li key={bin.id}>
              <Link to={`/app/warehouses/${row.id}/bins/${bin.id}`}>
                {bin.code}
                {bin.name ? ` — ${bin.name}` : ''} ({bin.status})
              </Link>
            </li>
          ))}
        </ul>
      )}
      <StockContextSection
        warehouseId={row.id}
        emptySetupHint="No active products or stock balances in this warehouse yet."
      />
      <ReviewDialog
        open={archiveOpen}
        title={`Archive ${row.code}?`}
        description="All child bins must already be archived. History and codes are retained."
        returnFocus={() => archiveButton.current}
        onOpenChange={setArchiveOpen}
      >
        {preview.isPending && <p role="status">Checking archive eligibility…</p>}
        {preview.data && blocked && (
          <div role="alert">
            <p>This warehouse cannot be archived yet.</p>
            <ul>
              {preview.data.data.blockers.map((group) => (
                <li key={group.category}>
                  {group.category}: {group.count}
                </li>
              ))}
            </ul>
          </div>
        )}
        <button type="button" onClick={() => setArchiveOpen(false)}>
          Cancel
        </button>
        <button
          type="button"
          disabled={archive.isPending || blocked || preview.isPending}
          onClick={() => archive.mutate()}
        >
          {archive.isPending ? 'Archiving…' : 'Archive warehouse'}
        </button>
      </ReviewDialog>
    </section>
  );
}
