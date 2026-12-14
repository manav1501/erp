import { z } from 'zod';
import { ProductLabelSchema } from './common/master.js';
import { CurrencySchema, CountryCodeSchema } from './common/currency.js';
import { ObservationSchema } from './common/pagination.js';
import { ProblemDetailsSchema } from './common/errors.js';
import {
  CountSchema,
  IdSchema,
  InstantSchema,
  KeySchema,
  QtySchema,
  RevSchema,
} from './common/scalars.js';
import {
  MemberPermissionsSchema,
  MembershipRoleSchema,
  RoleDirectorySchema,
} from './roles.js';

function text(max: number) {
  return z.string().refine((value) => {
    const length = [...value].length;
    return length >= 1 && length <= max && !/[\p{Cc}\p{Cs}\u2028\u2029]/u.test(value);
  });
}

export const NameInputSchema = z
  .string()
  .transform((value) => value.trim().normalize('NFC'))
  .pipe(text(120));
export const LoginEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(
    z
      .string()
      .max(254)
      .regex(/^[\x21-\x7e]+$/)
      .pipe(z.email()),
  );
const password = z
  .string()
  .refine(
    (value) =>
      !/\p{Cs}/u.test(value) &&
      [...value].length <= 128 &&
      new TextEncoder().encode(value).length <= 512,
  );
export const LoginInputSchema = z.strictObject({
  email: LoginEmailSchema,
  password: password.min(1),
});
export const ProvisionPasswordSchema = password.refine((value) => [...value].length >= 15);
export const CsrfTokenSchema = z.string().regex(/^[A-Za-z0-9_-]{42}[AEIMQUYcgkosw048]$/);
export const BootstrapSchema = z.strictObject({
  csrfToken: CsrfTokenSchema,
  sessionKind: z.enum(['anonymous', 'authenticated']),
  expiresAt: InstantSchema,
});
export const OwnerProfileSchema = z.strictObject({
  id: IdSchema,
  name: text(120),
  email: z.email(),
  role: MembershipRoleSchema,
  status: z.literal('active'),
  membershipStatus: z.literal('active'),
  revision: RevSchema,
  permissions: MemberPermissionsSchema,
});
export { RoleDirectorySchema };
export const PlanSchema = z.enum(['starter', 'pro']);
export const WorkspaceContextSchema = z.strictObject({
  id: IdSchema,
  name: text(120),
  timezone: text(100),
  currency: CurrencySchema,
  plan: PlanSchema,
  subscriptionMode: z.literal('simulated'),
  status: z.literal('active'),
  revision: RevSchema,
  planRevision: RevSchema,
  currencyLocked: z.boolean(),
});
export const MeSchema = z.strictObject({
  mode: z.literal('private'),
  owner: OwnerProfileSchema,
  workspace: WorkspaceContextSchema,
  sessionExpiresAt: InstantSchema,
});
export const LoginResultSchema = z.strictObject({
  context: MeSchema,
  csrfToken: CsrfTokenSchema,
  expiresAt: InstantSchema,
});
export const ProfilePatchSchema = z.strictObject({
  expectedRevision: RevSchema,
  name: NameInputSchema,
});
export const WorkspacePatchSchema = z
  .strictObject({
    expectedRevision: RevSchema,
    name: NameInputSchema.optional(),
    timezone: text(100).optional(),
    currency: CurrencySchema.optional(),
  })
  .refine(
    ({ name, timezone, currency }) =>
      name !== undefined || timezone !== undefined || currency !== undefined,
  );
export const PlanInputSchema = z.strictObject({ expectedRevision: RevSchema, plan: PlanSchema });
export const WorkspaceOptionsSchema = z.strictObject({
  currencies: z.array(CurrencySchema).length(9),
  countries: z.array(CountryCodeSchema).length(10),
  timezones: z.array(text(100)).min(1).max(1024),
});
export const TargetRefSchema = z.strictObject({
  kind: z.enum([
    'owner',
    'workspace',
    'product',
    'supplier',
    'customer',
    'warehouse',
    'bin',
    'purchaseOrder',
    'receipt',
    'salesOrder',
    'shipment',
    'transfer',
    'stockCount',
  ]),
  id: IdSchema,
  reference: text(160),
  parentId: IdSchema.nullable(),
});
export const BlockerGroupSchema = z.strictObject({
  category: z.enum([
    'stock',
    'reservations',
    'openPurchaseOrders',
    'openSalesOrders',
    'unfinishedTransfers',
    'openCounts',
    'activeBins',
    'activeWarehouseCount',
    'monetaryProducts',
    'monetaryOrders',
  ]),
  count: CountSchema,
  examples: z.array(TargetRefSchema).max(25),
  truncated: z.boolean(),
});
export const ActorProjectionSchema = z.strictObject({
  kind: z.enum([
    'owner',
    'warehouseManager',
    'warehouseOperator',
    'purchasingCoordinator',
    'salesCoordinator',
    'auditor',
    'operator',
    'seed',
  ]),
  displayName: text(120),
});
export const CurrencyLockProjectionSchema = z.strictObject({
  source: z.strictObject({
    type: z.enum([
      'opening',
      'purchaseOrder',
      'receipt',
      'salesOrder',
      'shipment',
      'transfer',
      'stockCount',
    ]),
    id: IdSchema,
    reference: text(27),
  }),
  at: InstantSchema,
  actor: ActorProjectionSchema,
});
const blockerGroups = z
  .array(BlockerGroupSchema)
  .max(10)
  .refine(
    (groups) =>
      new Set(groups.map((group) => group.category)).size === groups.length &&
      groups.reduce((count, group) => count + group.examples.length, 0) <= 25,
  );
