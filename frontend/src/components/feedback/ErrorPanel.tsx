import { CircleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/button';

type Props = {
  title: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  children?: ReactNode;
  className?: string;
};

export function ErrorPanel({
  title,
  description,
  onRetry,
  retryLabel = 'Retry',
  children,
  className,
}: Props) {
  return (
    <div
      role="alert"
      className={cn(
        'grid gap-3 rounded-[var(--sr-radius-md)] border border-[var(--sr-color-danger-border)] bg-[var(--sr-color-danger-surface)] p-4 text-[var(--sr-color-danger-foreground)]',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <CircleAlert className="mt-0.5 size-[var(--sr-icon-md)] shrink-0" aria-hidden strokeWidth={2} />
        <div className="grid gap-1 min-w-0">
          <p className="font-medium">{title}</p>
          {description && <p className="text-[length:var(--sr-type-small-size)]">{description}</p>}
          {children}
        </div>
      </div>
      {onRetry && (
        <div>
          <Button type="button" variant="outline" size="compact" onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
