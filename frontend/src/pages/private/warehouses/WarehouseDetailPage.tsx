import { BinsList } from './BinsList';
import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { ArchiveBlockers } from '../../../components/feedback/ArchiveBlockers';
import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Plus } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { StockContextSection } from '../../../features/inventory/StockContextSection';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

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

  if (warehouse.isPending) return <InlineNotice tone="info">Loading warehouse…</InlineNotice>;
  if (warehouse.isError || !warehouse.data)
    return <InlineNotice tone="danger">Warehouse could not be loaded.</InlineNotice>;
  const row = warehouse.data.data;

  return (
    <div className="grid gap-4">
      <PageHeader
        title={`${row.code} — ${row.name}`}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button
              asChild
              variant="outline"
              size="compact"
              className="no-underline hover:text-[var(--sr-color-foreground)]"
            >
              <Link to="/app/warehouses">
                <ArrowLeft className="size-4" aria-hidden />
                Back
              </Link>
            </Button>
            {row.status === 'active' && (
              <Button
                asChild
                variant="outline"
                size="compact"
                className="no-underline hover:text-[var(--sr-color-foreground)]"
              >
                <Link to={`/app/warehouses/${row.id}/edit`}>
                  <Pencil className="size-4" aria-hidden />
                  Edit
                </Link>
              </Button>
            )}
            {row.status === 'active' && (
              <Button
                asChild
                size="compact"
                className="no-underline hover:text-[var(--sr-color-on-primary)]"
              >
                <Link to={`/app/warehouses/${row.id}/bins/new`}>
                  <Plus className="size-4" aria-hidden />
                  Add bin
                </Link>
              </Button>
            )}
            {row.status === 'active' && (
              <Button
                ref={archiveButton}
                type="button"
                variant="destructive"
                size="compact"
                onClick={() => {
                  setReviewedRevision(row.revision);
                  setArchiveOpen(true);
                }}
              >
                Archive
              </Button>
            )}
          </div>
        }
      />
      {message && <InlineNotice tone="danger">{message}</InlineNotice>}
      <SectionCard title="Warehouse">
        <div className="grid gap-3">
          <StatusBadge
            label={
              row.status === 'active' ? 'Active' : row.status === 'archived' ? 'Archived' : row.status
            }
          />
          <dl className="grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                Description
              </dt>
              <dd>{row.description ?? '—'}</dd>
            </div>
          </dl>
        </div>
      </SectionCard>
      <BinsList warehouseId={row.id} />
      <div className="flex flex-wrap gap-2">
        <Button
          asChild
          variant="outline"
          size="compact"
          className="no-underline hover:text-[var(--sr-color-foreground)]"
        >
          <Link to={`/app/purchase-orders?warehouseId=${row.id}`}>Related purchase orders</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          size="compact"
          className="no-underline hover:text-[var(--sr-color-foreground)]"
        >
          <Link to={`/app/receipts?warehouseId=${row.id}`}>Receiving queue</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          size="compact"
          className="no-underline hover:text-[var(--sr-color-foreground)]"
        >
          <Link to={`/app/receipts?view=history&warehouseId=${row.id}`}>Posted receipt history</Link>
        </Button>
      </div>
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
        <div className="grid w-full gap-3 text-left">
          {preview.isPending && <InlineNotice tone="info">Checking archive eligibility…</InlineNotice>}
          {preview.isError && (
            <InlineNotice tone="danger">
              Archive preview failed.{' '}
              <Button
                type="button"
                variant="outline"
                size="compact"
                onClick={() => void preview.refetch()}
              >
                Retry preview
              </Button>
            </InlineNotice>
          )}
          {preview.data && <ArchiveBlockers preview={preview.data.data} />}
          {reviewedRevision !== row.revision && (
            <InlineNotice tone="warning">
              This record changed during review. Close and reopen to review its current version.
            </InlineNotice>
          )}
          {archive.blocked && (
            <InlineNotice tone="warning">
              The earlier archive is unconfirmed.{' '}
              <Button
                type="button"
                variant="outline"
                size="compact"
                onClick={() => void archive.inspect(() => warehouse.refetch({ throwOnError: true }))}
              >
                Inspect current record
              </Button>
            </InlineNotice>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setArchiveOpen(false)}>
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              busy={archive.isPending}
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
            </Button>
          </div>
        </div>
      </ReviewDialog>
    </div>
  );
}