export const AccessProblemSchema = ProblemDetailsSchema.extend({
  context: z
    .discriminatedUnion('kind', [
      z.strictObject({
        kind: z.literal('shortages'),
        lines: z
          .array(
            z.strictObject({
              lineId: IdSchema,
              product: ProductLabelSchema,
              requested: QtySchema,
              available: QtySchema,
              shortage: QtySchema,
            }),
          )
          .min(1)
          .max(100),
      }),
      z.strictObject({
        kind: z.literal('receipt'),
        purchaseOrderId: IdSchema,
        lines: z
          .array(
            z.strictObject({
              purchaseOrderLineId: IdSchema,
              remaining: QtySchema,
              requested: QtySchema,
            }),
          )
          .min(1)
          .max(100),
      }),
      z.strictObject({
        kind: z.literal('count'),
        countId: IdSchema,
        snapshotGeneration: RevSchema,
        lines: z
          .array(
            z.strictObject({
              lineId: IdSchema,
              productId: IdSchema,
              stale: z.boolean(),
              counted: QtySchema.nullable(),
              reserved: QtySchema,
            }),
          )
          .min(1)
          .max(100),
        blockingOrderCount: CountSchema,
        blockingOrders: z.array(TargetRefSchema).max(25),
        truncated: z.boolean(),
      }),
      z.strictObject({
        kind: z.literal('revision'),
        target: TargetRefSchema,
        expectedRevision: RevSchema,
        currentRevision: RevSchema,
      }),
      z.strictObject({ kind: z.literal('retry'), retryAfterSeconds: CountSchema.min(1) }),
      z.strictObject({
        kind: z.literal('limit'),
        limit: z.union([z.literal(10000), z.literal(10485760)]),
        unit: z.enum(['rows', 'bytes']),
      }),
      z.strictObject({
        kind: z.literal('blockers'),
        target: TargetRefSchema.nullable(),
        groups: blockerGroups,
      }),
      z.strictObject({
        kind: z.literal('currency'),
        currency: CurrencySchema,
        lock: CurrencyLockProjectionSchema.nullable(),
        blockers: blockerGroups,
      }),
      z.strictObject({
        kind: z.literal('plan'),
        plan: PlanSchema,
        activeWarehouses: CountSchema,
        warehouseLimit: z.union([z.literal(1), z.literal(3)]),
        requiredPlan: z.literal('pro').nullable(),
      }),
      z.strictObject({
        kind: z.literal('duplicate'),
        target: TargetRefSchema,
      }),
      z.strictObject({
        kind: z.literal('state'),
        target: TargetRefSchema,
        currentStatus: z.string().min(1),
        allowedActions: z.array(z.string()),
      }),
    ])
    .nullable(),
});
export const WorkspaceSettingsSchema = WorkspaceContextSchema.extend({
  currencyEligibility: z.strictObject({
    editable: z.boolean(),
    lock: CurrencyLockProjectionSchema.nullable(),
    blockers: blockerGroups,
  }),
});
export const BillingSchema = z.strictObject({
  plan: PlanSchema,
  subscriptionMode: z.literal('simulated'),
  planRevision: RevSchema,
  lastPlanChange: z
    .strictObject({
      from: PlanSchema,
      to: PlanSchema,
      at: InstantSchema,
      actor: ActorProjectionSchema,
      planRevision: RevSchema,
    })
    .nullable(),
  ownerSeats: z.literal(1),
  activeWarehouses: CountSchema,
  warehouseLimit: z.union([z.literal(1), z.literal(3)]),
  unfinishedTransfers: z.strictObject({
    draft: CountSchema,
    inTransit: CountSchema,
    total: CountSchema,
  }),
  catalog: z.tuple([
    z.strictObject({
      plan: z.literal('starter'),
      monthlyMinor: z.literal(0),
      currency: z.literal('USD'),
      ownerSeats: z.literal(1),
      warehouseLimit: z.literal(1),
      transfers: z.literal(false),
      csv: z.literal(false),
    }),
    z.strictObject({
      plan: z.literal('pro'),
      monthlyMinor: z.literal(2900),
      currency: z.literal('USD'),
      ownerSeats: z.literal(1),
      warehouseLimit: z.literal(3),
      transfers: z.literal(true),
      csv: z.literal(true),
    }),
  ]),
  downgrade: z.strictObject({
    state: z.enum(['notApplicable', 'eligible', 'blocked']),
    blockers: blockerGroups,
  }),
});

export function accessSuccessSchema<T extends z.ZodType>(data: T) {
  return z.strictObject({
    data,
    meta: z.strictObject({
      requestId: KeySchema,
      applied: z.strictObject({}),
      page: z.null(),
      observation: ObservationSchema.nullable(),
      replayed: z.null(),
      changed: z.boolean().nullable(),
      assignments: z.tuple([]),
      summary: z.null(),
    }),
  });
}
