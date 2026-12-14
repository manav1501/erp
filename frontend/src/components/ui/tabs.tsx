import * as TabsPrimitive from '@radix-ui/react-tabs';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cn } from '../../lib/utils';

export const Tabs = TabsPrimitive.Root;

export const TabsList = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      'inline-flex h-11 items-center justify-center gap-1 rounded-[var(--sr-radius-md)] bg-[var(--sr-color-surface-muted)] p-1 text-[var(--sr-color-foreground-muted)]',
      className,
    )}
    {...props}
  />
));
TabsList.displayName = 'TabsList';

export const TabsTrigger = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      'inline-flex min-h-9 items-center justify-center whitespace-nowrap rounded-[var(--sr-radius-sm)] px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline focus-visible:outline-[length:var(--sr-focus-width)] focus-visible:outline-offset-[var(--sr-focus-offset)] focus-visible:outline-[var(--sr-color-focus)] disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-[var(--sr-color-surface)] data-[state=active]:text-[var(--sr-color-foreground)] data-[state=active]:shadow-[var(--sr-shadow-sm)]',
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = 'TabsTrigger';

export const TabsContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'mt-4 focus-visible:outline focus-visible:outline-[length:var(--sr-focus-width)] focus-visible:outline-offset-[var(--sr-focus-offset)] focus-visible:outline-[var(--sr-color-focus)]',
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = 'TabsContent';
