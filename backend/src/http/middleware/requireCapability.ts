import type { MembershipRole, AppModule, Capability } from '@stockroom/contracts';
import { ApiProblem } from '../apiResponse.js';
import { canAccessModule, canPerform, warehouseAllowed } from '../../policies/rolePolicy.js';
import type { Owner } from '../../modules/auth/ownerRepository.js';

export function roleForbidden(detail = 'Your role cannot perform this action.'): never {
  throw new ApiProblem(403, 'ROLE_FORBIDDEN', detail);
}

export function requireModule(owner: Owner, module: AppModule): void {
  if (!canAccessModule(owner.membership.role, module)) roleForbidden();
}

export function requireCapability(
  owner: Owner,
  module: AppModule,
  action: Capability | 'read' = 'read',
): void {
  if (!canPerform(owner.membership.role, module, action)) roleForbidden();
}

export function requireWarehouseScope(owner: Owner, warehouseId: string | null | undefined): void {
  const assigned = (owner.membership.assignedWarehouseIds ?? []).map((id) => id.toHexString());
  if (!warehouseAllowed(owner.membership.role, assigned, warehouseId)) {
    roleForbidden('This warehouse is outside your assigned scope.');
  }
}

export function memberRole(owner: Owner): MembershipRole {
  return owner.membership.role;
}
