import { z } from 'zod';
import { CountryCodeSchema } from './common/currency.js';
import {
  ArchivedSchema,
  CoreSchema,
  ExpectedSchema,
  MasterStateFilterSchema,
  listQueryBase,
} from './common/master.js';
import { IdSchema, RowKeySchema } from './common/scalars.js';
import { normalizedText, nullableNormalizedText, textSchema } from './common/text.js';

/** Contact email: trim, validate, lowercase domain, preserve local-part. */
export const ContactEmailSchema = z
  .string()
  .trim()
  .pipe(
    z
      .string()
      .max(254)
      .regex(/^[\x21-\x7e]+$/)
      .refine((value) => {
        const at = value.lastIndexOf('@');
        if (at < 1) return false;
        const local = value.slice(0, at);
        const domain = value.slice(at + 1).toLowerCase();
        return z.email().safeParse(`${local}@${domain}`).success;
      }),
  )
  .transform((value) => {
    const at = value.lastIndexOf('@');
    return `${value.slice(0, at)}@${value.slice(at + 1).toLowerCase()}`;
  });

export const ContactPhoneSchema = z.string().refine((value) => {
  const length = [...value].length;
  return (
    length >= 3 &&
    length <= 40 &&
    !/[\p{Cc}\p{Cs}\u2028\u2029]/u.test(value) &&
    /\d/.test(value)
  );
}, 'Phone must be 3–40 code points, include a digit, and exclude control characters');

export const AddressSchema = z.strictObject({
  addressId: IdSchema,
  label: textSchema(60),
  recipient: textSchema(120).nullable(),
  line1: textSchema(160),
  line2: textSchema(160).nullable(),
  city: textSchema(100).nullable(),
  region: textSchema(100).nullable(),
  postalCode: textSchema(24).nullable(),
  country: CountryCodeSchema,
});

const addressScalars = {
  label: normalizedText(60),
  recipient: nullableNormalizedText(120),
  line1: normalizedText(160),
  line2: nullableNormalizedText(160),
  city: nullableNormalizedText(100),
  region: nullableNormalizedText(100),
  postalCode: nullableNormalizedText(24),
  country: CountryCodeSchema,
} as const;

export const AddressInputSchema = z.union([
  z.strictObject({
    addressId: IdSchema,
    clientKey: z.null(),
    ...addressScalars,
  }),
  z.strictObject({
    addressId: z.null(),
    clientKey: RowKeySchema,
    ...addressScalars,
  }),
]);

export const AddressRefSchema = z.union([
  z.strictObject({ kind: z.literal('existing'), addressId: IdSchema }),
  z.strictObject({ kind: z.literal('new'), clientKey: RowKeySchema }),
  z.null(),
]);

const contactScalars = {
  businessName: normalizedText(160),
  contactName: nullableNormalizedText(120),
  email: z.union([z.null(), ContactEmailSchema]),
  phone: z.union([z.null(), ContactPhoneSchema]),
} as const;

export const SupplierCreateSchema = z.strictObject({
  ...contactScalars,
  addresses: z.array(AddressInputSchema).max(10),
  primaryAddressRef: AddressRefSchema,
});

export const CustomerCreateSchema = SupplierCreateSchema.extend({
  defaultShippingAddressRef: AddressRefSchema,
});

export const SupplierPatchSchema = ExpectedSchema.extend({
  businessName: normalizedText(160).optional(),
  contactName: nullableNormalizedText(120).optional(),
  email: z.union([z.null(), ContactEmailSchema]).optional(),
  phone: z.union([z.null(), ContactPhoneSchema]).optional(),
  addresses: z.array(AddressInputSchema).max(10).optional(),
  primaryAddressRef: AddressRefSchema.optional(),
})
  .strict()
  .refine(
    (value) =>
      value.businessName !== undefined ||
      value.contactName !== undefined ||
      value.email !== undefined ||
      value.phone !== undefined ||
      value.addresses !== undefined ||
      value.primaryAddressRef !== undefined,
  );

export const CustomerPatchSchema = ExpectedSchema.extend({
  businessName: normalizedText(160).optional(),
  contactName: nullableNormalizedText(120).optional(),
  email: z.union([z.null(), ContactEmailSchema]).optional(),
  phone: z.union([z.null(), ContactPhoneSchema]).optional(),
  addresses: z.array(AddressInputSchema).max(10).optional(),
  primaryAddressRef: AddressRefSchema.optional(),
  defaultShippingAddressRef: AddressRefSchema.optional(),
})
  .strict()
  .refine(
    (value) =>
      value.businessName !== undefined ||
      value.contactName !== undefined ||
      value.email !== undefined ||
      value.phone !== undefined ||
      value.addresses !== undefined ||
      value.primaryAddressRef !== undefined ||
      value.defaultShippingAddressRef !== undefined,
  );

export const ContactSchema = CoreSchema.extend({
  businessName: textSchema(160),
  contactName: textSchema(120).nullable(),
  email: textSchema(254).nullable(),
  phone: textSchema(40).nullable(),
  addresses: z.array(AddressSchema).max(10),
  primaryAddressId: IdSchema.nullable(),
  status: z.enum(['active', 'archived']),
  archived: ArchivedSchema,
});

export const CustomerContactSchema = ContactSchema.extend({
  defaultShippingAddressId: IdSchema.nullable(),
});

export const ContactRowSchema = CoreSchema.extend({
  businessName: textSchema(160),
  contactName: textSchema(120).nullable(),
  email: textSchema(254).nullable(),
  phone: textSchema(40).nullable(),
  status: z.enum(['active', 'archived']),
  addressCount: z.number().int().min(0).max(10),
  primaryAddressLabel: textSchema(60).nullable(),
});

export const CustomerContactRowSchema = ContactRowSchema.extend({
  defaultShippingAddressLabel: textSchema(60).nullable(),
});

export const ContactQuerySchema = listQueryBase(['name'])
  .extend({
    state: MasterStateFilterSchema.optional(),
  })
  .strict();

export const ContactAppliedQuerySchema = z.strictObject({
  page: z.number().int().min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).optional(),
  sort: z.literal('name'),
  order: z.enum(['asc', 'desc']),
  state: MasterStateFilterSchema,
});

export type Address = z.infer<typeof AddressSchema>;
export type AddressInput = z.infer<typeof AddressInputSchema>;
export type AddressRef = z.infer<typeof AddressRefSchema>;
export type SupplierCreate = z.infer<typeof SupplierCreateSchema>;
export type CustomerCreate = z.infer<typeof CustomerCreateSchema>;
export type SupplierPatch = z.infer<typeof SupplierPatchSchema>;
export type CustomerPatch = z.infer<typeof CustomerPatchSchema>;
export type Contact = z.infer<typeof ContactSchema>;
export type CustomerContact = z.infer<typeof CustomerContactSchema>;
export type ContactRow = z.infer<typeof ContactRowSchema>;
export type CustomerContactRow = z.infer<typeof CustomerContactRowSchema>;
export type ContactQuery = z.infer<typeof ContactQuerySchema>;
export type ContactAppliedQuery = z.infer<typeof ContactAppliedQuerySchema>;
