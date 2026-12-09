import { useRef } from 'react';
import { useBlocker } from 'react-router-dom';
import { ReviewDialog } from '../ui/ReviewDialog';

export function RouteLeaveGuard({ dirty }: { dirty: () => boolean }) {
  const focused = useRef<HTMLElement | null>(null);
  const blocker = useBlocker(({ currentLocation, nextLocation }) => {
    if (!dirty() || currentLocation.key === nextLocation.key) return false;
    focused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    return true;
  });
  return (
    <ReviewDialog
      open={blocker.state === 'blocked'}
      title="Leave without saving?"
      description="Your unsaved changes will be discarded."
      returnFocus={() => {
        const target = focused.current;
        focused.current = null;
        return target;
      }}
      onOpenChange={(open) => {
        if (!open && blocker.state === 'blocked') {
          blocker.reset();
        }
      }}
    >
      <button
        type="button"
        onClick={() => {
          if (blocker.state === 'blocked') blocker.reset();
        }}
      >
        Stay
      </button>
      <button
        type="button"
        onClick={() => {
          if (blocker.state === 'blocked') blocker.proceed();
        }}
      >
        Leave
      </button>
    </ReviewDialog>
  );
}
