import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'flex w-full min-h-[var(--sr-textarea-min-block)] rounded-[var(--sr-radius-sm)] border border-[var(--sr-color-border-control)] bg-[var(--sr-color-surface)] px-[var(--sr-control-padding-inline)] py-[var(--sr-control-padding-block)] text-[length:var(--sr-type-body-size)] text-[var(--sr-color-foreground)] shadow-[var(--sr-shadow-sm)] transition-[border-color,box-shadow] duration-[var(--sr-motion-fast)] placeholder:text-[var(--sr-color-foreground-muted)] focus-visible:outline focus-visible:outline-[length:var(--sr-focus-width)] focus-visible:outline-offset-[var(--sr-focus-offset)] focus-visible:outline-[var(--sr-color-focus)] disabled:cursor-not-allowed disabled:bg-[var(--sr-color-disabled-surface)] disabled:text-[var(--sr-color-disabled-foreground)] aria-[invalid=true]:border-[var(--sr-color-danger-border)] read-only:bg-[var(--sr-color-surface-muted)]',
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = 'Textarea';
