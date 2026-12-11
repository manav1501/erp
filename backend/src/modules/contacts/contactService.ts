import { domainId, creationSeed } from '../workspaces/domainIdentities.js';
import type { DomainDependencies, DomainRequest } from '../workspaces/domainExecution.js';
import type {
  ContactAppliedQuery,
  CustomerCreate,
  CustomerPatch,
  Expected,
  PartyRetainSchema,
  PartySelectSchema,
  SupplierCreate,
  SupplierPatch,
} from '@stockroom/contracts';
import { Long, ObjectId, type ClientSession } from 'mongodb';
import type { z } from 'zod';
import { ApiProblem } from '../../http/apiResponse.js';
import { maxRevision } from '../auth/ownerRepository.js';
import { domainMutation as masterMutation } from '../workspaces/domainExecution.js';
import { target, type Ref } from '../workspaces/scopeObservations.js';
import {
  domainSnapshot as workspaceSnapshot,
  type ReadDependencies,
} from '../workspaces/domainSnapshot.js';
import { resolveAddressBook, type StoredAddress } from './addressBook.js';
import { archivePreview, observeContactBlockers } from './contactArchive.js';
import {
  acquireContactControl,
  contactNameKey,
  customers,
  emailKey,
  findContactById,
  listContacts,
  searchKey,
  suppliers,
  type ContactFamily,
  type ContactRecord,
  type CustomerRecord,
  type SupplierRecord,
} from './contactRepository.js';

type PartySelect = z.infer<typeof PartySelectSchema>;
type PartyRetain = z.infer<typeof PartyRetainSchema>;
type Saved<T extends ContactRecord> = {
  record: T;
  changed: boolean;
  assignments: { clientKey: string; id: string }[];
};

function nextRevision(revision: Long): Long {
  if (revision.greaterThanOrEqual(maxRevision))
    throw new ApiProblem(503, 'DATA_INTEGRITY', 'The revision limit was reached.');
  return revision.add(Long.ONE);
}

function contactRef(family: ContactFamily, contact: ContactRecord): Ref {
  return target(family, contact._id, contact.businessName);
}

function reviewRevision(expectedRevision: string, contact: ContactRecord, family: ContactFamily) {
  if (contact.revision.toString() !== expectedRevision) {
    throw new ApiProblem(409, 'REVISION_CONFLICT', 'Reload and review the contact before saving.', {
      kind: 'revision',
      target: contactRef(family, contact),
      expectedRevision,
      currentRevision: contact.revision.toString(),
    });
  }
}

function notFound(): ApiProblem {
  return new ApiProblem(404, 'NOT_FOUND', 'The contact was not found.');
}

function createBook(
  addresses: SupplierCreate['addresses'],
  primaryAddressRef: SupplierCreate['primaryAddressRef'],
  shippingAddressRef?: CustomerCreate['defaultShippingAddressRef'],
) {
  const args: Parameters<typeof resolveAddressBook>[0] = {
    previous: [],
    addresses,
    primaryAddressRef,
    requirePrimaryRef: true,
    requireShippingRef: shippingAddressRef !== undefined,
  };
  if (shippingAddressRef !== undefined) args.shippingAddressRef = shippingAddressRef;
  return resolveAddressBook(args);
}

export async function createSupplier(
  deps: DomainDependencies,
  req: DomainRequest,
  input: SupplierCreate,
) {
  const recordId = domainId('suppliers');
  return masterMutation(deps, req, undefined, async ({ workspace, actor, session, remaining }) => {
    const book = createBook(input.addresses, input.primaryAddressRef);
    const now = new Date(deps.now());
    const record: SupplierRecord = {
      _id: recordId,
      schemaVersion: 1,
      workspaceId: workspace._id,
      createdAt: now,
      createdBy: actor,
      seed: creationSeed(recordId),
      updatedAt: now,
      updatedBy: actor,
      revision: Long.ONE,
      businessName: input.businessName,
      businessNameKey: searchKey(input.businessName),
      contactName: input.contactName,
      contactNameKey: contactNameKey(input.contactName),
      email: input.email,
      emailKey: emailKey(input.email),
      phone: input.phone,
      addresses: book.addresses,
      primaryAddressId: book.primaryAddressId,
      status: 'active',
      archived: null,
      eligibilityRevision: Long.ONE,
    };
    await suppliers(deps.db).insertOne(record, {
      session,
      timeoutMS: remaining(),
    });
    return { record, assignments: book.assignments };
  });
}

