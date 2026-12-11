import { Link } from 'react-router-dom';
import { REPORT_KINDS, type ReportKind } from '@stockroom/contracts';
import { reportNames } from './readPolicy';
import { ExportButton } from './ExportButton';
export function ReportHeader({
  kind,
  params,
}: {
  kind: ReportKind;
  params: URLSearchParams | null;
}) {
  const destination = (next: ReportKind) => {
    const p = new URLSearchParams();
    for (const key of ['q', 'warehouseId', 'productId']) {
      const value = params?.get(key);
      if (value) p.set(key, value);
    }
    if (next !== 'outstanding-purchases' && params?.get('warehouseScope') === 'active')
      p.set('warehouseScope', 'active');
    return `/app/reports/${next}${p.size ? '?' + p.toString() : ''}`;
  };
  return (
    <div className="stack">
      <nav aria-label="Reports">
        {REPORT_KINDS.map((next) => (
          <Link key={next} to={destination(next)} aria-current={next === kind ? 'page' : undefined}>
            {reportNames[next]}
            {next === 'outstanding-purchases' && params?.get('warehouseScope') === 'active'
              ? ' (receiving warehouse scope resets to all)'
              : ''}
            {' · '}
          </Link>
        ))}
      </nav>
      <p>
        Changing report keeps compatible search, product and warehouse context and resets other
        filters, sorting and pagination.
      </p>
      <ExportButton
        key={`${kind}:${params?.toString() ?? 'invalid'}`}
        kind={kind}
        params={params}
      />
    </div>
  );
}
