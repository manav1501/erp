import {
  actor,
  currency,
  date,
  defineCollection,
  enumeration,
  eq,
  mutable,
  ne,
  nullable,
  object,
  oid,
  revision,
  text,
  when,
} from '../../../infrastructure/database/definitions.js';
import { source, sourceIdentity } from '../../inventory/models/databaseSnapshots.js';

const { workspaceId: _scope, ...root } = mutable;
void _scope;
export const workspaceDefinition = defineCollection(
  'workspaces',
  {
    ...root,
    kind: enumeration('private', 'demo'),
    status: enumeration('active', 'disabled'),
    name: text(120),
    timezone: text(100),
    currency,
    plan: enumeration('starter', 'pro'),
    subscriptionMode: enumeration('simulated'),
    planRevision: revision,
    lastPlanChange: nullable(
      object({
        from: enumeration('starter', 'pro'),
        to: enumeration('starter', 'pro'),
        at: date,
        actor,
        planRevision: revision,
      }),
    ),
    currencyLock: nullable(object({ source, operationId: oid, at: date, actor })),
    eligibilityRevision: revision,
    planControlRevision: revision,
    currencyControlRevision: revision,
  },
  [
    when(ne('$currencyLock', null), sourceIdentity('$currencyLock.source')),
    when(ne('$lastPlanChange', null), {
      $and: [
        ne('$lastPlanChange.from', '$lastPlanChange.to'),
        eq('$lastPlanChange.to', '$plan'),
        eq('$lastPlanChange.planRevision', '$planRevision'),
      ],
    }),
  ],
);
