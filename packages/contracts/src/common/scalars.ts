import { z } from 'zod';

/** ObjectId hex string — D30 Id */
export const IdSchema = z
  .string()
  .regex(/^[0-9a-f]{24}$/, 'Id must be a 24-character lowercase hex ObjectId');

/** Revision string — D30 Rev */
export const RevSchema = z
  .string()
  .regex(/^[1-9][0-9]{0,15}$/, 'Rev must be a canonical positive decimal string')
  .refine((value) => {
    try {
      return BigInt(value) <= 9_007_199_254_740_991n;
    } catch {
      return false;
    }
  }, 'Rev exceeds safe bound');

/** Input quantity string — D30 InQty */
export const InQtySchema = z
  .string()
  .regex(/^(0|[1-9][0-9]*)$/, 'InQty must be a canonical unsigned decimal string')
  .refine((value) => {
    if (!/^[0-9]{1,10}$/.test(value)) return false;
    const n = BigInt(value);
    return n >= 0n && n <= 1_000_000_000n;
  }, 'InQty out of range');

/** Positive input quantity string — D30 InPositiveQty */
export const InPositiveQtySchema = z
  .string()
  .regex(/^[1-9][0-9]*$/, 'InPositiveQty must be a canonical positive decimal string')
  .refine((value) => {
    if (!/^[0-9]{1,10}$/.test(value)) return false;
    const n = BigInt(value);
    return n >= 1n && n <= 1_000_000_000n;
  }, 'InPositiveQty out of range');

/** Input minor-unit money string — D30 InMinor */
export const InMinorSchema = z
  .string()
  .regex(/^(0|[1-9][0-9]*)$/, 'InMinor must be a canonical unsigned decimal string')
  .refine((value) => {
    if (!/^[0-9]{1,13}$/.test(value)) return false;
    const n = BigInt(value);
    return n >= 0n && n <= 9_000_000_000_000n;
  }, 'InMinor out of range');

const SAFE_INTEGER_MAX = 9_007_199_254_740_991;

/** Output quantity number — D30 Qty */
export const QtySchema = z.number().int().min(0).max(1_000_000_000);

/** Output minor-unit money number — D30 Minor */
export const MinorSchema = z.number().int().min(0).max(9_000_000_000_000);

/** Signed delta number — D30 Delta */
export const DeltaSchema = z.number().int().min(-1_000_000_000).max(1_000_000_000);

/** Aggregate / Count number */
export const CountSchema = z.number().int().min(0).max(SAFE_INTEGER_MAX);

/** Lowercase UUIDv4 — D30 Key / RowKey */
export const KeySchema = z
  .string()
  .regex(
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    'Key must be a lowercase UUIDv4',
  );

export const RowKeySchema = KeySchema;

/** Canonical UTC Instant — D30 Instant */
export const InstantSchema = z
  .string()
  .regex(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/,
    'Instant must be YYYY-MM-DDTHH:mm:ss.SSSZ',
  )
  .refine((value) => !Number.isNaN(Date.parse(value)), 'Instant must be a valid date/time');

/** Calendar day — D30 Day */
export const DaySchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Day must be YYYY-MM-DD')
  .refine((value) => {
    const [y, m, d] = value.split('-').map(Number) as [number, number, number];
    if (y < 1900 || y > 9999) return false;
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }, 'Day must be a valid Gregorian calendar date');

export type Id = z.infer<typeof IdSchema>;
export type Rev = z.infer<typeof RevSchema>;
export type InQty = z.infer<typeof InQtySchema>;
export type InPositiveQty = z.infer<typeof InPositiveQtySchema>;
export type InMinor = z.infer<typeof InMinorSchema>;
export type Qty = z.infer<typeof QtySchema>;
export type Minor = z.infer<typeof MinorSchema>;
export type Delta = z.infer<typeof DeltaSchema>;
export type Count = z.infer<typeof CountSchema>;
export type Key = z.infer<typeof KeySchema>;
export type RowKey = z.infer<typeof RowKeySchema>;
export type Instant = z.infer<typeof InstantSchema>;
export type Day = z.infer<typeof DaySchema>;