export async function createCustomer(
  deps: DomainDependencies,
  req: DomainRequest,
  input: CustomerCreate,
) {
  const recordId = domainId('customers');
  return masterMutation(deps, req, undefined, async ({ workspace, actor, session, remaining }) => {
    const book = createBook(
      input.addresses,
      input.primaryAddressRef,
      input.defaultShippingAddressRef,
    );
    const now = new Date(deps.now());
    const record: CustomerRecord = {
      _id: recordId,
      schemaVersion: 1,
      workspaceId: workspace._id,
      createdAt: now,
      createdBy: actor,
      seed: creationSeed(recordId),
      updatedAt: now,
      updatedBy: actor,
      revision: Long.ONE,
      businessName: input.businessName,
      businessNameKey: searchKey(input.businessName),
      contactName: input.contactName,
      contactNameKey: contactNameKey(input.contactName),
      email: input.email,
      emailKey: emailKey(input.email),
      phone: input.phone,
      addresses: book.addresses,
      primaryAddressId: book.primaryAddressId,
      defaultShippingAddressId: book.defaultShippingAddressId,
      status: 'active',
      archived: null,
      eligibilityRevision: Long.ONE,
    };
    await customers(deps.db).insertOne(record, {
      session,
      timeoutMS: remaining(),
    });
    return { record, assignments: book.assignments };
  });
}

function patchContactCore(
  contact: ContactRecord,
  patch: SupplierPatch | CustomerPatch,
  family: ContactFamily,
) {
  reviewRevision(patch.expectedRevision, contact, family);
  if (contact.status !== 'active') {
    throw new ApiProblem(409, 'STATE_CONFLICT', 'Archived contacts are read-only.', {
      kind: 'state',
      target: contactRef(family, contact),
      currentStatus: contact.status,
      allowedActions: [],
    });
  }
  const nextScalars = {
    businessName: patch.businessName ?? contact.businessName,
    contactName: patch.contactName !== undefined ? patch.contactName : contact.contactName,
    email: patch.email !== undefined ? patch.email : contact.email,
    phone: patch.phone !== undefined ? patch.phone : contact.phone,
  };
  const book =
    patch.addresses !== undefined
      ? resolveAddressBook(
          (() => {
            const args: Parameters<typeof resolveAddressBook>[0] = {
              previous: contact.addresses,
              addresses: patch.addresses,
              currentPrimaryAddressId: contact.primaryAddressId,
              currentDefaultShippingAddressId:
                'defaultShippingAddressId' in contact ? contact.defaultShippingAddressId : null,
              requirePrimaryRef: false,
              requireShippingRef: false,
            };
            if (patch.primaryAddressRef !== undefined) {
              args.primaryAddressRef = patch.primaryAddressRef;
            }
            if (
              family === 'customer' &&
              'defaultShippingAddressRef' in patch &&
              patch.defaultShippingAddressRef !== undefined
            ) {
              args.shippingAddressRef = patch.defaultShippingAddressRef;
            }
            return args;
          })(),
        )
      : null;

  // When the book is omitted, pointer changes must still validate against the current book.
  let primaryAddressId = contact.primaryAddressId;
  let defaultShippingAddressId =
    'defaultShippingAddressId' in contact ? contact.defaultShippingAddressId : null;
  let assignments: { clientKey: string; id: string }[] = [];
  let addresses: StoredAddress[] = contact.addresses;

  if (book) {
    addresses = book.addresses;
    primaryAddressId = book.primaryAddressId;
    defaultShippingAddressId = book.defaultShippingAddressId;
    assignments = book.assignments;
  } else {
    if (patch.primaryAddressRef !== undefined) {
      if (patch.primaryAddressRef === null) primaryAddressId = null;
      else if (patch.primaryAddressRef.kind === 'existing') {
        const addressId = patch.primaryAddressRef.addressId;
        const match = addresses.find((row) => row.addressId.toHexString() === addressId);
        if (!match) {
          throw new ApiProblem(
            422,
            'RELATIONSHIP_INVALID',
            'The selected address is not in this book.',
          );
        }
        primaryAddressId = match.addressId;
      } else {
        throw new ApiProblem(
          422,
          'RELATIONSHIP_INVALID',
          'New address keys require an addresses array.',
        );
      }
    }
    if (
      family === 'customer' &&
      'defaultShippingAddressRef' in patch &&
      patch.defaultShippingAddressRef !== undefined
    ) {
      const ref = patch.defaultShippingAddressRef;
      if (ref === null) defaultShippingAddressId = null;
      else if (ref.kind === 'existing') {
        const match = addresses.find((row) => row.addressId.toHexString() === ref.addressId);
        if (!match) {
          throw new ApiProblem(
            422,
            'RELATIONSHIP_INVALID',
            'The selected address is not in this book.',
          );
        }
        defaultShippingAddressId = match.addressId;
      } else {
        throw new ApiProblem(
          422,
          'RELATIONSHIP_INVALID',
          'New address keys require an addresses array.',
        );
      }
    }
  }

  return { nextScalars, addresses, primaryAddressId, defaultShippingAddressId, assignments };
}

