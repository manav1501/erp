import type { ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './dialog';

type Props = {
  open: boolean;
  title: string;
  description: string;
  onOpenChange: (open: boolean) => void;
  returnFocus: () => HTMLElement | null;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
};

/** Stockroom review/confirm dialog — keeps the existing call-site contract. */
export function ReviewDialog({
  open,
  title,
  description,
  onOpenChange,
  returnFocus,
  children,
  size = 'sm',
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        size={size}
        showClose={false}
        onInteractOutside={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => {
          const target = returnFocus();
          if (target?.isConnected) {
            event.preventDefault();
            target.focus();
          }
        }}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="grid min-w-0 gap-3 text-left">{children}</div>
      </DialogContent>
    </Dialog>
  );
}
