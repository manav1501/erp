import { Link } from 'react-router-dom';
import { RequestProblem } from '../../lib/api/transport';
export function CountProblem({ error }: { error: unknown }) {
  const context = error instanceof RequestProblem ? error.problem.context : null;
  if (context?.kind !== 'count') return null;
  return (
    <div role="alert">
      <p>
        Generation {context.snapshotGeneration}: {context.blockingOrderCount} distinct blocking
        orders{context.truncated ? '; the first 25 are shown' : ''}. Inspect the count’s paginated
        allocation rows for the full context.
      </p>
      <ul>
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
      <ul>
        {context.blockingOrders.map((o) => (
          <li key={o.id}>
            <Link to={`/app/sales-orders/${o.id}`}>{o.reference}</Link>
          </li>
        ))}
      </ul>
      <Link to={`/app/counts/${context.countId}`}>
        Inspect current count and all floor blockers
      </Link>
    </div>
  );
}
