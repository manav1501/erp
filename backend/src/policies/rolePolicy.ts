import type {
  AppModule,
  Capability,
  MembershipRole,
  MemberPermissionsSchema,
} from '@stockroom/contracts';
import type { z } from 'zod';

export type MemberPermissions = z.infer<typeof MemberPermissionsSchema>;

const ALL_MODULES: AppModule[] = [
  'dashboard',
  'products',
  'suppliers',
  'customers',
  'warehouses',
  'inventory',
  'movements',
  'purchaseOrders',
  'receipts',
  'salesOrders',
  'shipments',
  'transfers',
  'counts',
  'reports',
  'settings',
  'billing',
  'team',
];

const ALL_CAPABILITIES: Capability[] = [
  'read',
  'write',
  'archive',
  'issue',
  'receive',
  'confirm',
  'pick',
  'ship',
  'cancel',
  'closeRemainder',
  'dispatch',
  'transferReceive',
  'countDraft',
  'countReview',
  'countPost',
  'exportCsv',
  'manageTeam',
  'createWarehouse',
];

type RoleDefinition = {
  modules: AppModule[];
  capabilities: Capability[];
  warehouseScoped: boolean;
};

const MATRIX: Record<MembershipRole, RoleDefinition> = {
  owner: {
    modules: ALL_MODULES,
    capabilities: ALL_CAPABILITIES,
    warehouseScoped: false,
  },
  warehouseManager: {
    modules: [
      'dashboard',
      'products',
      'suppliers',
      'customers',
      'warehouses',
      'inventory',
      'movements',
      'transfers',
      'counts',
      'reports',
    ],
    capabilities: [
      'read',
      'write',
      'dispatch',
      'transferReceive',
      'countDraft',
      'countReview',
      'countPost',
    ],
    warehouseScoped: true,
  },
  warehouseOperator: {
    modules: [
      'dashboard',
      'products',
      'inventory',
      'movements',
      'receipts',
      'shipments',
      'salesOrders',
      'transfers',
      'counts',
      'warehouses',
    ],
    capabilities: ['read', 'receive', 'pick', 'ship', 'transferReceive', 'countDraft'],
    warehouseScoped: true,
  },
  purchasingCoordinator: {
    modules: [
      'dashboard',
      'products',
      'suppliers',
      'inventory',
      'purchaseOrders',
      'receipts',
      'reports',
      'movements',
    ],
    capabilities: ['read', 'write', 'archive', 'issue', 'cancel', 'closeRemainder'],
    warehouseScoped: false,
  },
  salesCoordinator: {
    modules: [
      'dashboard',
      'products',
      'customers',
      'inventory',
      'salesOrders',
      'shipments',
      'reports',
      'movements',
    ],
    capabilities: ['read', 'write', 'archive', 'confirm', 'cancel'],
    warehouseScoped: false,
  },
  auditor: {
    modules: [
      'dashboard',
      'products',
      'suppliers',
      'customers',
      'warehouses',
      'inventory',
      'movements',
      'purchaseOrders',
      'receipts',
      'salesOrders',
      'shipments',
      'transfers',
      'counts',
      'reports',
    ],
    capabilities: ['read', 'exportCsv'],
    warehouseScoped: false,
  },
};

/** Module write actions that require the listed capability in addition to module access. */
const ACTION_CAPABILITY: Partial<Record<string, Capability>> = {
  'products.write': 'write',
  'products.archive': 'archive',
  'suppliers.write': 'write',
  'suppliers.archive': 'archive',
  'customers.write': 'write',
  'customers.archive': 'archive',
  'warehouses.write': 'write',
  'warehouses.create': 'createWarehouse',
  'purchaseOrders.write': 'write',
  'purchaseOrders.issue': 'issue',
  'purchaseOrders.cancel': 'cancel',
  'purchaseOrders.closeRemainder': 'closeRemainder',
  'receipts.receive': 'receive',
  'salesOrders.write': 'write',
  'salesOrders.confirm': 'confirm',
  'salesOrders.cancel': 'cancel',
  'shipments.pick': 'pick',
  'shipments.ship': 'ship',
  'transfers.write': 'write',
  'transfers.dispatch': 'dispatch',
  'transfers.receive': 'transferReceive',
  'counts.draft': 'countDraft',
  'counts.review': 'countReview',
  'counts.post': 'countPost',
  'reports.exportCsv': 'exportCsv',
  'settings.write': 'write',
  'billing.write': 'write',
  'team.manage': 'manageTeam',
};

export function permissionsFor(
  role: MembershipRole,
  assignedWarehouseIds: string[] = [],
): MemberPermissions {
  const definition = MATRIX[role];
  return {
    modules: definition.modules,
    capabilities: definition.capabilities,
    warehouseScoped: definition.warehouseScoped,
    assignedWarehouseIds: definition.warehouseScoped ? assignedWarehouseIds : [],
  };
}

export function canAccessModule(role: MembershipRole, module: AppModule): boolean {
  return MATRIX[role].modules.includes(module);
}

export function hasCapability(role: MembershipRole, capability: Capability): boolean {
  return MATRIX[role].capabilities.includes(capability);
}

export function canPerform(
  role: MembershipRole,
  module: AppModule,
  action: Capability | 'read' = 'read',
): boolean {
  if (!canAccessModule(role, module)) return false;
  if (action === 'read') return true;
  return hasCapability(role, action);
}

export function requireAction(
  role: MembershipRole,
  actionKey: keyof typeof ACTION_CAPABILITY | string,
): boolean {
  const capability = ACTION_CAPABILITY[actionKey];
  if (!capability) return role === 'owner';
  const module = actionKey.split('.')[0] as AppModule;
  return canPerform(role, module, capability);
}

export function isWarehouseScoped(role: MembershipRole): boolean {
  return MATRIX[role].warehouseScoped;
}

export function warehouseAllowed(
  role: MembershipRole,
  assignedWarehouseIds: string[],
  warehouseId: string | null | undefined,
): boolean {
  if (!isWarehouseScoped(role)) return true;
  if (!warehouseId) return false;
  return assignedWarehouseIds.includes(warehouseId);
}

export function actorKindFor(role: MembershipRole): MembershipRole {
  return role;
}
