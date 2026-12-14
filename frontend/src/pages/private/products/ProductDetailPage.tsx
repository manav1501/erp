import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { ArchiveBlockers } from '../../../components/feedback/ArchiveBlockers';
import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { StockContextSection } from '../../../features/inventory/StockContextSection';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { formatMoney } from '../../../lib/formatters';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

export function ProductDetailPage() {
  const { productId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const archiveButton = useRef<HTMLButtonElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [reviewedRevision, setReviewedRevision] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const product = useQuery({
    queryKey: ['product', access.epoch, productId],
    enabled: Boolean(productId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getProduct(productId!, signal),
  });
  const preview = useQuery({
    queryKey: ['product-archive-preview', access.epoch, productId, reviewedRevision],
    enabled: access.phase === 'private' && archiveOpen && Boolean(productId),
    queryFn: ({ signal }) => api.productArchivePreview(productId!, signal),
  });

  const archive = useMasterMutation({
    key: `product:archive:${productId}`,
    label: 'Archive',
    path: `/app/products/${productId}`,
    mutationFn: async (token) => {
      return api.archiveProduct(productId!, { expectedRevision: reviewedRevision! }, token);
    },
    onSuccess: () => {
      setArchiveOpen(false);
      setMessage(null);
    },
    onError: (error) => {
      if (error instanceof RequestProblem) setMessage(error.problem.detail);
      else if (error instanceof DeliveryUnknown)
        setMessage('Archive could not be confirmed. Reload the product before retrying.');
      else setMessage('Archive failed.');
    },
  });

  if (product.isPending) return <InlineNotice tone="info">Loading product…</InlineNotice>;
  if (product.isError || !product.data)
    return <InlineNotice tone="danger">Product could not be loaded.</InlineNotice>;
  const row = product.data.data;

  return (
    <SectionCard className="sr-enter">
      <PageHeader
        title={row.sku}
        description={row.name}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="compact">
              <Link to="/app/products">
                <ArrowLeft className="size-4" aria-hidden />
                Back to products
              </Link>
            </Button>
            {row.status === 'active' && (
              <Button asChild size="compact">
                <Link to={`/app/products/${row.id}/edit`}>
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
      />
      {message && <InlineNotice tone="danger">{message}</InlineNotice>}
      <div className="mb-4">
        <StatusBadge label={row.status} />
      </div>
      <dl className="grid gap-3 sm:grid-cols-2">
        <div>
          <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">Name</dt>
          <dd>{row.name}</dd>
        </div>
        <div>
          <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">Category</dt>
          <dd>{row.category ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">Unit</dt>
          <dd>
            {row.unit}
            {row.unitLocked ? ' (locked)' : ''}
          </dd>
        </div>
        <div>
          <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            Low-stock threshold
          </dt>
          <dd className="tabular-nums">{row.lowStockThreshold}</dd>
        </div>
        <div>
          <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            Default purchase cost
          </dt>
          <dd>{formatMoney(row.defaultPurchaseCostMinor, row.currency)}</dd>
        </div>
        <div>
          <dt className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            Default sales price
          </dt>
          <dd>{formatMoney(row.defaultSalesPriceMinor, row.currency)}</dd>
        </div>
      </dl>
      <div className="mt-6">
        <StockContextSection
          productId={row.id}
          emptySetupHint="No active warehouses exist yet to track stock for this product."
        />
      </div>
      <ReviewDialog
        open={archiveOpen}
        title={`Archive ${row.sku}?`}
        description="Archiving keeps the SKU reserved and preserves history. This cannot be undone here."
        returnFocus={() => archiveButton.current}
        onOpenChange={setArchiveOpen}
      >
        <div className="grid w-full basis-full gap-3 text-left">
          {preview.isPending && <p role="status">Checking archive eligibility…</p>}
          {preview.isError && (
            <p role="alert">
              Archive preview failed.{' '}
              <Button
                type="button"
                variant="outline"
                size="compact"
                onClick={() => void preview.refetch()}
              >
                Retry preview
              </Button>
            </p>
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
                onClick={() => void archive.inspect(() => product.refetch({ throwOnError: true }))}
              >
                Inspect current record
              </Button>
            </InlineNotice>
          )}
        </div>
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
          {archive.isPending ? 'Archiving…' : 'Archive product'}
        </Button>
      </ReviewDialog>
    </SectionCard>
  );
}
