import { z } from 'zod';
import { IdSchema } from './common/scalars.js';

export const MembershipRoleSchema = z.enum([
  'owner',
  'warehouseManager',
  'warehouseOperator',
  'purchasingCoordinator',
  'salesCoordinator',
  'auditor',
]);
export type MembershipRole = z.infer<typeof MembershipRoleSchema>;

export const ROLE_LABELS: Record<MembershipRole, string> = {
  owner: 'Owner / Admin',
  warehouseManager: 'Warehouse Manager',
  warehouseOperator: 'Warehouse Operator',
  purchasingCoordinator: 'Purchasing Coordinator',
  salesCoordinator: 'Sales Coordinator',
  auditor: 'Read-only Auditor',
};

export const AppModuleSchema = z.enum([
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
]);
export type AppModule = z.infer<typeof AppModuleSchema>;

export const CapabilitySchema = z.enum([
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
]);
export type Capability = z.infer<typeof CapabilitySchema>;

export const RoleDirectoryEntrySchema = z.strictObject({
  role: MembershipRoleSchema,
  label: z.string().min(1).max(80),
  email: z.string().email().max(254),
  password: z.string().min(1).max(128),
  blurb: z.string().min(1).max(240),
});
export const RoleDirectorySchema = z.array(RoleDirectoryEntrySchema).max(12);

export const MemberPermissionsSchema = z.strictObject({
  modules: z.array(AppModuleSchema),
  capabilities: z.array(CapabilitySchema),
  warehouseScoped: z.boolean(),
  assignedWarehouseIds: z.array(IdSchema),
});
