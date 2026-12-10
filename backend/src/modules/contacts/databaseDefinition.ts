import {
  and,
  archiveConsistent,
  array,
  defineCollection,
  distinct,
  eq,
  isNull,
  map,
  master,
  nullable,
  object,
  oid,
  or,
  scopedIndex,
  text,
} from '../../infrastructure/database/definitions.js';
import { addressFields } from '../inventory/models/databaseSnapshots.js';

const fields = {
  ...master,
  businessName: text(160),
  businessNameKey: text(512),
  contactName: nullable(text(120)),
  contactNameKey: nullable(text(512)),
  email: nullable(text(254)),
  emailKey: nullable(text(254)),
  phone: nullable({ ...text(40, '.*[0-9].*'), minLength: 3 }),
  addresses: array(object({ ...addressFields, labelKey: text(512) }), 0, 10),
  primaryAddressId: nullable(oid),
};
const member = (pointer: string) =>
  or(isNull(pointer), { $in: [pointer, map('$addresses', '$$item.addressId')] });
const conditions = [
  archiveConsistent,
  distinct('$addresses', '$$item.addressId'),
  distinct('$addresses', '$$item.labelKey'),
  member('$primaryAddressId'),
  and(
    eq(isNull('$contactName'), isNull('$contactNameKey')),
    eq(isNull('$email'), isNull('$emailKey')),
  ),
];
export const supplierDefinition = defineCollection('suppliers', fields, conditions, [
  scopedIndex('ix_suppliers_status_name', { status: 1, businessNameKey: 1, _id: 1 }),
]);
export const customerDefinition = defineCollection(
  'customers',
  { ...fields, defaultShippingAddressId: nullable(oid) },
  [...conditions, member('$defaultShippingAddressId')],
  [scopedIndex('ix_customers_status_name', { status: 1, businessNameKey: 1, _id: 1 })],
);
