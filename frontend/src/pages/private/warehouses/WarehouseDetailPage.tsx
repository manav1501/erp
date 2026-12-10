import { BinsList } from './BinsList';
import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { ArchiveBlockers } from '../../../components/feedback/ArchiveBlockers';
import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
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
  const archiveButton = useRef<HTMLButtonElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [reviewedRevision, setReviewedRevision] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const warehouse = useQuery({
    queryKey: ['warehouse', access.epoch, warehouseId],
    enabled: Boolean(warehouseId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getWarehouse(warehouseId!, signal),
  });
  const preview = useQuery({
    queryKey: ['warehouse-archive-preview', access.epoch, warehouseId, reviewedRevision],
    enabled: access.phase === 'private' && archiveOpen && Boolean(warehouseId),
    queryFn: ({ signal }) => api.warehouseArchivePreview(warehouseId!, signal),
  });

  const archive = useMasterMutation({
    key: `warehouse:archive:${warehouseId}`,
    label: 'Archive',
    path: `/app/warehouses/${warehouseId}`,
    mutationFn: async (token) => {
      return api.archiveWarehouse(warehouseId!, { expectedRevision: reviewedRevision! }, token);
    },
    onSuccess: () => {
      setArchiveOpen(false);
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

  return (
    <section className="surface">
      <header className="page-header">
        <h1>
          {row.code} — {row.name}
        </h1>
        <div className="actions">
          <Link to="/app/warehouses">Back</Link>
          {row.status === 'active' && <Link to={`/app/warehouses/${row.id}/edit`}>Edit</Link>}
          {row.status === 'active' && (
            <Link to={`/app/warehouses/${row.id}/bins/new`}>Add bin</Link>
          )}
          {row.status === 'active' && (
            <button
              ref={archiveButton}
              type="button"
              onClick={() => {
                setReviewedRevision(row.revision);
                setArchiveOpen(true);
              }}
            >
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
      <BinsList warehouseId={row.id} />
      <p>
        <Link to={`/app/purchase-orders?warehouseId=${row.id}`}>Related purchase orders</Link> ·{' '}
        <Link to={`/app/receipts?warehouseId=${row.id}`}>Receiving queue</Link> ·{' '}
        <Link to={`/app/receipts?view=history&warehouseId=${row.id}`}>Posted receipt history</Link>
      </p>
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
        {preview.isPending && <p role="status">Checking archive eligibility�</p>}
        {preview.isError && (
          <p role="alert">
            Archive preview failed.{' '}
            <button type="button" onClick={() => void preview.refetch()}>
              Retry preview
            </button>
          </p>
        )}
        {preview.data && <ArchiveBlockers preview={preview.data.data} />}
        {reviewedRevision !== row.revision && (
          <p role="alert">
            This record changed during review. Close and reopen to review its current version.
          </p>
        )}
        {archive.blocked && (
          <p role="alert">
            The earlier archive is unconfirmed.{' '}
            <button
              type="button"
              onClick={() => void archive.inspect(() => warehouse.refetch({ throwOnError: true }))}
            >
              Inspect current record
            </button>
          </p>
        )}
        <button type="button" onClick={() => setArchiveOpen(false)}>
          Cancel
        </button>
        <button
          type="button"
          disabled={
            archive.isPending ||
            archive.blocked ||
            !preview.isSuccess ||
            preview.isFetching ||
            !preview.data.data.eligible ||
            preview.data.data.alreadyArchived ||
            reviewedRevision !== row.revision
          }
          onClick={() => archive.mutate()}
        >
          {archive.isPending ? 'Archiving…' : 'Archive warehouse'}
        </button>
      </ReviewDialog>
    </section>
  );
}
