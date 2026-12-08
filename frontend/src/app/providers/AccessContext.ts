import { createContext, useContext } from 'react';
import type { MeSchema } from '@stockroom/contracts';
import type { z } from 'zod';
import type { privateAccessApi } from '../../lib/api/accessApi';

export type Me = z.infer<typeof MeSchema>;
export type Access = {
  phase: 'checking' | 'anonymous' | 'private' | 'unavailable' | 'signing-out' | 'signout-pending';
  me: Me | null;
  epoch: number;
  retry: () => Promise<void>;
  enter: () => Promise<void>;
  login: (input: { email: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
  token: () => Promise<string>;
  clearToken: (epoch: number) => void;
  privateApi: () => ReturnType<typeof privateAccessApi>;
  current: (epoch: number) => boolean;
  updateMe: (update: (me: Me) => Me, epoch: number) => void;
};

export const AccessContext = createContext<Access | null>(null);
export function useAccess(): Access {
  const value = useContext(AccessContext);
  if (!value) throw new Error('Access provider is required');
  return value;
}
