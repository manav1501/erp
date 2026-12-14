import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export type DefinitionItem = {
  label: ReactNode;
  value: ReactNode;
  className?: string;
};

type Props = {
  items: ReadonlyArray<DefinitionItem>;
  columns?: 1 | 2 | 3;
  className?: string;
};

/**
 * Labeled fact grid for detail identity / header sections.
 */
export function DefinitionList({ items, columns = 2, className }: Props) {
  const colClass =
    columns === 1 ? 'sm:grid-cols-1' : columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2';
  return (
    <dl className={cn('grid gap-3', colClass, className)}>
      {items.map((item, index) => (
        <div key={index} className={cn('min-w-0 grid gap-1', item.className)}>
          <dt className="text-[length:var(--sr-type-label-size)] font-medium text-[var(--sr-color-foreground-muted)]">
            {item.label}
          </dt>
          <dd className="text-[length:var(--sr-type-body-size)] text-[var(--sr-color-foreground)] break-words">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
