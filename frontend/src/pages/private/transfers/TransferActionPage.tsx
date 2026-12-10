import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { TransferActionPanel } from '../../../features/transfers/TransferActionPanel';
export function TransferActionPage({
  action,
}: {
  action: 'transfer.dispatch' | 'transfer.receive';
}) {
  const { transferId } = useParams();
  const access = useAccess(),
    api = useCatalogApi();
  const query = useQuery({
    queryKey: ['transfer', access.epoch, transferId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getTransfer(transferId!, signal),
  });
  return (
    <section className="surface stack">
      <h1>{action === 'transfer.receive' ? 'Destination receiving' : 'Transfer dispatch'}</h1>
      <Link to={`/app/transfers/${transferId}`}>Current transfer</Link>
      {query.isPending && (
        <p role="status">
          {query.isPaused ? 'Reconnect to load the transfer.' : 'Loading transfer…'}
        </p>
      )}
      {query.isError && (
        <p role="alert">
          {query.data
            ? 'Refresh failed; original input and source revision are retained.'
            : 'The transfer is unavailable.'}
          <button
            onClick={() => {
              void query.refetch();
            }}
          >
            Retry source
          </button>
        </p>
      )}
      {query.data && <TransferActionPanel record={query.data.data} action={action} />}
    </section>
  );
}
