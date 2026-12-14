import { ArrowDown, ArrowUp, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { Badge, type BadgeTone } from './badge';

type Delta = {
  value: string;
  direction?: 'up' | 'down' | 'flat';
  tone?: BadgeTone;
};

type Props = {
  label: ReactNode;
  value: ReactNode;
  delta?: Delta;
  footnote?: ReactNode;
  sparkline?: ReactNode;
  icon?: LucideIcon;
  href?: string;
  className?: string;
};

export function KpiCard({
  label,
  value,
  delta,
  footnote,
  sparkline,
  icon: Icon,
  href,
  className,
}: Props) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[length:var(--sr-type-caption-size)] font-medium uppercase tracking-[var(--sr-tracking-caption)] text-[var(--sr-color-foreground-muted)]">
          {label}
        </p>
        {Icon && (
          <Icon
            className="size-[var(--sr-icon-md)] shrink-0 text-[var(--sr-color-primary)] opacity-80"
            aria-hidden
            strokeWidth={1.5}
          />
        )}
      </div>
      <div className="mt-2 flex flex-wrap items-end gap-2">
        <p className="text-[length:var(--sr-type-metric-size)] leading-[var(--sr-type-metric-leading)] font-semibold font-variant-numeric tabular-nums tracking-[var(--sr-tracking-heading)]">
          {value}
        </p>
        {delta && (
          <Badge tone={delta.tone ?? (delta.direction === 'down' ? 'danger' : 'success')} icon={false}>
            {delta.direction === 'up' && <ArrowUp className="size-3" aria-hidden />}
            {delta.direction === 'down' && <ArrowDown className="size-3" aria-hidden />}
            {delta.value}
          </Badge>
        )}
      </div>
      {sparkline && <div className="mt-3">{sparkline}</div>}
      {footnote && (
        <div className="mt-2 text-[length:var(--sr-type-caption-size)] text-[var(--sr-color-foreground-muted)]">
          {footnote}
        </div>
      )}
    </>
  );

  const classes = cn(
    'block rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] p-[var(--sr-space-5)] shadow-[var(--sr-shadow-sm)] sr-lift',
    href && 'no-underline text-[var(--sr-color-foreground)] hover:border-[var(--sr-color-primary)]/30',
    className,
  );

  if (href) {
    return (
      <Link to={href} className={classes}>
        {body}
      </Link>
    );
  }
  return <div className={classes}>{body}</div>;
}
