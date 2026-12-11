import { createContext } from 'react';
export type Attempt = {
  kind: 'submitting' | 'accepted' | 'unknown' | 'rejected';
  label: string;
  path: string;
  message: string;
  reviewed: boolean;
  refreshFailed?: boolean;
  planIntent?: { plan: 'starter' | 'pro'; expectedRevision: string };
};
type Operations = {
  attempts: Map<string, Attempt>;
  current: Map<string, Attempt>;
  record: (key: string, attempt: Attempt) => void;
};
export const MasterOperationsContext = createContext<Operations | null>(null);
