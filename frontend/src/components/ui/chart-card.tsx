import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type Props = {
  title: ReactNode;
  description?: ReactNode;
  controls?: ReactNode;
  legend?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function ChartCard({ title, description, controls, legend, children, className }: Props) {
  return (
    <section
      className={cn(
        'rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] shadow-[var(--sr-shadow-sm)] sr-lift',
        className,
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--sr-color-border-subtle)] p-[var(--sr-space-5)]">
        <div className="min-w-0 grid gap-1">
          <h2 className="text-[length:var(--sr-type-card-size)] leading-[var(--sr-type-card-leading)] font-semibold tracking-[var(--sr-tracking-heading)]">
            {title}
          </h2>
          {description && (
            <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
              {description}
            </p>
          )}
        </div>
        {controls && <div className="flex flex-wrap items-center gap-2">{controls}</div>}
      </header>
      <div className="p-[var(--sr-space-5)]">{children}</div>
      {legend && (
        <footer className="border-t border-[var(--sr-color-border-subtle)] px-[var(--sr-space-5)] py-3">
          {legend}
        </footer>
      )}
    </section>
  );
}
