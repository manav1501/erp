import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { TransferFacts } from '../../../features/transfers/TransferFacts';
import { SourceStockReview } from '../../../features/transfers/SourceStockReview';
import { TransferActionPanel } from '../../../features/transfers/TransferActionPanel';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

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
    <SectionCard className="sr-enter">
      <div className="stack">
        <PageHeader
          title={r?.reference ?? 'Transfer'}
          actions={
            <Button asChild variant="outline" size="compact">
              <Link to="/app/transfers">
                <ArrowLeft className="size-4" aria-hidden />
                Transfers
              </Link>
            </Button>
          }
        />
        {r && <StatusBadge label={r.status} />}
        {query.isPending && (
          <InlineNotice tone="info">
            {query.isPaused ? 'Reconnect to load the transfer.' : 'Loading transfer…'}
          </InlineNotice>
        )}
        {query.isError && (
          <InlineNotice tone="danger">
            {r ? 'The last loaded source is shown; refresh failed.' : 'The transfer is unavailable.'}
          </InlineNotice>
        )}
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            void query.refetch();
          }}
        >
          Refresh current transfer
        </Button>
        {r && (
          <>
            <TransferFacts transfer={r} />
            {!pro && (
              <InlineNotice tone="info">
                New transfer work requires Pro; history remains readable.{' '}
                <Button asChild variant="link" size="compact">
                  <Link to="/app/settings">Review plan</Link>
                </Button>
              </InlineNotice>
            )}
            {r.status === 'draft' && (
              <>
                <SourceStockReview transfer={r} />
                {pro && (
                  <div className="flex flex-wrap gap-2">
                    <Button asChild variant="outline">
                      <Link to={`/app/transfers/${r.id}/edit`}>Edit Draft</Link>
                    </Button>
                    <Button asChild>
                      <Link to={`/app/transfers/${r.id}/dispatch`}>Review dispatch</Link>
                    </Button>
                  </div>
                )}
                <TransferActionPanel record={r} action="transfer.cancel" />
              </>
            )}
            {r.status === 'inTransit' && (
              <>
                <InlineNotice tone="warning">
                  Both warehouses remain unfinished-transfer dependencies. Incomplete/damaged arrival
                  requires investigation; no cancellation or reversal is available.
                </InlineNotice>
                {pro && (
                  <Button asChild>
                    <Link to={`/app/transfers/${r.id}/receive`}>Receive the complete arrival</Link>
                  </Button>
                )}
              </>
            )}
            {r.dispatch && <OperationHistoryPanel operationId={r.dispatch.operationId} />}
            {r.receipt && <OperationHistoryPanel operationId={r.receipt.operationId} />}
            {r.cancellation && <OperationHistoryPanel operationId={r.cancellation.operationId} />}
          </>
        )}
      </div>
    </SectionCard>
  );
}
