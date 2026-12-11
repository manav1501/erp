import { domainId } from '../workspaces/domainIdentities.js';
import type { AddressInput, AddressRef, Assignment } from '@stockroom/contracts';
import type { ObjectId } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import { searchKey } from '../products/productRepository.js';

export type StoredAddress = {
  addressId: ObjectId;
  label: string;
  labelKey: string;
  recipient: string | null;
  line1: string;
  line2: string | null;
  city: string | null;
  region: string | null;
  postalCode: string | null;
  country: string;
};

export function projectAddress(entry: StoredAddress) {
  return {
    addressId: entry.addressId.toHexString(),
    label: entry.label,
    recipient: entry.recipient,
    line1: entry.line1,
    line2: entry.line2,
    city: entry.city,
    region: entry.region,
    postalCode: entry.postalCode,
    country: entry.country as StoredAddress['country'] &
      ('IN' | 'US' | 'GB' | 'DE' | 'FR' | 'CA' | 'AU' | 'SG' | 'AE' | 'JP'),
  };
}

/**
 * Resolve a complete address-book replacement and optional primary/shipping refs.
 * New rows get server IDs; existing IDs must belong to the previous book.
 */
export function resolveAddressBook(input: {
  previous: StoredAddress[];
  addresses: AddressInput[];
  primaryAddressRef?: AddressRef | undefined;
  shippingAddressRef?: AddressRef | undefined;
  currentPrimaryAddressId?: ObjectId | null | undefined;
  currentDefaultShippingAddressId?: ObjectId | null | undefined;
  requirePrimaryRef: boolean;
  requireShippingRef: boolean;
}): {
  addresses: StoredAddress[];
  primaryAddressId: ObjectId | null;
  defaultShippingAddressId: ObjectId | null;
  assignments: Assignment[];
} {
  const previousById = new Map(input.previous.map((row) => [row.addressId.toHexString(), row]));
  const usedIds = new Set<string>();
  const usedKeys = new Set<string>();
  const usedLabels = new Set<string>();
  const assignments: Assignment[] = [];
  const addresses: StoredAddress[] = [];
  const keyToId = new Map<string, ObjectId>();

  for (const [index, row] of input.addresses.entries()) {
    const labelKey = searchKey(row.label);
    if (usedLabels.has(labelKey)) {
      throw new ApiProblem(
        422,
        'INPUT_INVALID',
        'Address labels must be unique.',
        null,
        'notAdmitted',
        [
          {
            path: `/addresses/${index}/label`,
            code: 'DUPLICATE',
            message: 'Use a distinct address label.',
            lineId: null,
          },
        ],
      );
    }
    usedLabels.add(labelKey);

    let addressId: ObjectId;
    if (row.addressId) {
      if (usedIds.has(row.addressId)) {
        throw new ApiProblem(
          422,
          'INPUT_INVALID',
          'Address identities must be unique.',
          null,
          'notAdmitted',
          [
            {
              path: `/addresses/${index}/addressId`,
              code: 'DUPLICATE',
              message: 'Reuse of an address identity is not allowed.',
              lineId: null,
            },
          ],
        );
      }
      const existing = previousById.get(row.addressId);
      if (!existing) {
        throw new ApiProblem(
          422,
          'RELATIONSHIP_INVALID',
          'An address identity is not in this book.',
          null,
          'notAdmitted',
          [
            {
              path: `/addresses/${index}/addressId`,
              code: 'RELATIONSHIP',
              message: 'Choose an address from the current book or create a new one.',
              lineId: null,
            },
          ],
        );
      }
      usedIds.add(row.addressId);
      addressId = existing.addressId;
    } else {
      if (!row.clientKey || usedKeys.has(row.clientKey)) {
        throw new ApiProblem(
          422,
          'INPUT_INVALID',
          'New addresses need unique client keys.',
          null,
          'notAdmitted',
          [
            {
              path: `/addresses/${index}/clientKey`,
              code: 'DUPLICATE',
              message: 'Provide a unique client key for each new address.',
              lineId: null,
            },
          ],
        );
      }
      usedKeys.add(row.clientKey);
      addressId = domainId('embedded.address', row.clientKey!);
      keyToId.set(row.clientKey, addressId);
      assignments.push({ clientKey: row.clientKey, id: addressId.toHexString() });
    }

    addresses.push({
      addressId,
      label: row.label,
      labelKey,
      recipient: row.recipient,
      line1: row.line1,
      line2: row.line2,
      city: row.city,
      region: row.region,
      postalCode: row.postalCode,
      country: row.country,
    });
  }

  const resolveRef = (
    ref: AddressRef | undefined,
    currentId: ObjectId | null | undefined,
    path: string,
    required: boolean,
  ): ObjectId | null => {
    if (ref === undefined) {
      if (required) {
        throw new ApiProblem(
          422,
          'INPUT_INVALID',
          'An address reference is required.',
          null,
          'notAdmitted',
          [
            {
              path,
              code: 'REQUIRED',
              message: 'Provide or clear the address reference.',
              lineId: null,
            },
          ],
        );
      }
      if (!currentId) return null;
      const retained = addresses.find((row) => row.addressId.equals(currentId));
      if (!retained) {
        throw new ApiProblem(
          422,
          'RELATIONSHIP_INVALID',
          'The current selected address was removed from the book.',
          null,
          'notAdmitted',
          [
            {
              path,
              code: 'RELATIONSHIP',
              message: 'Choose another address or explicitly clear this pointer.',
              lineId: null,
            },
          ],
        );
      }
      return retained.addressId;
    }
    if (ref === null) return null;
    if (ref.kind === 'existing') {
      const match = addresses.find((row) => row.addressId.toHexString() === ref.addressId);
      if (!match) {
        throw new ApiProblem(
          422,
          'RELATIONSHIP_INVALID',
          'The selected address is not in this book.',
          null,
          'notAdmitted',
          [
            {
              path,
              code: 'RELATIONSHIP',
              message: 'Select an address from the submitted book.',
              lineId: null,
            },
          ],
        );
      }
      return match.addressId;
    }
    const id = keyToId.get(ref.clientKey);
    if (!id) {
      throw new ApiProblem(
        422,
        'RELATIONSHIP_INVALID',
        'The new address key is not in this book.',
        null,
        'notAdmitted',
        [
          {
            path,
            code: 'RELATIONSHIP',
            message: 'Reference a new address included in this request.',
            lineId: null,
          },
        ],
      );
    }
    return id;
  };

  return {
    addresses,
    primaryAddressId: resolveRef(
      input.primaryAddressRef,
      input.currentPrimaryAddressId,
      '/primaryAddressRef',
      input.requirePrimaryRef,
    ),
    defaultShippingAddressId: resolveRef(
      input.shippingAddressRef,
      input.currentDefaultShippingAddressId,
      '/defaultShippingAddressRef',
      input.requireShippingRef,
    ),
    assignments,
  };
}
