import * as DialogPrimitive from '@radix-ui/react-dialog';
import { forwardRef, type ComponentPropsWithoutRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from './dialog';

/** Alert-style dialog reusing the Dialog primitive with tighter default copy spacing. */
export const AlertDialog = Dialog;
export const AlertDialogTrigger = DialogTrigger;
export const AlertDialogPortal = DialogPortal;
export const AlertDialogOverlay = DialogOverlay;
export const AlertDialogClose = DialogClose;

export const AlertDialogContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof DialogContent>
>(({ showClose = false, size = 'sm', ...props }, ref) => (
  <DialogContent ref={ref} showClose={showClose} size={size} {...props} />
));
AlertDialogContent.displayName = 'AlertDialogContent';

export const AlertDialogHeader = DialogHeader;
export const AlertDialogFooter = DialogFooter;
export const AlertDialogTitle = DialogTitle;
export const AlertDialogDescription = DialogDescription;

export const AlertDialogAction = forwardRef<
  HTMLButtonElement,
  HTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Close
    ref={ref}
    className={cn(
      'inline-flex min-h-[var(--sr-control-min-block)] items-center justify-center rounded-[var(--sr-radius-sm)] bg-[var(--sr-color-primary)] px-3 text-[var(--sr-color-on-primary)] hover:bg-[var(--sr-color-primary-hover)]',
      className,
    )}
    {...props}
  />
));
AlertDialogAction.displayName = 'AlertDialogAction';

export const AlertDialogCancel = forwardRef<
  HTMLButtonElement,
  HTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Close
    ref={ref}
    className={cn(
      'inline-flex min-h-[var(--sr-control-min-block)] items-center justify-center rounded-[var(--sr-radius-sm)] border border-[var(--sr-color-border-control)] bg-[var(--sr-color-surface)] px-3 hover:bg-[var(--sr-color-surface-muted)]',
      className,
    )}
    {...props}
  />
));
AlertDialogCancel.displayName = 'AlertDialogCancel';
