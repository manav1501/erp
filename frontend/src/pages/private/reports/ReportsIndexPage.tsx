import { Navigate, Link, useSearchParams } from 'react-router-dom';
import { validReportDestination } from '../../../features/reports/readPolicy';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

export function ReportsIndexPage() {
  const [params] = useSearchParams();
  if (!validReportDestination(params, 'current-inventory'))
    return (
      <SectionCard className="sr-enter">
        <PageHeader title="Reports" />
        <InlineNotice tone="danger">The report filters are invalid for current inventory.</InlineNotice>
        <Button asChild className="mt-4">
          <Link to="/app/reports/current-inventory">Open current inventory without filters</Link>
        </Button>
      </SectionCard>
    );
  return (
    <Navigate
      replace
      to={`/app/reports/current-inventory${params.size ? '?' + params.toString() : ''}`}
    />
  );
}
