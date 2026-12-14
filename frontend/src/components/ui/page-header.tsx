import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type Props = {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
  headingId?: string;
};

export function PageHeader({ title, description, actions, className, headingId }: Props) {
  return (
    <header
      className={cn(
        'flex flex-wrap items-start justify-between gap-3 mb-[var(--sr-space-4)]',
        className,
      )}
    >
      <div className="min-w-0 grid gap-1">
        <h1
          id={headingId}
          className="text-[length:var(--sr-type-page-size)] leading-[var(--sr-type-page-leading)] font-semibold tracking-[var(--sr-tracking-heading)]"
        >
          {title}
        </h1>
        {description && (
          <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)] max-w-[65ch]">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
