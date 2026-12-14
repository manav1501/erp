import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] text-[var(--sr-color-foreground)] shadow-[var(--sr-shadow-sm)] sr-lift',
        className,
      )}
      {...props}
    />
  ),
);
Card.displayName = 'Card';

export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col gap-1.5 p-[var(--sr-space-4)] md:p-[var(--sr-space-6)] pb-0 md:pb-0',
        className,
      )}
      {...props}
    />
  ),
);
CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h2
      ref={ref}
      className={cn(
        'text-[length:var(--sr-type-section-size)] leading-[var(--sr-type-section-leading)] font-semibold tracking-[var(--sr-tracking-heading)]',
        className,
      )}
      {...props}
    />
  ),
);
CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(
        'text-[length:var(--sr-type-small-size)] leading-[var(--sr-type-small-leading)] text-[var(--sr-color-foreground-muted)]',
        className,
      )}
      {...props}
    />
  ),
);
CardDescription.displayName = 'CardDescription';

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('p-[var(--sr-space-4)] md:p-[var(--sr-space-6)]', className)}
      {...props}
    />
  ),
);
CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-wrap items-center gap-2 p-[var(--sr-space-4)] md:p-[var(--sr-space-6)] pt-0 md:pt-0',
        className,
      )}
      {...props}
    />
  ),
);
CardFooter.displayName = 'CardFooter';

type SectionCardProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  as?: 'section' | 'article' | 'div';
};

export function SectionCard({
  title,
  description,
  actions,
  children,
  className,
  as: Comp = 'section',
  ...props
}: SectionCardProps) {
  return (
    <Comp
      className={cn(
        'rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] shadow-[var(--sr-shadow-sm)] sr-lift sr-enter',
        className,
      )}
      {...props}
    >
      {(title || description || actions) && (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--sr-color-border-subtle)] p-[var(--sr-space-4)] md:p-[var(--sr-space-6)]">
          <div className="min-w-0 grid gap-1">
            {title && (
              <div className="text-[length:var(--sr-type-section-size)] font-semibold tracking-[var(--sr-tracking-heading)]">
                {title}
              </div>
            )}
            {description && (
              <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                {description}
              </p>
            )}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className="p-[var(--sr-space-4)] md:p-[var(--sr-space-6)]">{children}</div>
    </Comp>
  );
}
