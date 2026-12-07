import { describe, expect, it } from 'vitest';
import {
  CurrencySchema,
  DaySchema,
  IdSchema,
  InMinorSchema,
  InQtySchema,
  InstantSchema,
  KeySchema,
  ProblemDetailsSchema,
  QtySchema,
  RevSchema,
} from '../src/index.js';

describe('IdSchema', () => {
  it('accepts canonical ObjectId hex', () => {
    expect(IdSchema.parse('507f1f77bcf86cd799439011')).toBe('507f1f77bcf86cd799439011');
  });

  it('rejects uppercase, short, and non-hex values', () => {
    expect(() => IdSchema.parse('507F1F77BCF86CD799439011')).toThrow();
    expect(() => IdSchema.parse('507f1f77bcf86cd79943901')).toThrow();
    expect(() => IdSchema.parse('not-an-object-id!!!!!!')).toThrow();
  });
});

describe('InQtySchema / QtySchema', () => {
  it('accepts canonical zero and max', () => {
    expect(InQtySchema.parse('0')).toBe('0');
    expect(InQtySchema.parse('1000000000')).toBe('1000000000');
    expect(QtySchema.parse(0)).toBe(0);
    expect(QtySchema.parse(1_000_000_000)).toBe(1_000_000_000);
  });

  it('rejects leading zeros, scientific notation, fractions, and overflow', () => {
    expect(() => InQtySchema.parse('01')).toThrow();
    expect(() => InQtySchema.parse('1e3')).toThrow();
    expect(() => InQtySchema.parse('')).toThrow();
    expect(() => InQtySchema.parse('1000000001')).toThrow();
    expect(() => QtySchema.parse(1.5)).toThrow();
    expect(() => QtySchema.parse(-1)).toThrow();
  });
});

describe('InMinorSchema', () => {
  it('accepts zero and max minor units', () => {
    expect(InMinorSchema.parse('0')).toBe('0');
    expect(InMinorSchema.parse('9000000000000')).toBe('9000000000000');
  });

  it('rejects overflow and noncanonical forms', () => {
    expect(() => InMinorSchema.parse('9000000000001')).toThrow();
    expect(() => InMinorSchema.parse('00')).toThrow();
  });
});

describe('RevSchema / KeySchema / InstantSchema / DaySchema', () => {
  it('accepts valid revision, key, instant, and day', () => {
    expect(RevSchema.parse('1')).toBe('1');
    expect(KeySchema.parse('550e8400-e29b-41d4-a716-446655440000')).toBe(
      '550e8400-e29b-41d4-a716-446655440000',
    );
    expect(InstantSchema.parse('2026-12-07T06:21:00.000Z')).toBe('2026-12-07T06:21:00.000Z');
    expect(DaySchema.parse('2026-12-07')).toBe('2026-12-07');
  });

  it('rejects invalid shapes', () => {
    expect(() => RevSchema.parse('0')).toThrow();
    expect(() => KeySchema.parse('550e8400-e29b-11d4-a716-446655440000')).toThrow();
    expect(() => InstantSchema.parse('2026-12-07T06:21:00Z')).toThrow();
    expect(() => DaySchema.parse('2026-13-40')).toThrow();
  });
});

describe('CurrencySchema', () => {
  it('accepts matching code/minorUnit pairs', () => {
    expect(CurrencySchema.parse({ code: 'INR', minorUnit: 2 })).toEqual({
      code: 'INR',
      minorUnit: 2,
    });
    expect(CurrencySchema.parse({ code: 'JPY', minorUnit: 0 })).toEqual({
      code: 'JPY',
      minorUnit: 0,
    });
  });

  it('rejects mismatched minorUnit, unknown code, and extra fields', () => {
    expect(() => CurrencySchema.parse({ code: 'JPY', minorUnit: 2 })).toThrow();
    expect(() => CurrencySchema.parse({ code: 'XXX', minorUnit: 2 })).toThrow();
    expect(() => CurrencySchema.parse({ code: 'USD', minorUnit: 2, extra: true })).toThrow();
  });
});

describe('ProblemDetailsSchema', () => {
  it('accepts a minimal valid problem document', () => {
    const problem = ProblemDetailsSchema.parse({
      type: 'about:blank',
      title: 'Unprocessable Entity',
      status: 422,
      detail: 'Input invalid',
      instance: 'urn:uuid:550e8400-e29b-41d4-a716-446655440000',
      code: 'INPUT_INVALID',
      requestId: '550e8400-e29b-41d4-a716-446655440000',
      attemptOutcome: 'notAdmitted',
      errors: [
        {
          path: '/quantity',
          code: 'INVALID',
          message: 'Quantity must be a whole unit',
          lineId: null,
        },
      ],
      errorsTruncated: false,
      context: null,
    });
    expect(problem.code).toBe('INPUT_INVALID');
  });
});
