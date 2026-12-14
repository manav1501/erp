import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { useThemePortalContainer } from '../providers/ThemeProvider';
import { cn } from '../../lib/utils';

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export const TooltipContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => {
  const portalContainer = useThemePortalContainer();
  return (
    <TooltipPrimitive.Portal container={portalContainer ?? undefined}>
      <TooltipPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn(
          'z-[var(--sr-z-tooltip)] max-w-xs overflow-hidden rounded-[var(--sr-radius-sm)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-foreground)] px-2.5 py-1.5 text-xs text-[var(--sr-color-on-primary)] shadow-[var(--sr-shadow-md)] sr-dialog-enter',
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
});
TooltipContent.displayName = 'TooltipContent';