export async function patchSupplier(
  deps: DomainDependencies,
  req: DomainRequest,
  contactId: ObjectId,
  patch: SupplierPatch,
): Promise<Saved<SupplierRecord>> {
  return masterMutation(deps, req, undefined, async ({ workspace, actor, session, remaining }) => {
    const contact = (await acquireContactControl(deps.db, 'supplier', workspace._id, contactId, {
      session,
      timeoutMS: remaining(),
    })) as SupplierRecord | null;
    if (!contact) throw notFound();
    const next = patchContactCore(contact, patch, 'supplier');
    const changed =
      next.nextScalars.businessName !== contact.businessName ||
      next.nextScalars.contactName !== contact.contactName ||
      next.nextScalars.email !== contact.email ||
      next.nextScalars.phone !== contact.phone ||
      JSON.stringify(next.addresses) !== JSON.stringify(contact.addresses) ||
      String(next.primaryAddressId) !== String(contact.primaryAddressId);
    if (!changed) return { record: contact, changed: false, assignments: [] };
    const update = {
      ...next.nextScalars,
      businessNameKey: searchKey(next.nextScalars.businessName),
      contactNameKey: contactNameKey(next.nextScalars.contactName),
      emailKey: emailKey(next.nextScalars.email),
      addresses: next.addresses,
      primaryAddressId: next.primaryAddressId,
      revision: nextRevision(contact.revision),
      updatedAt: new Date(deps.now()),
      updatedBy: actor,
    };
    const result = await suppliers(deps.db).updateOne(
      {
        _id: contact._id,
        workspaceId: workspace._id,
        revision: contact.revision,
        status: 'active',
      },
      { $set: update },
      { session, timeoutMS: remaining() },
    );
    if (result.modifiedCount !== 1)
      throw new ApiProblem(503, 'DATA_INTEGRITY', 'The supplier could not be updated.');
    return { record: { ...contact, ...update }, changed: true, assignments: next.assignments };
  });
}

export async function patchCustomer(
  deps: DomainDependencies,
  req: DomainRequest,
  contactId: ObjectId,
  patch: CustomerPatch,
): Promise<Saved<CustomerRecord>> {
  return masterMutation(deps, req, undefined, async ({ workspace, actor, session, remaining }) => {
    const contact = (await acquireContactControl(deps.db, 'customer', workspace._id, contactId, {
      session,
      timeoutMS: remaining(),
    })) as CustomerRecord | null;
    if (!contact) throw notFound();
    const next = patchContactCore(contact, patch, 'customer');
    const changed =
      next.nextScalars.businessName !== contact.businessName ||
      next.nextScalars.contactName !== contact.contactName ||
      next.nextScalars.email !== contact.email ||
      next.nextScalars.phone !== contact.phone ||
      JSON.stringify(next.addresses) !== JSON.stringify(contact.addresses) ||
      String(next.primaryAddressId) !== String(contact.primaryAddressId) ||
      String(next.defaultShippingAddressId) !== String(contact.defaultShippingAddressId);
    if (!changed) return { record: contact, changed: false, assignments: [] };
    const update = {
      ...next.nextScalars,
      businessNameKey: searchKey(next.nextScalars.businessName),
      contactNameKey: contactNameKey(next.nextScalars.contactName),
      emailKey: emailKey(next.nextScalars.email),
      addresses: next.addresses,
      primaryAddressId: next.primaryAddressId,
      defaultShippingAddressId: next.defaultShippingAddressId,
      revision: nextRevision(contact.revision),
      updatedAt: new Date(deps.now()),
      updatedBy: actor,
    };
    const result = await customers(deps.db).updateOne(
      {
        _id: contact._id,
        workspaceId: workspace._id,
        revision: contact.revision,
        status: 'active',
      },
      { $set: update },
      { session, timeoutMS: remaining() },
    );
    if (result.modifiedCount !== 1)
      throw new ApiProblem(503, 'DATA_INTEGRITY', 'The customer could not be updated.');
    return { record: { ...contact, ...update }, changed: true, assignments: next.assignments };
  });
}

