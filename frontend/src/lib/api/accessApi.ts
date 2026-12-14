import {
  accessSuccessSchema,
  BootstrapSchema,
  LoginResultSchema,
  MeSchema,
  OwnerProfileSchema,
  RoleDirectorySchema,
  WorkspaceOptionsSchema,
  WorkspaceSettingsSchema,
} from '@stockroom/contracts';
import type { z } from 'zod';

export { DeliveryUnknown, RequestProblem } from './transport';
export type { AccessProblem } from './transport';
import { requestJson, type RequestOptions, type RequestScope } from './transport';
type PrivateAccess = RequestScope;
function fetchAccess<T extends z.ZodType>(
  path: string,
  schema: T,
  options: RequestOptions & { logout?: boolean } = {},
) {
  return requestJson(path, accessSuccessSchema(schema), {
    ...options,
    noContent: options.logout === true,
  });
}

export function fetchRoleDirectory(signal?: AbortSignal) {
  return requestJson('/auth/role-directory', accessSuccessSchema(RoleDirectorySchema), {
    ...(signal ? { signal } : {}),
  }).then((response) => response.data);
}

export const accessApi = {
  bootstrap: (signal?: AbortSignal) =>
    fetchAccess('/auth/csrf', BootstrapSchema, signal ? { signal } : {}),
  me: (signal?: AbortSignal) => fetchAccess('/me', MeSchema, signal ? { signal } : {}),
  login: (body: { email: string; password: string }, token: string) =>
    fetchAccess('/auth/login', LoginResultSchema, { write: { method: 'POST', body, token } }),
  logout: (token: string) =>
    fetchAccess('/auth/logout', MeSchema, {
      logout: true,
      write: { method: 'POST', body: {}, token },
    }),
};

export function privateAccessApi(scope: PrivateAccess) {
  const read = (signal?: AbortSignal) => (signal ? { scope, signal } : { scope });
  return {
    bootstrap: () => fetchAccess('/auth/csrf', BootstrapSchema, { scope }),
    me: (signal?: AbortSignal) => fetchAccess('/me', MeSchema, read(signal)),
    workspace: (signal?: AbortSignal) =>
      fetchAccess('/workspace', WorkspaceSettingsSchema, read(signal)),
    options: (signal?: AbortSignal) =>
      fetchAccess('/workspace/options', WorkspaceOptionsSchema, read(signal)),
    saveOwner: (body: unknown, token: string) =>
      fetchAccess('/me', OwnerProfileSchema, { scope, write: { method: 'PATCH', body, token } }),
    saveWorkspace: (body: unknown, token: string) =>
      fetchAccess('/workspace', WorkspaceSettingsSchema, {
        scope,
        write: { method: 'PATCH', body, token },
      }),
  };
}
