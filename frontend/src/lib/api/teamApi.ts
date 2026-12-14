import {
  accessSuccessSchema,
  ExpectedSchema,
  IdSchema,
  MembershipRoleSchema,
} from '@stockroom/contracts';
import { z } from 'zod';
import { requestJson, type RequestScope } from './transport';

const TeamMemberSchema = z.strictObject({
  id: IdSchema,
  name: z.string().min(1).max(120),
  email: z.string().email(),
  role: MembershipRoleSchema,
  label: z.string().min(1).max(80),
  status: z.enum(['active', 'disabled']),
  membershipStatus: z.enum(['active', 'disabled']),
  assignedWarehouseIds: z.array(IdSchema),
});

const TeamListSchema = z.array(TeamMemberSchema);

const AssignmentPatchSchema = ExpectedSchema.extend({
  assignedWarehouseIds: z.array(IdSchema).max(16),
});

export type TeamMember = z.infer<typeof TeamMemberSchema>;

function readOptions(scope: RequestScope, signal?: AbortSignal) {
  return signal ? { scope, signal } : { scope };
}

function write(
  scope: RequestScope,
  method: 'PATCH',
  body: unknown,
  token: string,
) {
  return { scope, write: { method, body, token } as const };
}

export function teamApi(scope: RequestScope) {
  const listSuccess = accessSuccessSchema(TeamListSchema);
  const memberSuccess = accessSuccessSchema(TeamMemberSchema);
  return {
    list: (signal?: AbortSignal) =>
      requestJson('/team', listSuccess, readOptions(scope, signal)).then((r) => r.data),
    updateWarehouses: (
      userId: string,
      body: z.infer<typeof AssignmentPatchSchema>,
      token: string,
    ) =>
      requestJson(
        `/team/${userId}/warehouses`,
        memberSuccess,
        write(scope, 'PATCH', body, token),
      ).then((r) => r.data),
  };
}

export { AssignmentPatchSchema };