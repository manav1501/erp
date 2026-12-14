import {
  defineCollection,
  enumeration,
  eq,
  index,
  mutable,
  object,
  revision,
  text,
} from '../../../infrastructure/database/definitions.js';

export const userDefinition = defineCollection(
  'users',
  {
    ...mutable,
    seed: { bsonType: 'null' },
    name: text(120),
    email: text(254),
    emailKey: text(254),
    passwordHash: text(512, '^\\$argon2id\\$'),
    status: enumeration('active', 'disabled'),
    membership: object({
      role: enumeration(
        'owner',
        'warehouseManager',
        'warehouseOperator',
        'purchasingCoordinator',
        'salesCoordinator',
        'auditor',
      ),
      status: enumeration('active', 'disabled'),
      assignedWarehouseIds: {
        bsonType: 'array',
        items: { bsonType: 'objectId' },
        maxItems: 16,
      },
    }),
    authVersion: revision,
    eligibilityRevision: revision,
  },
  [eq('$email', '$emailKey')],
  [
    index('uq_users_email', { emailKey: 1 }, true),
    index('uq_users_workspace_owner', { workspaceId: 1 }, true, {
      'membership.role': 'owner',
    }),
    index('ix_users_workspace', { workspaceId: 1 }, false),
  ],
);
