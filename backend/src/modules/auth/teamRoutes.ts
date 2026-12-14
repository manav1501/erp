import {
  ExpectedSchema,
  IdSchema,
  MembershipRoleSchema,
  ROLE_LABELS,
} from '@stockroom/contracts';
import type { RequestHandler, Router } from 'express';
import { ObjectId } from 'mongodb';
import { z } from 'zod';
import { ApiProblem, input, methods, success } from '../../http/apiResponse.js';
import { requireCapability } from '../../http/middleware/requireCapability.js';
import type { AccessDependencies, mountAccessRoutes } from './accessRoutes.js';
import { ownerCollections } from './ownerRepository.js';
import { updateMemberWarehouseAssignments } from './provisionRoleUsers.js';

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
const AssignmentPatchSchema = z.strictObject({
  expectedRevision: ExpectedSchema.shape.expectedRevision,
  assignedWarehouseIds: z.array(IdSchema).max(16),
});

export function mountTeamRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const list: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireCapability(current.owner, 'team', 'manageTeam');
    const { users } = ownerCollections(deps.db);
    const rows = await users
      .find(
        { workspaceId: deps.binding.workspaceId },
        { projection: { passwordHash: 0 }, sort: { 'membership.role': 1, name: 1 } },
      )
      .toArray();
    success(
      res,
      TeamListSchema,
      rows.map((row) => ({
        id: row._id.toHexString(),
        name: row.name,
        email: row.email,
        role: row.membership.role,
        label: ROLE_LABELS[row.membership.role],
        status: row.status,
        membershipStatus: row.membership.status,
        assignedWarehouseIds: (row.membership.assignedWarehouseIds ?? []).map((id) =>
          id.toHexString(),
        ),
      })),
    );
  };

  methods(router, '/team', { GET: list, HEAD: list });
  methods(router, '/team/:userId/warehouses', {
    PATCH: async (req, res) => {
      const current = await access.privateRequest(req, res, true);
      requireCapability(current.owner, 'team', 'manageTeam');
      const raw = req.params.userId;
      if (typeof raw !== 'string' || !/^[0-9a-f]{24}$/.test(raw)) {
        throw new ApiProblem(404, 'NOT_FOUND', 'The team member was not found.');
      }
      const patch = input(req, AssignmentPatchSchema);
      await updateMemberWarehouseAssignments(
        deps.db,
        deps.binding.workspaceId,
        new ObjectId(raw),
        patch.assignedWarehouseIds.map((id) => new ObjectId(id)),
        {
          kind: current.owner.membership.role,
          userId: current.owner._id,
          displayName: current.owner.name,
        },
      );
      const { users } = ownerCollections(deps.db);
      const row = await users.findOne({
        _id: new ObjectId(raw),
        workspaceId: deps.binding.workspaceId,
      });
      if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The team member was not found.');
      success(res, TeamMemberSchema, {
        id: row._id.toHexString(),
        name: row.name,
        email: row.email,
        role: row.membership.role,
        label: ROLE_LABELS[row.membership.role],
        status: row.status,
        membershipStatus: row.membership.status,
        assignedWarehouseIds: (row.membership.assignedWarehouseIds ?? []).map((id) =>
          id.toHexString(),
        ),
      });
    },
  });
}
