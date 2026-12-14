import { Inbox } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type Props = {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ title, description, action, className }: Props) {
  return (
    <div
      role="status"
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-[var(--sr-radius-lg)] border border-dashed border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-6 py-10 text-center',
        className,
      )}
    >
      <Inbox
        className="size-10 text-[var(--sr-color-foreground-muted)]"
        aria-hidden
        strokeWidth={1.5}
      />
      <div className="grid gap-1 max-w-md">
        <p className="font-medium text-[var(--sr-color-foreground)]">{title}</p>
        {description && (
          <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
