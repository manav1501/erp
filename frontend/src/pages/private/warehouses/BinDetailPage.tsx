import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { ArchiveBlockers } from '../../../components/feedback/ArchiveBlockers';
import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ClipboardList, Pencil } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { StockContextSection } from '../../../features/inventory/StockContextSection';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { DetailPageShell } from '../../../components/layout/DetailPageShell';
import { DefinitionList } from '../../../components/ui/definition-list';
import { KpiCard } from '../../../components/ui/kpi-card';
import { SimpleDataTable } from '../../../components/tables/SimpleDataTable';

export function BinDetailPage() {
  const { warehouseId, binId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const archiveButton = useRef<HTMLButtonElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [reviewedRevision, setReviewedRevision] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [countPage, setCountPage] = useState(1);

  const bin = useQuery({
    queryKey: ['bin', access.epoch, warehouseId, binId],
    enabled: Boolean(warehouseId && binId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getBin(warehouseId!, binId!, signal),
  });
  const warehouse = useQuery({
    queryKey: ['warehouse', access.epoch, warehouseId],
    enabled: Boolean(warehouseId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getWarehouse(warehouseId!, signal),
  });
  const preview = useQuery({
    queryKey: ['bin-archive-preview', access.epoch, warehouseId, binId, reviewedRevision],
    enabled: access.phase === 'private' && archiveOpen && Boolean(warehouseId && binId),
    queryFn: ({ signal }) => api.binArchivePreview(warehouseId!, binId!, signal),
  });

  const counts = useQuery({
    queryKey: ['bin-counts', access.epoch, warehouseId, binId, countPage],
    enabled: Boolean(warehouseId && binId) && access.phase === 'private' && bin.isSuccess,
    queryFn: ({ signal }) => {
      const p = new URLSearchParams({
        warehouseId: warehouseId!,
        binId: binId!,
        page: String(countPage),
      });
      return api.listCounts(p, signal);
    },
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

  if (bin.isPending) return <InlineNotice tone="info">Loading bin…</InlineNotice>;
  if (bin.isError || !bin.data)
    return <InlineNotice tone="danger">Bin could not be loaded.</InlineNotice>;
  const row = bin.data.data;
  const wh = warehouse.data?.data;

  return (
    <DetailPageShell
      title={row.code}
      description={row.name ?? undefined}
      status={
        <StatusBadge
          label={
            row.status === 'active' ? 'Active' : row.status === 'archived' ? 'Archived' : row.status
          }
        />
      }
      kpis={
        <KpiCard
          label="Stock counts"
          value={
            counts.data?.meta.page?.totalRows != null
              ? String(counts.data.meta.page.totalRows)
              : counts.isPending
                ? '…'
                : '—'
          }
          icon={ClipboardList}
          href={`/app/counts?warehouseId=${warehouseId}&binId=${row.id}`}
        />
      }
      actions={
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="compact">
            <Link to={`/app/warehouses/${warehouseId}`}>
              <ArrowLeft className="size-4" aria-hidden />
              Back to warehouse
            </Link>
          </Button>
          {wh && (
            <Button asChild variant="link" size="compact">
              <Link to={`/app/warehouses/${warehouseId}`}>
                {wh.code} — {wh.name}
              </Link>
            </Button>
          )}
          {row.status === 'active' && (
            <Button asChild size="compact">
              <Link to={`/app/warehouses/${warehouseId}/bins/${row.id}/edit`}>
                <Pencil className="size-4" aria-hidden />
                Edit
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
    >
      {message && <InlineNotice tone="danger">{message}</InlineNotice>}

      <SectionCard title="Bin details">
        <DefinitionList
          items={[
            { label: 'Name', value: row.name ?? '—' },
            { label: 'Description', value: row.description ?? '—' },
          ]}
        />
      </SectionCard>

      <SectionCard title="Stock context">
        <StockContextSection
          warehouseId={warehouseId!}
          binId={row.id}
          emptySetupHint="No active products or stock balances in this bin yet."
        />
      </SectionCard>

      <SectionCard title="Related stock counts">
        {counts.isPending && <InlineNotice tone="info">Loading stock counts…</InlineNotice>}
        {counts.isError && <InlineNotice tone="danger">Stock counts could not be loaded.</InlineNotice>}
        {counts.data && (
          <SimpleDataTable
            caption="Bin stock counts"
            rows={counts.data.data}
            rowId={(c) => c.id}
            empty="No stock counts recorded for this bin."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (c) => (
                  <Link className="font-medium no-underline hover:underline" to={`/app/counts/${c.id}`}>
                    {c.reference}
                  </Link>
                ),
              },
              {
                id: 'status',
                header: 'Status',
                cell: (c) => <StatusBadge label={c.status} />,
              },
              {
                id: 'lines',
                header: 'Products',
                align: 'right',
                variant: 'numeric',
                cell: (c) => c.lineCount,
              },
            ]}
            footer={
              (counts.data.meta.page?.totalPages ?? 0) > 1 ? (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={countPage <= 1}
                    onClick={() => setCountPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={!counts.data.meta.page?.hasNext}
                    onClick={() => setCountPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              ) : null
            }
          />
        )}
      </SectionCard>

      <ReviewDialog
        open={archiveOpen}
        title={`Archive ${row.code}?`}
        description="Bin code remains reserved under this warehouse. History is retained."
        returnFocus={() => archiveButton.current}
        onOpenChange={setArchiveOpen}
      >
        <div className="grid w-full gap-3 text-left">
          {preview.isPending && <InlineNotice tone="info">Checking archive eligibility…</InlineNotice>}
          {preview.isError && (
            <InlineNotice tone="danger">
              Archive preview failed.{' '}
              <Button type="button" variant="outline" size="compact" onClick={() => void preview.refetch()}>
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
                onClick={() => void archive.inspect(() => bin.refetch({ throwOnError: true }))}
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
              {archive.isPending ? 'Archiving…' : 'Archive bin'}
            </Button>
          </div>
        </div>
      </ReviewDialog>
    </DetailPageShell>
  );
}