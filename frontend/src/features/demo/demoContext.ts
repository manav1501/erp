import { createContext, useContext } from 'react';
import type { z } from 'zod';
import type { DemoContextSchema } from '@stockroom/contracts';
export type DemoAccess = {
  context: z.output<typeof DemoContextSchema>;
  scope: string;
  read: <T extends z.ZodType>(
    path: string,
    schema: T,
    signal?: AbortSignal,
  ) => Promise<z.output<T>>;
};
export const DemoContext = createContext<DemoAccess | null>(null);
export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error('Demo context required');
  return value;
}
