import {
  CurrencySchema,
  DaySchema,
  DeltaSchema,
  InMinorSchema,
  InQtySchema,
  MinorSchema,
  QtySchema,
  type Currency,
} from '@stockroom/contracts';

export type ParsedField<T> = { kind: 'blank' } | { kind: 'invalid' } | { kind: 'value'; value: T };

// Quantity and money parse to canonical wire strings, not floating-point numbers.
export function parseQuantity(raw: string): ParsedField<string> {
  if (raw === '') return { kind: 'blank' };
  // Validate the syntax and bound the length before the contract's BigInt refinement.
  if (!/^(0|[1-9][0-9]{0,9})$/.test(raw)) return { kind: 'invalid' };
  const parsed = InQtySchema.safeParse(raw);
  return parsed.success ? { kind: 'value', value: parsed.data } : { kind: 'invalid' };
}

export function formatQuantity(value: number | null, signed = false): string {
  if (value === null) return '';
  // Deltas/variances can be negative; unsigned QtySchema would throw on display.
  const useSigned = signed || value < 0;
  const quantity = (useSigned ? DeltaSchema : QtySchema).parse(value);
  return signed && quantity > 0 ? `+${quantity}` : String(quantity);
}

export function parseMoney(raw: string, currency: Currency): ParsedField<string> {
  if (raw === '') return { kind: 'blank' };
  const { minorUnit } = CurrencySchema.parse(currency);
  const parts = /^(0|[1-9][0-9]{0,12})(?:\.([0-9]{1,2}))?$/.exec(raw);
  const whole = parts?.[1];
  const fraction = parts?.[2] ?? '';
  if (whole === undefined || fraction.length > minorUnit) return { kind: 'invalid' };
  const minor = (whole + fraction.padEnd(minorUnit, '0')).replace(/^0+(?=\d)/, '');
  const parsed = InMinorSchema.safeParse(minor);
  return parsed.success ? { kind: 'value', value: parsed.data } : { kind: 'invalid' };
}

export function formatMoneyInput(minor: number | null, minorUnit: 0 | 1 | 2 | 3): string {
  if (minor === null) return '';
  const value = String(MinorSchema.parse(minor));
  if (minorUnit === 0) return value;
  const digits = value.padStart(minorUnit + 1, '0');
  return `${digits.slice(0, -minorUnit)}.${digits.slice(-minorUnit)}`;
}

export function formatMoney(minor: number | null, currency: Currency): string {
  const { code, minorUnit } = CurrencySchema.parse(currency);
  return minor === null ? '' : `${code} ${formatMoneyInput(minor, minorUnit)}`;
}

export function parseDateOnly(raw: string): ParsedField<string> {
  if (raw === '') return { kind: 'blank' };
  const parsed = DaySchema.safeParse(raw);
  return parsed.success ? { kind: 'value', value: parsed.data } : { kind: 'invalid' };
}

export function formatDateOnly(day: string | null): string {
  return day === null ? '' : DaySchema.parse(day);
}
