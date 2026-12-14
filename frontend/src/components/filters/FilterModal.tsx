import type { ReactNode, RefObject } from 'react';
import { Button } from '../ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';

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
  /** Optional element to restore focus to when the dialog closes. */
  returnFocusRef?: RefObject<HTMLElement | null>;
};

/**
 * Draft filter dialog: edits stay local until Apply; Clear resets draft + applied via parent.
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
  returnFocusRef,
}: Props) {
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) {
          queueMicrotask(() => returnFocusRef?.current?.focus());
        }
      }}
    >
      <DialogContent size={size} aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">{children}</div>
        <DialogFooter className="justify-between sm:justify-between">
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
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
