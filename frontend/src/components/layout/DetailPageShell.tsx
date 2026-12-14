import type { ReactNode } from 'react';
import { PageHeader } from '../ui/page-header';
import { cn } from '../../lib/utils';

type Props = {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  status?: ReactNode;
  kpis?: ReactNode;
  children: ReactNode;
  className?: string;
  headingId?: string;
};

/**
 * Shared private-record detail chrome: page header outside cards, optional status/KPI strip,
 * then a vertical stack of SectionCards / panels supplied by the page.
 */
export function DetailPageShell({
  title,
  description,
  actions,
  status,
  kpis,
  children,
  className,
  headingId,
}: Props) {
  return (
    <div className={cn('stack', className)}>
      <PageHeader
        title={title}
        {...(description !== undefined ? { description } : {})}
        {...(actions !== undefined ? { actions } : {})}
        {...(headingId !== undefined ? { headingId } : {})}
      />
      {status ? <div className="flex flex-wrap items-center gap-2">{status}</div> : null}
      {kpis ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{kpis}</div>
      ) : null}
      {children}
    </div>
  );
}
