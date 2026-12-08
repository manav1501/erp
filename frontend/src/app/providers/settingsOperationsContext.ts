import { createContext, useContext } from 'react';
import { queryOptions } from '@tanstack/react-query';
import type { FieldError, ProfilePatchSchema, WorkspacePatchSchema } from '@stockroom/contracts';
import type { z } from 'zod';
import type { OperationOutcome } from '../../components/feedback/OperationOutcomePanel';
import type { AccessProblem } from '../../lib/api/accessApi';
import type { Access, Me } from './AccessContext';

export type OwnerPatch = z.output<typeof ProfilePatchSchema>;
export type WorkspacePatch = z.output<typeof WorkspacePatchSchema>;
type PrivateApi = ReturnType<Access['privateApi']>;
export type WorkspaceResponse = NonNullable<Awaited<ReturnType<PrivateApi['workspace']>>>;
export type WorkspaceSettings = WorkspaceResponse['data'];

export type Attempt<T> =
  | Extract<OperationOutcome, { kind: 'submitting' | 'unknown' }>
  | (Extract<OperationOutcome, { kind: 'accepted' }> & { value: T })
  | {
      kind: 'rejected';
      message: string;
      fields: FieldError[];
      stale: boolean;
      problem: AccessProblem | undefined;
    };
export type Refresh = 'idle' | 'reading' | 'failed';

export type SettingsOperation<T, Body> = {
  attempt: Attempt<T> | undefined;
  refresh: Refresh;
  save: (body: Body) => Promise<void>;
  reload: () => Promise<T | undefined>;
};

export const SettingsContext = createContext<{
  owner: SettingsOperation<Me['owner'], OwnerPatch>;
  workspace: SettingsOperation<WorkspaceSettings, WorkspacePatch>;
} | null>(null);

export function useSettingsOperations() {
  const settings = useContext(SettingsContext);
  if (!settings) throw new Error('Settings operations provider is required');
  return settings;
}

export function settingsQueries(access: Access, me: Me) {
  const scope = ['v1', 'private', me.owner.id, me.workspace.id, access.epoch] as const;
  return {
    workspace: queryOptions({
      queryKey: [...scope, 'workspace'],
      queryFn: ({ signal }) => access.privateApi().workspace(signal),
    }),
    options: queryOptions({
      queryKey: [...scope, 'workspace-options'],
      queryFn: ({ signal }) => access.privateApi().options(signal),
    }),
  };
}
