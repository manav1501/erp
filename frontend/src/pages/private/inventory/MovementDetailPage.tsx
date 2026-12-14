import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { IdSchema } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { RequestProblem } from '../../../lib/api/transport';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { formatQuantity } from '../../../lib/formatters';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge, type BadgeTone } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';

const outlineLink = 'no-underline hover:text-[var(--sr-color-foreground)]';
const recordLink = 'font-medium no-underline hover:underline';

const movementPresentation: Record<string, { label: string; tone: BadgeTone }> = {
  opening: { label: 'Opening', tone: 'neutral' },
  purchaseReceipt: { label: 'Purchase receipt', tone: 'success' },
  salesShipment: { label: 'Sales shipment', tone: 'info' },
  transferDispatch: { label: 'Transfer dispatch', tone: 'info' },
  transferReceipt: { label: 'Transfer receipt', tone: 'success' },
  countAdjustment: { label: 'Count adjustment', tone: 'warning' },
};

function presentStatus(status: string) {
  if (status === 'active') return 'Active';
  if (status === 'archived') return 'Archived';
  return status;
}

function presentWords(value: string) {
  const spaced = value.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[-_]/g, ' ');
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function Fact({ term, children, wide = false }: { term: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? 'grid gap-1 sm:col-span-2' : 'grid gap-1'}>
      <dt className="text-[length:var(--sr-type-label-size)] font-medium text-[var(--sr-color-foreground-muted)]">
        {term}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

function CurrentMetadata({
  productId,
  warehouseId,
  binId,
}: {
  productId: string;
  warehouseId: string;
  binId: string;
}) {
  const access = useAccess();
  const api = useCatalogApi();
  const product = useQuery({
    queryKey: ['product', access.epoch, productId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getProduct(productId, signal),
  });
  const warehouse = useQuery({
    queryKey: ['warehouse', access.epoch, warehouseId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getWarehouse(warehouseId, signal),
  });
  const bin = useQuery({
    queryKey: ['bin', access.epoch, warehouseId, binId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getBin(warehouseId, binId, signal),
  });
  return (
    <SectionCard
      title="Current master records"
      description="Current names and archive state are separate from the recorded movement above."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            label: 'Product',
            query: product,
            text: product.data ? `${product.data.data.sku} — ${product.data.data.name}` : null,
            status: product.data?.data.status ?? null,
            to: `/app/products/${productId}`,
          },
          {
            label: 'Warehouse',
            query: warehouse,
            text: warehouse.data
              ? `${warehouse.data.data.code} — ${warehouse.data.data.name}`
              : null,
            status: warehouse.data?.data.status ?? null,
            to: `/app/warehouses/${warehouseId}`,
          },
          {
            label: 'Bin',
            query: bin,
            text: bin.data ? bin.data.data.code : null,
            status: bin.data?.data.status ?? null,
            to: `/app/warehouses/${warehouseId}/bins/${binId}`,
          },
        ].map((item) => (
          <div key={item.label} className="grid content-start gap-2">
            <h3 className="text-[length:var(--sr-type-label-size)] font-medium text-[var(--sr-color-foreground-muted)]">
              {item.label}
            </h3>
            {item.query.isPending ? (
              <p role="status">Loading current record…</p>
            ) : item.text ? (
              <p className="flex flex-wrap items-center gap-2">
                <Link className={recordLink} to={item.to}>
                  {item.text}
                </Link>
                {item.status && <StatusBadge label={presentStatus(item.status)} />}
              </p>
            ) : (
              <p>Current record unavailable.</p>
            )}
            {item.query.isError && (
              <InlineNotice tone="warning" role="status">
                {item.text
                  ? 'Refresh failed; showing the last read record.'
                  : 'The current record could not be read.'}{' '}
                <Button
                  type="button"
                  variant="outline"
                  size="compact"
                  onClick={() => {
                    void item.query.refetch();
                  }}
                >
                  Retry {item.label.toLowerCase()}
                </Button>
              </InlineNotice>
            )}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
export function MovementDetailPage() {
  const { movementId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const valid = IdSchema.safeParse(movementId).success;
  const query = useQuery({
    queryKey: ['movement', access.epoch, movementId],
    enabled: access.phase === 'private' && valid,
    queryFn: ({ signal }) => api.getMovement(movementId!, signal),
    retry: (attempt, error) =>
      attempt < 2 && !(error instanceof RequestProblem && error.problem.status === 404),
  });
  if (!valid || (query.error instanceof RequestProblem && query.error.problem.status === 404))
    return (
      <div className="grid gap-[var(--sr-space-4)]">
        <PageHeader
          title="Movement unavailable"
          description="This movement was not found in your workspace."
        />
        <Button asChild variant="outline" className={`w-fit ${outlineLink}`}>
          <Link to="/app/movements">
            <ArrowLeft className="size-4" aria-hidden />
            Movement history
          </Link>
        </Button>
      </div>
    );
  const movement = query.data?.data;
  const typePresentation = movement ? movementPresentation[movement.type] : undefined;
  return (
    <div className="grid gap-[var(--sr-space-4)]">
      <PageHeader
        title="Stock movement"
        actions={
          <Button asChild variant="outline" className={outlineLink}>
            <Link to="/app/movements">
              <ArrowLeft className="size-4" aria-hidden />
              Movement history
            </Link>
          </Button>
        }
      />
      {query.isPending && (
        <InlineNotice tone="info" role="status">
          Loading movement…
        </InlineNotice>
      )}
      {query.isError && (
        <InlineNotice tone="danger" role="alert">
          {movement
            ? 'Refresh failed; the recorded movement is still shown.'
            : 'The movement could not be loaded.'}{' '}
          <Button
            type="button"
            variant="outline"
            size="compact"
            onClick={() => {
              void query.refetch();
            }}
          >
            Retry
          </Button>
        </InlineNotice>
      )}
      {movement && (
        <>
          <SectionCard title="Recorded physical change">
            <dl className="grid gap-4 sm:grid-cols-2">
              <Fact term="Type">
                <StatusBadge
                  label={typePresentation?.label ?? movement.type}
                  {...(typePresentation ? { tone: typePresentation.tone } : {})}
                />
              </Fact>
              <Fact term="Recorded effect" wide>
                <span className="inline-flex flex-wrap items-center gap-2">
                  <StatusBadge label={presentWords(movement.leg)} />
                  <span>source line {movement.sourceLineId}</span>
                  <span>contribution {movement.contributionId}</span>
                </span>
              </Fact>
              <Fact term="Product">
                {movement.product.sku} — {movement.product.name}
              </Fact>
              <Fact term="Change">
                {formatQuantity(movement.quantityDelta, true)} {movement.product.unit}
              </Fact>
              <Fact term="Affected location" wide>
                {movement.warehouse.code} — {movement.warehouse.name} / {movement.bin.code}{' '}
                {movement.bin.name}
              </Fact>
              <Fact term="Source" wide>
                <span className="inline-flex flex-wrap items-center gap-2">
                  <span>
                    {movement.source.reference} ({movement.source.type})
                  </span>
                  {movement.source.type === 'stockCount' && (
                    <Button asChild variant="outline" size="compact" className={outlineLink}>
                      <Link to={`/app/counts/${movement.source.id}`}>Recorded stock count</Link>
                    </Button>
                  )}
                  {movement.source.type === 'transfer' && (
                    <Button asChild variant="outline" size="compact" className={outlineLink}>
                      <Link to={`/app/transfers/${movement.source.id}`}>Recorded transfer</Link>
                    </Button>
                  )}
                  {movement.source.type === 'shipment' && (
                    <Button asChild variant="outline" size="compact" className={outlineLink}>
                      <Link to={`/app/shipments/${movement.source.id}`}>Recorded shipment</Link>
                    </Button>
                  )}
                  {movement.source.type === 'receipt' && (
                    <Button asChild variant="outline" size="compact" className={outlineLink}>
                      <Link to={`/app/receipts/${movement.source.id}`}>Recorded receipt</Link>
                    </Button>
                  )}
                </span>
              </Fact>
              <Fact term="Posted">{movement.postedAt}</Fact>
              <Fact term="Actor">
                {movement.createdBy.displayName} ({movement.createdBy.kind})
              </Fact>
              <Fact term="Reason">{movement.reason ?? 'Not applicable'}</Fact>
              {movement.counterpartWarehouse && (
                <Fact term="Other warehouse">
                  {movement.counterpartWarehouse.code} — {movement.counterpartWarehouse.name}
                </Fact>
              )}
            </dl>
            <div className="mt-4">
              <Button asChild variant="outline" className={outlineLink}>
                <Link
                  to={`/app/inventory?${new URLSearchParams({ productId: movement.product.productId, warehouseId: movement.warehouse.warehouseId, binId: movement.bin.binId, state: 'all' })}`}
                >
                  Current stock for this location
                </Link>
              </Button>
            </div>
          </SectionCard>
          <OperationHistoryPanel operationId={movement.operationId} />
          <CurrentMetadata
            productId={movement.product.productId}
            warehouseId={movement.warehouse.warehouseId}
            binId={movement.bin.binId}
          />
        </>
      )}
    </div>
  );
}
