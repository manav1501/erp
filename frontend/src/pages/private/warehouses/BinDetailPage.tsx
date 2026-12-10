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

export function BinDetailPage() {
  const { warehouseId, binId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const archiveButton = useRef<HTMLButtonElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [reviewedRevision, setReviewedRevision] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const bin = useQuery({
    queryKey: ['bin', access.epoch, warehouseId, binId],
    enabled: Boolean(warehouseId && binId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getBin(warehouseId!, binId!, signal),
  });
  const preview = useQuery({
    queryKey: ['bin-archive-preview', access.epoch, warehouseId, binId, reviewedRevision],
    enabled: access.phase === 'private' && archiveOpen && Boolean(warehouseId && binId),
    queryFn: ({ signal }) => api.binArchivePreview(warehouseId!, binId!, signal),
  });

  const archive = useMasterMutation({
    key: `bin:archive:${binId}`,
    label: 'Archive',
    path: `/app/warehouses/${warehouseId}/bins/${binId}`,
    mutationFn: async (token) => {
      return api.archiveBin(warehouseId!, binId!, { expectedRevision: reviewedRevision! }, token);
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

  if (bin.isPending) return <p role="status">Loading bin…</p>;
  if (bin.isError || !bin.data) return <p role="alert">Bin could not be loaded.</p>;
  const row = bin.data.data;

  return (
    <section className="surface">
      <header className="page-header">
        <h1>{row.code}</h1>
        <div className="actions">
          <Link to={`/app/warehouses/${warehouseId}`}>Back to warehouse</Link>
          {row.status === 'active' && (
            <Link to={`/app/warehouses/${warehouseId}/bins/${row.id}/edit`}>Edit</Link>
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
        <dt>Name</dt>
        <dd>{row.name ?? '—'}</dd>
        <dt>Description</dt>
        <dd>{row.description ?? '—'}</dd>
        <dt>Status</dt>
        <dd>{row.status}</dd>
      </dl>
      <StockContextSection
        warehouseId={warehouseId!}
        binId={row.id}
        emptySetupHint="No active products or stock balances in this bin yet."
      />
      <ReviewDialog
        open={archiveOpen}
        title={`Archive ${row.code}?`}
        description="Bin code remains reserved under this warehouse. History is retained."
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
              onClick={() => void archive.inspect(() => bin.refetch({ throwOnError: true }))}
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
          {archive.isPending ? 'Archiving…' : 'Archive bin'}
        </button>
      </ReviewDialog>
    </section>
  );
}
