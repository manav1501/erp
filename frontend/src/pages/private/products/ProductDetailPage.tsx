import { useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { StockContextSection } from '../../../features/inventory/StockContextSection';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { formatMoney } from '../../../lib/formatters';

export function ProductDetailPage() {
  const { productId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const queryClient = useQueryClient();
  const archiveButton = useRef<HTMLButtonElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const product = useQuery({
    queryKey: ['product', access.epoch, productId],
    enabled: Boolean(productId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getProduct(productId!, signal),
  });
  const preview = useQuery({
    queryKey: ['product-archive-preview', access.epoch, productId],
    enabled: archiveOpen && Boolean(productId),
    queryFn: ({ signal }) => api.productArchivePreview(productId!, signal),
  });

  const archive = useMutation({
    mutationFn: async () => {
      const token = await access.token();
      return api.archiveProduct(
        productId!,
        { expectedRevision: product.data!.data.revision },
        token,
      );
    },
    onSuccess: () => {
      setArchiveOpen(false);
      setMessage(null);
      void queryClient.invalidateQueries({ queryKey: ['product', access.epoch, productId] });
      void queryClient.invalidateQueries({ queryKey: ['products'] });
    },
    onError: (error) => {
      if (error instanceof RequestProblem) setMessage(error.problem.detail);
      else if (error instanceof DeliveryUnknown)
        setMessage('Archive could not be confirmed. Reload the product before retrying.');
      else setMessage('Archive failed.');
    },
  });

  if (product.isPending) return <p role="status">Loading product…</p>;
  if (product.isError || !product.data) return <p role="alert">Product could not be loaded.</p>;
  const row = product.data.data;
  const blocked = preview.data?.data.eligible === false;

  return (
    <section className="surface">
      <header className="page-header">
        <h1>{row.sku}</h1>
        <div className="actions">
          <Link to="/app/products">Back to products</Link>
          {row.status === 'active' && <Link to={`/app/products/${row.id}/edit`}>Edit</Link>}
          {row.status === 'active' && (
            <button ref={archiveButton} type="button" onClick={() => setArchiveOpen(true)}>
              Archive
            </button>
          )}
        </div>
      </header>
      {message && <p role="alert">{message}</p>}
      <dl>
        <dt>Name</dt>
        <dd>{row.name}</dd>
        <dt>Category</dt>
        <dd>{row.category ?? '—'}</dd>
        <dt>Unit</dt>
        <dd>
          {row.unit}
          {row.unitLocked ? ' (locked)' : ''}
        </dd>
        <dt>Low-stock threshold</dt>
        <dd>{row.lowStockThreshold}</dd>
        <dt>Default purchase cost</dt>
        <dd>{formatMoney(row.defaultPurchaseCostMinor, row.currency)}</dd>
        <dt>Default sales price</dt>
        <dd>{formatMoney(row.defaultSalesPriceMinor, row.currency)}</dd>
        <dt>Status</dt>
        <dd>{row.status}</dd>
      </dl>
      <StockContextSection
        productId={row.id}
        emptySetupHint="No active warehouses exist yet to track stock for this product."
      />
      <ReviewDialog
        open={archiveOpen}
        title={`Archive ${row.sku}?`}
        description="Archiving keeps the SKU reserved and preserves history. This cannot be undone here."
        returnFocus={() => archiveButton.current}
        onOpenChange={setArchiveOpen}
      >
        {preview.isPending && <p role="status">Checking archive eligibility…</p>}
        {preview.isError && <p role="alert">Archive preview failed.</p>}
        {preview.data && blocked && (
          <div role="alert">
            <p>This product cannot be archived yet.</p>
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
          {archive.isPending ? 'Archiving…' : 'Archive product'}
        </button>
      </ReviewDialog>
    </section>
  );
}
