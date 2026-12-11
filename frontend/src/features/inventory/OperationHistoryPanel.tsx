import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useAccess } from '../../app/providers/AccessContext';
import { operationsApi } from '../../lib/api/operationsApi';

/** An inline own-history read, shared by movement details and posting recovery. */
export function OperationHistoryPanel({ operationId }: { operationId: string }) {
  const access = useAccess();
  const api = operationsApi({
    current: () => access.phase === 'private' && access.current(access.epoch),
    unauthorized: () => {
      void access.retry();
    },
  });
  const query = useQuery({
    queryKey: ['operation-history', access.epoch, operationId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.history(operationId, signal),
  });
  return (
    <section className="stack">
      <h2>Recorded operation</h2>
      {query.isPending && <p role="status">Loading accepted history…</p>}
      {query.isError && (
        <p role="alert">
          {query.data
            ? 'The last recorded history is shown; refresh failed.'
            : 'Accepted history is unavailable.'}{' '}
          <button
            type="button"
            onClick={() => {
              void query.refetch();
            }}
          >
            Retry history
          </button>
        </p>
      )}
      {query.data && (
        <>
          <p>
            {query.data.data.accepted.source.reference} · {query.data.data.accepted.action} ·
            accepted {query.data.data.accepted.acceptedAt}
          </p>
          <p>This is the recorded acceptance, independent of the source’s current state.</p>
          {query.data.data.accepted.source.type === 'stockCount' && (
            <Link to={`/app/counts/${query.data.data.accepted.source.id}`}>
              Recorded count and retained snapshots
            </Link>
          )}
          {query.data.data.opening && (
            <>
              <h3>Opening manifest</h3>
              <p>Reason: {query.data.data.opening.reason}</p>
              {query.data.data.accepted.result.shipmentId && (
                <Link to={`/app/shipments/${query.data.data.accepted.result.shipmentId}`}>
                  Recorded shipment
                </Link>
              )}
              {query.data.data.accepted.source.type === 'transfer' && (
                <Link to={`/app/transfers/${query.data.data.accepted.source.id}`}>
                  Current transfer (separate from this recorded acceptance)
                </Link>
              )}
              <ul>
                {query.data.data.opening.lines.map((line) => (
                  <li key={line.lineId}>
                    {line.product.sku} — {line.product.name}: {line.quantity} {line.product.unit},{' '}
                    {line.warehouse.code} / {line.bin.code}
                  </li>
                ))}
              </ul>
            </>
          )}
          <ul>
            {query.data.data.accepted.result.movementIds.map((id) => (
              <li key={id}>
                <Link to={`/app/movements/${id}`}>Recorded movement {id}</Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
