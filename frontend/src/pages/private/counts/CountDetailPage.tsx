import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { CountFacts } from '../../../features/counts/CountFacts';
import { CountCurrentLocation } from '../../../features/counts/CountCurrentLocation';
import { CountBlockers } from '../../../features/counts/CountBlockers';
import { CountCommands } from '../../../features/counts/CountCommands';
import { PostCountPanel } from '../../../features/counts/PostCountPanel';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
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
    <section className="surface stack">
      <h1>{review ? 'Review saved count' : (r?.reference ?? 'Stock count')}</h1>
      <Link to="/app/counts">Stock counts</Link>
      {query.isPending && (
        <p role="status">{query.isPaused ? 'Reconnect to load the count.' : 'Loading count…'}</p>
      )}
      {query.isError && (
        <p role="alert">
          {r
            ? 'Last loaded count shown; refresh failed. Eligibility may have changed.'
            : 'Count unavailable.'}
        </p>
      )}
      <button
        type="button"
        onClick={() => {
          void query.refetch();
        }}
      >
        Refresh current count
      </button>
      {r && (
        <>
          <CountFacts record={r} />
          <CountCurrentLocation record={r} />
          {open && (
            <>
              <p>
                <Link to={`/app/counts/${r.id}/edit`}>Edit entries and reason</Link> ·{' '}
                <Link to={`/app/counts/${r.id}${review ? '' : '/review'}`}>
                  {review ? 'Count detail' : 'Review saved entries'}
                </Link>
              </p>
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
    </section>
  );
}
