import type {
  Contact,
  ContactRow,
  CustomerContact,
  CustomerContactRow,
} from '@stockroom/contracts';
import { projectActor } from '../products/productMapper.js';
import { projectAddress } from './addressBook.js';
import type { ContactRecord, CustomerRecord, SupplierRecord } from './contactRepository.js';

function core(record: ContactRecord) {
  return {
    id: record._id.toHexString(),
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
    revision: record.revision.toString(),
  };
}

function archived(record: ContactRecord) {
  return record.archived
    ? { at: record.archived.at.toISOString(), actor: projectActor(record.archived.actor) }
    : null;
}

function labelFor(record: ContactRecord, addressId: ContactRecord['primaryAddressId']) {
  if (!addressId) return null;
  const match = record.addresses.find((row) => row.addressId.equals(addressId));
  return match?.label ?? null;
}

export function projectSupplier(record: SupplierRecord): Contact {
  return {
    ...core(record),
    businessName: record.businessName,
    contactName: record.contactName,
    email: record.email,
    phone: record.phone,
    addresses: record.addresses.map(projectAddress),
    primaryAddressId: record.primaryAddressId?.toHexString() ?? null,
    status: record.status,
    archived: archived(record),
  };
}

export function projectCustomer(record: CustomerRecord): CustomerContact {
  return {
    ...projectSupplier(record),
    defaultShippingAddressId: record.defaultShippingAddressId?.toHexString() ?? null,
  };
}

export function projectSupplierRow(record: SupplierRecord): ContactRow {
  return {
    ...core(record),
    businessName: record.businessName,
    contactName: record.contactName,
    email: record.email,
    phone: record.phone,
    status: record.status,
    addressCount: record.addresses.length,
    primaryAddressLabel: labelFor(record, record.primaryAddressId),
  };
}

export function projectCustomerRow(record: CustomerRecord): CustomerContactRow {
  return {
    ...projectSupplierRow(record),
    defaultShippingAddressLabel: labelFor(record, record.defaultShippingAddressId),
  };
}
