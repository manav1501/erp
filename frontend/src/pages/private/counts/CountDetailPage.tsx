import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { CountFacts } from '../../../features/counts/CountFacts';
import { CountCurrentLocation } from '../../../features/counts/CountCurrentLocation';
import { CountBlockers } from '../../../features/counts/CountBlockers';
import { CountCommands } from '../../../features/counts/CountCommands';
import { PostCountPanel } from '../../../features/counts/PostCountPanel';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

export function CountDetailPage({ review = false }: { review?: boolean }) {
  const { countId } = useParams(),
    access = useAccess(),
    api = useCatalogApi();
  const query = useQuery({
      queryKey: ['count', access.epoch, countId],
      enabled: access.phase === 'private',
      queryFn: ({ signal }) => api.getCount(countId!, signal),
    }),
    r = query.data?.data;
  const open = r && ['draft', 'reviewed'].includes(r.status);
  return (
    <SectionCard className="sr-enter">
      <div className="stack">
        <PageHeader
          title={review ? 'Review saved count' : (r?.reference ?? 'Stock count')}
          actions={
            <Button asChild variant="outline" size="compact">
              <Link to="/app/counts">
                <ArrowLeft className="size-4" aria-hidden />
                Stock counts
              </Link>
            </Button>
          }
        />
        {r && <StatusBadge label={r.status} />}
        {query.isPending && (
          <InlineNotice tone="info">
            {query.isPaused ? 'Reconnect to load the count.' : 'Loading count…'}
          </InlineNotice>
        )}
        {query.isError && (
          <InlineNotice tone="danger">
            {r
              ? 'Last loaded count shown; refresh failed. Eligibility may have changed.'
              : 'Count unavailable.'}
          </InlineNotice>
        )}
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            void query.refetch();
          }}
        >
          Refresh current count
        </Button>
        {r && (
          <>
            <CountFacts record={r} />
            <CountCurrentLocation record={r} />
            {open && (
              <>
                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="outline">
                    <Link to={`/app/counts/${r.id}/edit`}>Edit entries and reason</Link>
                  </Button>
                  <Button asChild>
                    <Link to={`/app/counts/${r.id}${review ? '' : '/review'}`}>
                      {review ? 'Count detail' : 'Review saved entries'}
                    </Link>
                  </Button>
                </div>
                <p>
                  Review uses saved values only. Material edits return a Reviewed count to Draft.
                  Physically coordinate handled or picked goods with their original assigned bins
                  before counting.
                </p>
                <CountBlockers key={`${r.id}:${r.revision}`} record={r} />
                {review && r.status === 'draft' && <CountCommands record={r} action="review" />}
                {review && r.status === 'reviewed' && <PostCountPanel record={r} />}
                <CountCommands record={r} action="recount" />
                <CountCommands record={r} action="cancel" />
              </>
            )}
            {r.posted && <OperationHistoryPanel operationId={r.posted.operationId} />}
          </>
        )}
      </div>
    </SectionCard>
  );
}
