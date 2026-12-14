import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-[var(--sr-radius-sm)] bg-[var(--sr-skeleton-surface)]',
        className,
      )}
      aria-hidden
      {...props}
    />
  );
}
