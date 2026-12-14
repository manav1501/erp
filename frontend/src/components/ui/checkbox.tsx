import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cn } from '../../lib/utils';

export const Checkbox = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      'peer size-[var(--sr-check-visual-size)] shrink-0 rounded-[var(--sr-radius-xs)] border border-[var(--sr-color-border-control)] bg-[var(--sr-color-surface)] shadow-[var(--sr-shadow-sm)] focus-visible:outline focus-visible:outline-[length:var(--sr-focus-width)] focus-visible:outline-offset-[var(--sr-focus-offset)] focus-visible:outline-[var(--sr-color-focus)] disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[var(--sr-color-primary)] data-[state=checked]:border-[var(--sr-color-primary)] data-[state=checked]:text-[var(--sr-color-on-primary)]',
      className,
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
      <Check className="size-3.5" strokeWidth={3} aria-hidden />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));
Checkbox.displayName = 'Checkbox';
