import type { ReactNode } from 'react';
import { Button } from '../ui/button';
import { Popover, PopoverContent } from '../ui/popover';
import { cn } from '../../lib/utils';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children: ReactNode;
  onApply: () => void;
  onClear: () => void;
  applyLabel?: string;
  clearLabel?: string;
  cancelLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  /** Filters button (or wrapper) used as the popover trigger. */
  trigger?: ReactNode;
};

/**
 * Draft filter popup anchored to the Filters control (not a full-page dialog).
 * Edits stay local until Apply; Clear resets draft + applied via parent.
 */
export function FilterModal({
  open,
  onOpenChange,
  title = 'Filters',
  description = 'Adjust filters, then apply them to the list.',
  children,
  onApply,
  onClear,
  applyLabel = 'Apply filters',
  clearLabel = 'Clear',
  cancelLabel = 'Cancel',
  size = 'md',
  trigger,
}: Props) {
  const widthClass =
    size === 'lg' ? 'w-[min(28rem,calc(100vw-2rem))]' : size === 'sm' ? 'w-72' : 'w-[min(22rem,calc(100vw-2rem))]';

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      {trigger}
      <PopoverContent
        align="end"
        side="bottom"
        sideOffset={8}
        className={cn(
          widthClass,
          'max-h-[min(28rem,calc(100dvh-6rem))] overflow-auto p-[var(--sr-space-4)]',
        )}
        onOpenAutoFocus={(event) => {
          // Keep focus inside the panel without stealing from nested pickers awkwardly.
          event.preventDefault();
          const target = event.currentTarget as HTMLElement;
          const first = target.querySelector<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          );
          first?.focus();
        }}
      >
        <div className="grid gap-1 pb-2">
          <p className="text-[length:var(--sr-type-section-size)] font-semibold tracking-[var(--sr-tracking-heading)]">
            {title}
          </p>
          <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            {description}
          </p>
        </div>
        <div className="grid gap-4 py-2">{children}</div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--sr-color-border-subtle)] pt-3">
          <Button type="button" variant="ghost" size="compact" onClick={onClear}>
            {clearLabel}
          </Button>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" variant="outline" size="compact" onClick={() => onOpenChange(false)}>
              {cancelLabel}
            </Button>
            <Button
              type="button"
              size="compact"
              onClick={() => {
                onApply();
                onOpenChange(false);
              }}
            >
              {applyLabel}
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
