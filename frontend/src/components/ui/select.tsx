import { forwardRef, type SelectHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

/** Native select styled to Stockroom tokens (doc 27 prefers native for short enums). */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, style, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        'sr-select flex w-full min-h-[var(--sr-control-min-block)] appearance-none rounded-[var(--sr-radius-sm)] border border-[var(--sr-color-border-control)] bg-[var(--sr-color-surface)] bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat px-[var(--sr-control-padding-inline)] py-[var(--sr-control-padding-block)] pr-10 text-[length:var(--sr-type-body-size)] text-[var(--sr-color-foreground)] shadow-[var(--sr-shadow-sm)] transition-[border-color,box-shadow] duration-[var(--sr-motion-fast)] focus-visible:outline focus-visible:outline-[length:var(--sr-focus-width)] focus-visible:outline-offset-[var(--sr-focus-offset)] focus-visible:outline-[var(--sr-color-focus)] disabled:cursor-not-allowed disabled:bg-[var(--sr-color-disabled-surface)] disabled:text-[var(--sr-color-disabled-foreground)] aria-[invalid=true]:border-[var(--sr-color-danger-border)]',
        className,
      )}
      style={style}
      {...props}
    >
      {children}
    </select>
  ),
);
Select.displayName = 'Select';
