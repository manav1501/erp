import { Link } from 'react-router-dom';
import { RequestProblem } from '../../lib/api/transport';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { Button } from '../../components/ui/button';

const recordLink = 'font-medium no-underline hover:underline';

export function CountProblem({ error }: { error: unknown }) {
  const context = error instanceof RequestProblem ? error.problem.context : null;
  if (context?.kind !== 'count') return null;
  return (
    <InlineNotice tone="danger">
      <p>
        Generation {context.snapshotGeneration}: {context.blockingOrderCount} distinct blocking
        orders{context.truncated ? '; the first 25 are shown' : ''}. Inspect the count’s paginated
        allocation rows for the full context.
      </p>
      <ul className="mt-2 grid list-disc gap-1 ps-5">
        {context.lines
          .filter((l) => l.stale || (l.counted !== null && l.counted < l.reserved))
          .map((l) => (
            <li key={l.lineId}>
              Product {l.productId}:{' '}
              {l.stale ? 'stock baseline changed; whole recount required. ' : ''}Counted{' '}
              {l.counted ?? 'unentered'}, current reserved {l.reserved}.
            </li>
          ))}
      </ul>
      <ul className="mt-2 grid list-disc gap-1 ps-5">
        {context.blockingOrders.map((o) => (
          <li key={o.id}>
            <Link className={recordLink} to={`/app/sales-orders/${o.id}`}>
              {o.reference}
            </Link>
          </li>
        ))}
      </ul>
      <Button asChild variant="link" size="compact" className="mt-2 justify-start">
        <Link to={`/app/counts/${context.countId}`}>
          Inspect current count and all floor blockers
        </Link>
      </Button>
    </InlineNotice>
  );
}
