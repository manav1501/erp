import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { IdSchema } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { RequestProblem } from '../../../lib/api/transport';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { formatQuantity } from '../../../lib/formatters';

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
    <section>
      <h2>Current master records</h2>
      <p>Current names and archive state are separate from the recorded movement above.</p>
      {[
        {
          label: 'Product',
          query: product,
          text: product.data
            ? `${product.data.data.sku} — ${product.data.data.name} (${product.data.data.status})`
            : null,
          to: `/app/products/${productId}`,
        },
        {
          label: 'Warehouse',
          query: warehouse,
          text: warehouse.data
            ? `${warehouse.data.data.code} — ${warehouse.data.data.name} (${warehouse.data.data.status})`
            : null,
          to: `/app/warehouses/${warehouseId}`,
        },
        {
          label: 'Bin',
          query: bin,
          text: bin.data ? `${bin.data.data.code} (${bin.data.data.status})` : null,
          to: `/app/warehouses/${warehouseId}/bins/${binId}`,
        },
      ].map((item) => (
        <div key={item.label}>
          <h3>{item.label}</h3>
          {item.query.isPending ? (
            <p role="status">Loading current record…</p>
          ) : item.text ? (
            <p>
              <Link to={item.to}>{item.text}</Link>
            </p>
          ) : (
            <p>Current record unavailable.</p>
          )}
          {item.query.isError && (
            <p role="status">
              {item.text
                ? 'Refresh failed; showing the last read record.'
                : 'The current record could not be read.'}{' '}
              <button
                type="button"
                onClick={() => {
                  void item.query.refetch();
                }}
              >
                Retry {item.label.toLowerCase()}
              </button>
            </p>
          )}
        </div>
      ))}
    </section>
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
      <section className="surface">
        <h1>Movement unavailable</h1>
        <p>This movement was not found in your workspace.</p>
        <Link to="/app/movements">Movement history</Link>
      </section>
    );
  const movement = query.data?.data;
  return (
    <section className="surface stack">
      <h1>Stock movement</h1>
      <Link to="/app/movements">Movement history</Link>
      {query.isPending && <p role="status">Loading movement…</p>}
      {query.isError && (
        <p role="alert">
          {movement
            ? 'Refresh failed; the recorded movement is still shown.'
            : 'The movement could not be loaded.'}{' '}
          <button
            type="button"
            onClick={() => {
              void query.refetch();
            }}
          >
            Retry
          </button>
        </p>
      )}
      {movement && (
        <>
          <section>
            <h2>Recorded physical change</h2>
            <dl>
              <dt>Type</dt>
              <dd>{movement.type}</dd>
              <dt>Recorded effect</dt>
              <dd>
                {movement.leg} · source line {movement.sourceLineId} · contribution{' '}
                {movement.contributionId}
              </dd>
              <dt>Product</dt>
              <dd>
                {movement.product.sku} — {movement.product.name}
              </dd>
              <dt>Change</dt>
              <dd>
                {formatQuantity(movement.quantityDelta, true)} {movement.product.unit}
              </dd>
              <dt>Affected location</dt>
              <dd>
                {movement.warehouse.code} — {movement.warehouse.name} / {movement.bin.code}{' '}
                {movement.bin.name}
              </dd>
              <dt>Source</dt>
              <dd>
                {movement.source.reference} ({movement.source.type})
                {movement.source.type === 'stockCount' && (
                  <Link to={`/app/counts/${movement.source.id}`}>Recorded stock count</Link>
                )}
                {movement.source.type === 'transfer' && (
                  <Link to={`/app/transfers/${movement.source.id}`}>Recorded transfer</Link>
                )}
                {movement.source.type === 'shipment' && (
                  <Link to={`/app/shipments/${movement.source.id}`}>Recorded shipment</Link>
                )}
                {movement.source.type === 'receipt' && (
                  <>
                    {' '}
                    · <Link to={`/app/receipts/${movement.source.id}`}>Recorded receipt</Link>
                  </>
                )}
              </dd>
              <dt>Posted</dt>
              <dd>{movement.postedAt}</dd>
              <dt>Actor</dt>
              <dd>
                {movement.createdBy.displayName} ({movement.createdBy.kind})
              </dd>
              <dt>Reason</dt>
              <dd>{movement.reason ?? 'Not applicable'}</dd>
              {movement.counterpartWarehouse && (
                <>
                  <dt>Other warehouse</dt>
                  <dd>
                    {movement.counterpartWarehouse.code} — {movement.counterpartWarehouse.name}
                  </dd>
                </>
              )}
            </dl>
          </section>
          <Link
            to={`/app/inventory?${new URLSearchParams({ productId: movement.product.productId, warehouseId: movement.warehouse.warehouseId, binId: movement.bin.binId, state: 'all' })}`}
          >
            Current stock for this location
          </Link>
          <OperationHistoryPanel operationId={movement.operationId} />
          <CurrentMetadata
            productId={movement.product.productId}
            warehouseId={movement.warehouse.warehouseId}
            binId={movement.bin.binId}
          />
        </>
      )}
    </section>
  );
}
