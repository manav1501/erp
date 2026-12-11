import { Navigate, Link, useSearchParams } from 'react-router-dom';
import { validReportDestination } from '../../../features/reports/readPolicy';
export function ReportsIndexPage() {
  const [params] = useSearchParams();
  if (!validReportDestination(params, 'current-inventory'))
    return (
      <section className="surface">
        <h1>Reports</h1>
        <p role="alert">The report filters are invalid for current inventory.</p>
        <Link to="/app/reports/current-inventory">Open current inventory without filters</Link>
      </section>
    );
  return (
    <Navigate
      replace
      to={`/app/reports/current-inventory${params.size ? '?' + params.toString() : ''}`}
    />
  );
}
