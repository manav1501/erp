import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { forwardRef, type ComponentPropsWithoutRef, type HTMLAttributes } from 'react';
import { useThemePortalContainer } from '../providers/ThemeProvider';
import { cn } from '../../lib/utils';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;

export const DialogOverlay = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-[var(--sr-z-backdrop)] bg-[var(--sr-color-overlay)] sr-dialog-enter',
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = 'DialogOverlay';

export const DialogContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    size?: 'sm' | 'md' | 'lg';
    showClose?: boolean;
  }
>(({ className, children, size = 'sm', showClose = true, ...props }, ref) => {
  const portalContainer = useThemePortalContainer();
  const maxWidth =
    size === 'lg'
      ? 'var(--sr-layout-dialog-lg)'
      : size === 'md'
        ? 'var(--sr-layout-dialog-md)'
        : 'var(--sr-layout-dialog-sm)';
  return (
    <DialogPortal container={portalContainer ?? undefined}>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          'fixed left-1/2 top-1/2 z-[var(--sr-z-dialog)] grid w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] -translate-x-1/2 -translate-y-1/2 gap-[var(--sr-space-4)] overflow-auto rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-control)] bg-[var(--sr-color-surface-raised)] p-[var(--sr-space-4)] text-[var(--sr-color-foreground)] shadow-[var(--sr-shadow-lg)] sr-dialog-enter focus:outline-none',
          className,
        )}
        style={{ maxWidth }}
        {...props}
      >
        {children}
        {showClose && (
          <DialogPrimitive.Close
            className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-[var(--sr-radius-sm)] text-[var(--sr-color-foreground-muted)] hover:bg-[var(--sr-color-surface-muted)] focus-visible:outline focus-visible:outline-[length:var(--sr-focus-width)] focus-visible:outline-offset-[var(--sr-focus-offset)] focus-visible:outline-[var(--sr-color-focus)]"
            aria-label="Close"
          >
            <X className="size-[var(--sr-icon-md)]" strokeWidth={2} aria-hidden />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
});
DialogContent.displayName = 'DialogContent';

export function DialogHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('grid gap-1.5 pr-8', className)} {...props} />;
}

export function DialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex flex-wrap items-center justify-end gap-2', className)} {...props} />
  );
}

export const DialogTitle = forwardRef<
  HTMLHeadingElement,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      'text-[length:var(--sr-type-section-size)] font-semibold tracking-[var(--sr-tracking-heading)]',
      className,
    )}
    {...props}
  />
));
DialogTitle.displayName = 'DialogTitle';

export const DialogDescription = forwardRef<
  HTMLParagraphElement,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn(
      'text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]',
      className,
    )}
    {...props}
  />
));
DialogDescription.displayName = 'DialogDescription';
