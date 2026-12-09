import {
  actor,
  array,
  code,
  date,
  enumeration,
  nullable,
  object,
  oid,
  positiveQty,
  qty,
  reference,
  revision,
  text,
} from '../../../infrastructure/database/definitions.js';

export const product = object({
  productId: oid,
  productRevision: revision,
  sku: code,
  name: text(160),
  nameKey: text(512),
  unit: text(24),
});
export const warehouse = object({ warehouseId: oid, code, name: text(160) });
export const bin = object({ binId: oid, warehouseId: oid, code, name: nullable(text(120)) });
export const party = object({
  partyId: oid,
  partyRevision: revision,
  businessName: text(160),
  contactName: nullable(text(120)),
  email: nullable(text(254)),
  phone: nullable(text(40)),
});
export const addressFields = {
  addressId: oid,
  label: text(60),
  recipient: nullable(text(120)),
  line1: text(160),
  line2: nullable(text(160)),
  city: nullable(text(100)),
  region: nullable(text(100)),
  postalCode: nullable(text(24)),
  country: enumeration('IN', 'US', 'GB', 'DE', 'FR', 'CA', 'AU', 'SG', 'AE', 'JP'),
};
export const address = object({ ...addressFields, partyId: oid, partyRevision: revision });
export const stamp = object({ operationId: oid, at: date, actor });
export const source = object({
  type: enumeration(
    'opening',
    'purchaseOrder',
    'receipt',
    'salesOrder',
    'shipment',
    'transfer',
    'stockCount',
  ),
  id: oid,
  reference: reference(),
});
export const balance = object({ balanceId: oid, revision, onHand: qty, reserved: qty });
export const acknowledgement = object({ allocationId: oid, quantity: positiveQty });
export const acknowledgements = array(acknowledgement);
export const day = text(10, '^[1-9][0-9]{3}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01])$');
