import { z } from 'zod';

/** Supported currency codes and minor units — D29 */
export const CURRENCY_CATALOG = {
  INR: 2,
  USD: 2,
  EUR: 2,
  GBP: 2,
  CAD: 2,
  AUD: 2,
  SGD: 2,
  AED: 2,
  JPY: 0,
} as const;

export type CurrencyCode = keyof typeof CURRENCY_CATALOG;

export const CurrencyCodeSchema = z.enum([
  'INR',
  'USD',
  'EUR',
  'GBP',
  'CAD',
  'AUD',
  'SGD',
  'AED',
  'JPY',
]);

export const CurrencySchema = z
  .object({
    code: CurrencyCodeSchema,
    minorUnit: z.union([z.literal(0), z.literal(2)]),
  })
  .strict()
  .superRefine((value, ctx) => {
    const expected = CURRENCY_CATALOG[value.code];
    if (value.minorUnit !== expected) {
      ctx.addIssue({
        code: 'custom',
        message: `Currency ${value.code} requires minorUnit ${expected}`,
        path: ['minorUnit'],
      });
    }
  });

export const CountryCodeSchema = z.enum([
  'IN',
  'US',
  'GB',
  'DE',
  'FR',
  'CA',
  'AU',
  'SG',
  'AE',
  'JP',
]);

export type Currency = z.infer<typeof CurrencySchema>;
export type CountryCode = z.infer<typeof CountryCodeSchema>;
