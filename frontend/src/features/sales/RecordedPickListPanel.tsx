import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useAccess } from '../../app/providers/AccessContext';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
import { RequestProblem } from '../../lib/api/transport';
export function RecordedPickListPanel({ id }: { id: string }) {
  const access = useAccess(),
    api = useCatalogApi();
  const query = useQuery({
    queryKey: ['pick-list', access.epoch, id],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getPickList(id, signal),
  });
  const list = query.data?.data;
  return (
    <section className="stack">
      <h2>Recorded pick list</h2>
      {query.isPending && (
        <p role="status">
          {query.isPaused ? 'Reconnect to read the pick list.' : 'Loading the full recorded plan…'}
        </p>
      )}
      {query.isError && (
        <p role="alert">
          {list
            ? 'The last loaded plan is shown; refresh failed.'
            : query.error instanceof RequestProblem
              ? query.error.problem.detail
              : 'The pick list is unavailable.'}
        </p>
      )}
      <button
        onClick={() => {
          void query.refetch();
        }}
      >
        Refresh recorded plan
      </button>
      {list && (
        <>
          <p>
            {list.reference} · recorded observation revision {list.revision} · {list.status}.
            Warehouse {list.warehouse.code}. Read-only inspection performs no handling or posting.
          </p>
          <div
            className="overflow-auto"
            role="region"
            aria-label="Full recorded pick plan"
            tabIndex={0}
          >
            <table>
              <caption>Complete recorded plan in walking order</caption>
              <thead>
                <tr>
                  <th>Recorded bin</th>
                  <th>Recorded SKU / unit</th>
                  <th>Full quantity</th>
                </tr>
              </thead>
              <tbody>
                {list.allocations.map((a) => (
                  <tr key={a.allocationId}>
                    <td>
                      {a.bin.code}{' '}
                      <Link to={`/app/warehouses/${a.bin.warehouseId}/bins/${a.bin.binId}`}>
                        Current bin
                      </Link>
                    </td>
                    <td>
                      {a.product.sku} — {a.product.name} ({a.product.unit}){' '}
                      <Link to={`/app/products/${a.product.productId}`}>Current product</Link>
                    </td>
                    <td>{a.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {list.picked && (
            <p>
              Recorded preparation: {list.picked.at} by {list.picked.actor.displayName}.
            </p>
          )}
        </>
      )}
    </section>
  );
}