async function archiveContact(
  deps: DomainDependencies,
  req: DomainRequest,
  family: ContactFamily,
  contactId: ObjectId,
  expected: Expected,
) {
  return masterMutation(deps, req, undefined, async ({ workspace, actor, session, remaining }) => {
    const contact = await acquireContactControl(deps.db, family, workspace._id, contactId, {
      session,
      timeoutMS: remaining(),
    });
    if (!contact) throw notFound();
    reviewRevision(expected.expectedRevision, contact, family);
    if (contact.status === 'archived') return { record: contact, changed: false as const };
    const blockers = await observeContactBlockers(deps.db, family, contact, session, remaining);
    if (blockers.length) {
      throw new ApiProblem(409, 'ARCHIVE_BLOCKED', 'Resolve the contact dependencies first.', {
        kind: 'blockers',
        target: contactRef(family, contact),
        groups: blockers,
      });
    }
    const now = new Date(deps.now());
    const update = {
      status: 'archived' as const,
      archived: { at: now, actor },
      revision: nextRevision(contact.revision),
      updatedAt: now,
      updatedBy: actor,
    };
    const collection = family === 'supplier' ? suppliers(deps.db) : customers(deps.db);
    const result = await collection.updateOne(
      {
        _id: contact._id,
        workspaceId: workspace._id,
        revision: contact.revision,
        status: 'active',
      },
      { $set: update },
      { session, timeoutMS: remaining() },
    );
    if (result.modifiedCount !== 1)
      throw new ApiProblem(503, 'DATA_INTEGRITY', 'The contact could not be archived.');
    return { record: { ...contact, ...update }, changed: true as const };
  });
}

export const archiveSupplier = (
  deps: DomainDependencies,
  req: DomainRequest,
  contactId: ObjectId,
  expected: Expected,
) => archiveContact(deps, req, 'supplier', contactId, expected);

export const archiveCustomer = (
  deps: DomainDependencies,
  req: DomainRequest,
  contactId: ObjectId,
  expected: Expected,
) => archiveContact(deps, req, 'customer', contactId, expected);

export async function readContact(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  family: ContactFamily,
  contactId: ObjectId,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const contact = await findContactById(deps.db, family, fresh.workspace._id, contactId, {
      session,
      timeoutMS: remaining(),
    });
    if (!contact) throw notFound();
    return contact;
  });
}

export async function listContactPage(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  family: ContactFamily,
  query: ContactAppliedQuery,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) =>
    listContacts(
      deps.db,
      family,
      fresh.workspace._id,
      query,
      {
        session,
        timeoutMS: remaining(),
      },
      fresh.workspace.kind === 'demo',
    ),
  );
}

export async function previewContactArchive(
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  family: ContactFamily,
  contactId: ObjectId,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const contact = await findContactById(deps.db, family, fresh.workspace._id, contactId, {
      session,
      timeoutMS: remaining(),
    });
    if (!contact) throw notFound();
    const blockers =
      contact.status === 'archived'
        ? []
        : await observeContactBlockers(deps.db, family, contact, session, remaining);
    return archivePreview(contact.status, blockers);
  });
}

export async function admitPartyReference(
  db: Parameters<typeof findContactById>[0],
  family: ContactFamily,
  workspaceId: ObjectId,
  selection: PartySelect | PartyRetain,
  session: ClientSession,
  remaining: () => number,
) {
  const contact = await findContactById(
    db,
    family,
    workspaceId,
    ObjectId.createFromHexString(selection.partyId),
    { session, timeoutMS: remaining() },
  );
  if (!contact || contact.status !== 'active') {
    throw new ApiProblem(409, 'MASTER_CHANGED', 'The selected contact is no longer available.');
  }
  if (selection.mode === 'select') {
    if (contact.revision.toString() !== selection.expectedRevision) {
      throw new ApiProblem(
        409,
        'MASTER_CHANGED',
        'The selected contact changed. Review it again.',
        {
          kind: 'revision',
          target: contactRef(family, contact),
          expectedRevision: selection.expectedRevision,
          currentRevision: contact.revision.toString(),
        },
      );
    }
    if (selection.addressId) {
      const match = contact.addresses.find(
        (row) => row.addressId.toHexString() === selection.addressId,
      );
      if (!match) {
        throw new ApiProblem(409, 'MASTER_CHANGED', 'The selected address is no longer available.');
      }
    }
  }
  return contact;
}
