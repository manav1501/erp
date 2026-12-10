import { ACTION_SOURCE_TYPES, type ActionInput, type PublicAction } from '@stockroom/contracts';
import { ObjectId } from 'mongodb';
import { requireTransferPlan } from '../billing/billingPolicy.js';
import { ApiProblem } from '../../http/apiResponse.js';
import {
  acquirePostingControls,
  type PostingAttempt,
  type PostingAuthority,
} from './postingAuthority.js';
import {
  executePosting,
  scopedActionSource,
  transitionPostingSource,
  type PostingAcceptance,
} from './postingCoordinator.js';
import type { FrozenPosting } from './postingIntent.js';
import type { StoredResult } from './postingModels.js';
import { lockPostingCurrency } from './openingService.js';

const families = {
  purchaseOrder: 'purchase_orders',
  salesOrder: 'sales_orders',
  transfer: 'transfers',
  stockCount: 'stock_counts',
} as const;
const controls = {
  'purchase.issue': { currency: true },
  'purchase.cancel': {},
  'purchase.close': {},
  'purchase.receive': {},
  'sales.confirm': { currency: true },
  'sales.pick': {},
  'sales.cancel': {},
  'sales.ship': {},
  'transfer.dispatch': { currency: true, plan: true },
  'transfer.receive': { plan: true },
  'transfer.cancel': { plan: true },
  'count.post': { currency: true },
} as const satisfies Record<PublicAction, { currency?: boolean; plan?: boolean }>;
const establishesLock = new Set<PublicAction>([
  'purchase.issue',
  'sales.confirm',
  'transfer.dispatch',
  'count.post',
]);
const requiresLock = new Set<PublicAction>(['purchase.receive', 'sales.ship', 'transfer.receive']);

/** A later domain owns its state machine, source-specific validation, and complete effects. */
export type SourcePostingOwner<A extends PublicAction, Prepared> = {
  action: A;
  allowedStates: readonly string[];
  prepare: (
    context: PostingAttempt,
    input: Readonly<ActionInput<A>>,
    frozen: FrozenPosting<A>,
  ) => Promise<Prepared>;
  apply: (
    context: PostingAttempt,
    input: Readonly<ActionInput<A>>,
    prepared: Prepared,
    frozen: FrozenPosting<A>,
  ) => Promise<{ changes: Record<string, unknown>; result: StoredResult }>;
};

/** Typed adapter, never an HTTP dispatcher or a substitute for P05–P09 source lifecycles. */
export function postSourceAction<A extends PublicAction, Prepared>(
  authority: PostingAuthority,
  frozen: FrozenPosting<A>,
  owner: SourcePostingOwner<A, Prepared>,
): Promise<PostingAcceptance> {
  return executePosting(authority, frozen, {
    action: owner.action,
    prepare: async (context, descriptor) => {
      await acquirePostingControls(context, controls[owner.action]);
      if (owner.action.startsWith('transfer.'))
        await requireTransferPlan(
          context.db,
          context.workspace,
          context.session,
          context.remaining,
        );
      if (requiresLock.has(owner.action) && !context.workspace.currencyLock)
        throw new ApiProblem(503, 'DATA_INTEGRITY', 'The predecessor currency lock is missing.');
      return owner.prepare(context, descriptor.input, descriptor);
    },
    apply: async (context, descriptor, prepared) => {
      const source = await scopedActionSource(context, descriptor.action, descriptor.sourceId);
      const effect = await owner.apply(context, descriptor.input, prepared, descriptor);
      // expectedRevision remains the original submitted revision through every whole-body retry.
      const input = descriptor.input as { expectedRevision: string; snapshotGeneration?: string };
      await transitionPostingSource(context, {
        family: families[ACTION_SOURCE_TYPES[descriptor.action]],
        id: new ObjectId(descriptor.sourceId),
        expectedRevision: input.expectedRevision,
        allowedStates: owner.allowedStates,
        changes: effect.changes,
        ...(input.snapshotGeneration ? { snapshotGeneration: input.snapshotGeneration } : {}),
      });
      if (
        effect.result.sourceRevision?.toBigInt() !== BigInt(input.expectedRevision) + 1n ||
        effect.result.sourceStatus !== effect.changes.status
      )
        throw new ApiProblem(
          503,
          'DATA_INTEGRITY',
          'The accepted source summary differs from its final transition.',
        );
      if (establishesLock.has(owner.action))
        await lockPostingCurrency(context, descriptor.operationId, source);
      return { source, result: effect.result, opening: null };
    },
  });
}

export type PurchasePostingOwner<
  A extends Extract<PublicAction, `purchase.${string}`>,
  P,
> = SourcePostingOwner<A, P>;
export type SalesPostingOwner<
  A extends Extract<PublicAction, `sales.${string}`>,
  P,
> = SourcePostingOwner<A, P>;
export type TransferPostingOwner<
  A extends Extract<PublicAction, `transfer.${string}`>,
  P,
> = SourcePostingOwner<A, P>;
export type CountPostingOwner<P> = SourcePostingOwner<'count.post', P>;
