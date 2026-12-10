import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { TransferFacts } from '../../../features/transfers/TransferFacts';
import { SourceStockReview } from '../../../features/transfers/SourceStockReview';
import { TransferActionPanel } from '../../../features/transfers/TransferActionPanel';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
export function TransferDetailPage() {
  const { transferId } = useParams();
  const access = useAccess(),
    api = useCatalogApi();
  const query = useQuery({
    queryKey: ['transfer', access.epoch, transferId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getTransfer(transferId!, signal),
  });
  const r = query.data?.data,
    pro = access.me?.workspace.plan === 'pro';
  return (
    <section className="surface stack">
      <h1>{r?.reference ?? 'Transfer'}</h1>
      <Link to="/app/transfers">Transfers</Link>
      {query.isPending && (
        <p role="status">
          {query.isPaused ? 'Reconnect to load the transfer.' : 'Loading transfer…'}
        </p>
      )}
      {query.isError && (
        <p role="alert">
          {r ? 'The last loaded source is shown; refresh failed.' : 'The transfer is unavailable.'}
        </p>
      )}
      <button
        onClick={() => {
          void query.refetch();
        }}
      >
        Refresh current transfer
      </button>
      {r && (
        <>
          <TransferFacts transfer={r} />
          {!pro && (
            <p>
              New transfer work requires Pro; history remains readable.{' '}
              <Link to="/app/settings">Review plan</Link>
            </p>
          )}
          {r.status === 'draft' && (
            <>
              <SourceStockReview transfer={r} />
              {pro && (
                <p>
                  <Link to={`/app/transfers/${r.id}/edit`}>Edit Draft</Link> ·{' '}
                  <Link to={`/app/transfers/${r.id}/dispatch`}>Review dispatch</Link>
                </p>
              )}
              <TransferActionPanel record={r} action="transfer.cancel" />
            </>
          )}
          {r.status === 'inTransit' && (
            <>
              <p>
                Both warehouses remain unfinished-transfer dependencies. Incomplete/damaged arrival
                requires investigation; no cancellation or reversal is available.
              </p>
              {pro && (
                <Link to={`/app/transfers/${r.id}/receive`}>Receive the complete arrival</Link>
              )}
            </>
          )}
          {r.dispatch && <OperationHistoryPanel operationId={r.dispatch.operationId} />}{' '}
          {r.receipt && <OperationHistoryPanel operationId={r.receipt.operationId} />}{' '}
          {r.cancellation && <OperationHistoryPanel operationId={r.cancellation.operationId} />}
        </>
      )}
    </section>
  );
}
