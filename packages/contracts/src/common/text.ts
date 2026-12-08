import { z } from 'zod';

/** Unicode text without control characters — D30 Text(n). */
export function textSchema(max: number, min = 1) {
  return z.string().refine((value) => {
    const length = [...value].length;
    return length >= min && length <= max && !/[\p{Cc}\p{Cs}\u2028\u2029]/u.test(value);
  }, `Text must be ${min}–${max} code points without control characters`);
}

/** Trim + NFC then Text(n). */
export function normalizedText(max: number, min = 1) {
  return z
    .string()
    .transform((value) => value.trim().normalize('NFC'))
    .pipe(textSchema(max, min));
}

/** Optional nullable normalized text: blank/whitespace → null. */
export function nullableNormalizedText(max: number, min = 1) {
  return z.union([
    z.null(),
    z
      .string()
      .transform((value) => {
        const normalized = value.trim().normalize('NFC');
        return normalized.length === 0 ? null : normalized;
      })
      .pipe(z.union([z.null(), textSchema(max, min)])),
  ]);
}

/**
 * Canonical location/SKU code — D14/D16.
 * Trim, uppercase ASCII letters, then `[A-Z0-9][A-Z0-9._-]{0,63}`.
 */
export const CodeSchema = z
  .string()
  .transform((value) =>
    value
      .trim()
      .replace(/[a-z]/g, (char) => char.toUpperCase()),
  )
  .pipe(
    z
      .string()
      .regex(
        /^[A-Z0-9][A-Z0-9._-]{0,63}$/,
        'Code must be 1–64 characters matching [A-Z0-9][A-Z0-9._-]{0,63}',
      ),
  );

export type Code = z.infer<typeof CodeSchema>;
