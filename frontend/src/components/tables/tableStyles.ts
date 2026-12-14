import { cn } from '../../lib/utils';

/** Shared header / cell classes for ServerTable and nested detail tables. */
export const tableThClass =
  'border-b border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] text-left text-[length:var(--sr-type-caption-size)] font-medium uppercase tracking-[var(--sr-tracking-caption)] text-[var(--sr-color-foreground-muted)]';

export const tableTdClass =
  'border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] align-middle group-last:border-b-0';

export function tableCellAlignClass(align?: 'left' | 'right' | 'center'): string {
  if (align === 'right') return 'text-right';
  if (align === 'center') return 'text-center';
  return 'text-left';
}

export function tableCellVariantClass(variant?: 'text' | 'numeric' | 'mono'): string {
  if (variant === 'numeric') return 'font-variant-numeric tabular-nums';
  if (variant === 'mono') return 'font-mono text-[length:var(--sr-type-small-size)]';
  return '';
}

export function tableCellClass(opts?: {
  align?: 'left' | 'right' | 'center';
  variant?: 'text' | 'numeric' | 'mono';
  className?: string;
}): string {
  return cn(
    tableTdClass,
    tableCellAlignClass(opts?.align),
    tableCellVariantClass(opts?.variant),
    opts?.className,
  );
}
