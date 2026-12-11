import * as C from '@stockroom/contracts';
import { Long } from 'mongodb';
import type { PostingAuthority } from '../../modules/inventory/postingAuthority.js';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import { ownerCollections, type Workspace } from '../../modules/auth/ownerRepository.js';
import { trustedDomainMutation } from '../../modules/workspaces/domainExecution.js';
import { withDomainIdentities } from '../../modules/workspaces/domainIdentities.js';
import {
  createProduct,
  archiveProduct,
  patchProduct,
} from '../../modules/products/productService.js';
import {
  createSupplier,
  createCustomer,
  archiveSupplier,
  archiveCustomer,
} from '../../modules/contacts/contactService.js';
import {
  createWarehouse,
  createBin,
  archiveBin,
} from '../../modules/warehouses/warehouseService.js';
import { savePurchaseDraft } from '../../modules/purchasing/purchaseDraftService.js';
import { saveSalesDraft } from '../../modules/sales/salesDraftService.js';
import { saveTransferDraft } from '../../modules/transfers/transferDraftService.js';
import { createCount, mutateCount } from '../../modules/counts/countService.js';
import { postOpeningStock } from '../../modules/inventory/openingService.js';
import { postPurchaseAction } from '../../modules/purchasing/purchasePostingService.js';
import { postSalesAction } from '../../modules/sales/salesPostingService.js';
import { postTransferAction } from '../../modules/transfers/transferPostingService.js';
import { postCount } from '../../modules/counts/countPostingService.js';
import type { FrozenPosting } from '../../modules/inventory/postingIntent.js';
import { SAMPLE_CURRENCY, type SeedStep } from './manifest.js';
import { demoCreation } from './seedIdentity.js';

/** Explicit operator orchestration only. Every command retains its ordinary canonical owner. */
export async function executeSeedStep(a: PostingAuthority, s: SeedStep): Promise<unknown> {
  if (a.actorKind !== 'seed') throw new Error('Seed authority required');
  const deps = { db: a.db, client: a.client, now: a.now },
    request = trustedDomainMutation(a);
  return withDomainIdentities(s.identities, async () => {
    switch (s.command) {
      case 'root': {
        const result = await runCoreTransaction(a.client, async (session, remaining) => {
          const rows = ownerCollections(a.db);
          const options = () => ({ session, timeoutMS: remaining() });
          if (await rows.workspaces.findOne({ _id: a.workspaceId }, options()))
            throw new Error('Root creation requires absence');
          if (await rows.users.findOne({ workspaceId: a.workspaceId }, options()))
            throw new Error('Ownerless sample required');
          const now = new Date(a.now()),
            actor = { kind: 'seed' as const, userId: null, displayName: 'Sample Owner' };
          const workspace: Workspace = {
            _id: a.workspaceId,
            schemaVersion: 1,
            revision: Long.ONE,
            createdAt: now,
            createdBy: actor,
            updatedAt: now,
            updatedBy: actor,
            eligibilityRevision: Long.ONE,
            seed: demoCreation('workspace.sample'),
            kind: 'demo',
            status: 'active',
            name: 'Stockroom Sample Office Supplies',
            timezone: 'Asia/Kolkata',
            currency: SAMPLE_CURRENCY,
            plan: 'pro',
            subscriptionMode: 'simulated',
            planRevision: Long.ONE,
            planControlRevision: Long.ONE,
            currencyControlRevision: Long.ONE,
            lastPlanChange: null,
            currencyLock: null,
          };
          await rows.workspaces.insertOne(workspace, options());
          return 'created';
        });
        if (result.status !== 'committed')
          throw new Error(
            result.status === 'unknown'
              ? 'Seed root outcome unresolved; inspect original identity.'
              : 'Seed root creation could not complete.',
          );
        return result.value;
      }
      case 'warehouse':
        return createWarehouse(deps, request, C.WarehouseCreateSchema.parse(s.input));
      case 'bin':
        return createBin(deps, request, s.parentId!, C.BinCreateSchema.parse(s.input));
      case 'product':
        return createProduct(deps, request, C.ProductCreateSchema.parse(s.input));
      case 'supplier':
        return createSupplier(deps, request, C.SupplierCreateSchema.parse(s.input));
      case 'customer':
        return createCustomer(deps, request, C.CustomerCreateSchema.parse(s.input));
      case 'archiveProduct':
        return archiveProduct(deps, request, s.id, C.ExpectedSchema.parse(s.input));
      case 'archiveBin':
        return archiveBin(deps, request, s.parentId!, s.id, C.ExpectedSchema.parse(s.input));
      case 'archiveSupplier':
        return archiveSupplier(deps, request, s.id, C.ExpectedSchema.parse(s.input));
      case 'archiveCustomer':
        return archiveCustomer(deps, request, s.id, C.ExpectedSchema.parse(s.input));
      case 'po':
        return savePurchaseDraft(deps, request, C.POCreateSchema.parse(s.input));
      case 'so':
        return saveSalesDraft(deps, request, C.SOCreateSchema.parse(s.input));
      case 'transfer':
        return saveTransferDraft(deps, request, C.TransferCreateSchema.parse(s.input));
      case 'count':
        return createCount(deps, request, C.CountCreateSchema.parse(s.input));
      case 'countSave':
        return mutateCount(deps, request, s.id, 'save', C.CountPatchSchema.parse(s.input));
      case 'countReview':
        return mutateCount(deps, request, s.id, 'review', C.ExpectedSchema.parse(s.input));
      case 'countCancel':
        return mutateCount(deps, request, s.id, 'cancel', C.ExpectedSchema.parse(s.input));
      case 'price':
        return patchProduct(deps, request, s.id, C.ProductPatchSchema.parse(s.input));
      case 'post': {
        const f = s.frozen!;
        switch (f.action) {
          case 'opening.post':
            return postOpeningStock(a, f as FrozenPosting<'opening.post'>);
          case 'purchase.issue':
          case 'purchase.cancel':
          case 'purchase.close':
          case 'purchase.receive':
            return postPurchaseAction(
              a,
              f as FrozenPosting<
                'purchase.issue' | 'purchase.cancel' | 'purchase.close' | 'purchase.receive'
              >,
            );
          case 'sales.confirm':
          case 'sales.pick':
          case 'sales.ship':
          case 'sales.cancel':
            return postSalesAction(
              a,
              f as FrozenPosting<'sales.confirm' | 'sales.pick' | 'sales.ship' | 'sales.cancel'>,
            );
          case 'transfer.dispatch':
          case 'transfer.receive':
          case 'transfer.cancel':
            return postTransferAction(
              a,
              f as FrozenPosting<'transfer.dispatch' | 'transfer.receive' | 'transfer.cancel'>,
            );
          case 'count.post':
            return postCount(a, f as FrozenPosting<'count.post'>);
        }
      }
    }
  });
}
