import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { TransferActionPanel } from '../../../features/transfers/TransferActionPanel';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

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
    <SectionCard className="sr-enter">
      <div className="stack">
        <PageHeader
          title={action === 'transfer.receive' ? 'Destination receiving' : 'Transfer dispatch'}
          actions={
            <Button asChild variant="outline" size="compact">
              <Link to={`/app/transfers/${transferId}`}>
                <ArrowLeft className="size-4" aria-hidden />
                Current transfer
              </Link>
            </Button>
          }
        />
        {query.isPending && (
          <InlineNotice tone="info">
            {query.isPaused ? 'Reconnect to load the transfer.' : 'Loading transfer…'}
          </InlineNotice>
        )}
        {query.isError && (
          <InlineNotice tone="danger">
            {query.data
              ? 'Refresh failed; original input and source revision are retained.'
              : 'The transfer is unavailable.'}{' '}
            <Button
              type="button"
              variant="outline"
              size="compact"
              onClick={() => {
                void query.refetch();
              }}
            >
              Retry source
            </Button>
          </InlineNotice>
        )}
        {query.data && <TransferActionPanel record={query.data.data} action={action} />}
      </div>
    </SectionCard>
  );
}
