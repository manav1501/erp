import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { LoaderCircle } from 'lucide-react';
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--sr-radius-sm)] text-[length:var(--sr-type-body-size)] font-medium no-underline transition-[background-color,color,box-shadow,border-color] duration-[var(--sr-motion-fast)] ease-[var(--sr-ease-standard)] focus-visible:outline focus-visible:outline-[length:var(--sr-focus-width)] focus-visible:outline-offset-[var(--sr-focus-offset)] focus-visible:outline-[var(--sr-color-focus)] disabled:pointer-events-none disabled:bg-[var(--sr-color-disabled-surface)] disabled:text-[var(--sr-color-disabled-foreground)] disabled:border-[var(--sr-color-disabled-border)] [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-[var(--sr-color-primary)] text-[var(--sr-color-on-primary)] border border-transparent hover:bg-[var(--sr-color-primary-hover)] active:bg-[var(--sr-color-primary-active)] shadow-[var(--sr-shadow-sm)]',
        secondary:
          'bg-[var(--sr-color-surface-muted)] text-[var(--sr-color-foreground)] border border-[var(--sr-color-border-subtle)] hover:bg-[var(--sr-color-selection)]',
        outline:
          'bg-[var(--sr-color-surface)] text-[var(--sr-color-foreground)] border border-[var(--sr-color-border-control)] hover:bg-[var(--sr-color-surface-muted)]',
        ghost:
          'bg-transparent text-[var(--sr-color-foreground)] border border-transparent hover:bg-[var(--sr-color-surface-muted)]',
        destructive:
          'bg-[var(--sr-color-destructive)] text-[var(--sr-color-on-destructive)] border border-transparent hover:bg-[var(--sr-color-destructive-hover)] active:bg-[var(--sr-color-destructive-active)] shadow-[var(--sr-shadow-sm)]',
        link: 'bg-transparent text-[var(--sr-color-primary)] border border-transparent underline-offset-4 hover:underline hover:text-[var(--sr-color-primary-hover)] p-0 min-h-0',
      },
      size: {
        default:
          'min-h-[var(--sr-control-min-block)] px-[var(--sr-control-padding-inline)] py-[var(--sr-control-padding-block)] text-[length:var(--sr-type-body-size)]',
        compact:
          'min-h-[var(--sr-control-compact-min-block)] px-2.5 py-1 text-[length:var(--sr-type-label-size)]',
        lg: 'min-h-[var(--sr-control-lg-min-block)] px-4 py-2 text-[length:var(--sr-type-body-size)]',
        auth: 'min-h-[var(--sr-control-auth-min-block)] px-5 py-2.5 text-[length:var(--sr-type-lead-size)]',
        icon: 'size-[var(--sr-icon-button-size)] p-0',
        iconCompact: 'size-[var(--sr-control-compact-min-block)] p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    busy?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      busy = false,
      disabled,
      children,
      type = 'button',
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || busy}
        aria-busy={busy || undefined}
        {...props}
      >
        {busy ? (
          <>
            <LoaderCircle className="size-[var(--sr-icon-sm)] animate-spin" aria-hidden strokeWidth={2} />
            {children}
          </>
        ) : (
          children
        )}
      </Comp>
    );
  },
);
Button.displayName = 'Button';

export { buttonVariants };
