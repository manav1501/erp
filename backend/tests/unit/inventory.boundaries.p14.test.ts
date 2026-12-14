import { salesTarget } from '../../src/modules/sales/salesDraftService.js';
import { ObjectId } from 'mongodb';
import { describe, expect, it } from 'vitest';
import { BSON, Double, Int32, Long } from 'mongodb';
import {
  canonicalIntentJson,
  freezePosting,
  verifyFrozenPosting,
} from '../../src/modules/inventory/postingIntent.js';
import { localDayStart, eventDateRange } from '../../src/modules/inventory/localDay.js';
import { safeCsvText } from '../../src/modules/reports/csvEncoding.js';
import { canonical } from '../../src/scripts/database/recovery/reconcile.js';

describe('P14 canonical intent and recovery digest boundaries', () => {
  it('canonicalizes key order while retaining array order, null and field presence', () => {
    expect(canonicalIntentJson({ z: 0, a: [null, 2, 1] })).toBe('{"a":[null,2,1],"z":0}');
    expect(canonicalIntentJson({ '10': 1, '2': 2 })).toBe('{"10":1,"2":2}');
    expect(canonicalIntentJson({ x: null })).not.toBe(canonicalIntentJson({}));
  });
  it.each([
    NaN,
    Infinity,
    1.5,
    9007199254740992,
    BigInt(1),
    undefined,
    new Date(),
    Array(2),
    '\ud800',
  ])('rejects a noncanonical value', (v) => expect(() => canonicalIntentJson(v)).toThrow());
  it('rejects cycles without confusing shared finite subtrees with cycles', () => {
    const cycle: { next?: unknown } = {};
    cycle.next = cycle;
    expect(() => canonicalIntentJson(cycle)).toThrow();
    const shared = { a: 1 };
    expect(canonicalIntentJson([shared, shared])).toBe('[{"a":1},{"a":1}]');
  });
  it('freezes a validated submission independently of the mutable form input', () => {
    const input = { expectedRevision: '1' };
    const frozen = freezePosting({
      action: 'purchase.issue',
      workspaceId: 'a'.repeat(24),
      sourceId: 'b'.repeat(24),
      operationKey: '00000000-0000-4000-8000-000000000001',
      input,
    });
    input.expectedRevision = '2';
    expect(frozen.input.expectedRevision).toBe('1');
    expect(() => verifyFrozenPosting(frozen)).not.toThrow();
    expect(() => verifyFrozenPosting({ ...frozen, input: { expectedRevision: '2' } })).toThrow();
  });
  it('preserves distinct BSON numeric types and recursively sorted recovery keys', () => {
    expect(canonical({ x: Long.fromString('9007199254740991') }).toString()).toBe(
      '{"x":{"$numberLong":"9007199254740991"}}',
    );
    expect(canonical({ x: new Double(1) })).not.toEqual(canonical({ x: new Int32(1) }));
    expect(canonical({ z: { b: null, a: 1 }, a: [] })).toEqual(
      canonical({ a: [], z: { a: 1, b: null } }),
    );
    expect(BSON.calculateObjectSize({ x: Long.ONE })).toBeGreaterThan(0);
  });
});
describe('P14 calendar boundaries', () => {
  it('uses the workspace day in India instead of UTC midnight', () => {
    expect(localDayStart('2026-12-11', 'Asia/Kolkata').toISOString()).toBe(
      '2026-12-10T18:30:00.000Z',
    );
  });
  it.each([
    ['2026-03-08', 23],
    ['2026-11-01', 25],
  ] as const)('handles the %s New York DST day', (day, hours) => {
    const r = eventDateRange(day, day, 'America/New_York');
    expect(r.$lt!.getTime() - r.$gte!.getTime()).toBe(hours * 3600000);
  });
  it('rejects nonexistent dates, skipped calendar days, invalid zones and reversed ranges', () => {
    expect(() => localDayStart('2026-02-30', 'UTC')).toThrow();
    expect(() => localDayStart('2011-12-30', 'Pacific/Apia')).toThrow();
    expect(() => localDayStart('2026-12-11', 'Missing/Zone')).toThrow();
    expect(() => eventDateRange('2026-12-12', '2026-12-10', 'UTC')).toThrow();
  });
});
describe('P14 CSV formula guards', () => {
  it.each(['=1+1', ' +SUM(A1)', '\ttext', '\rtext', '\ntext', '\u200b＠SUM(A1)', '－1'])(
    'quotes dangerous user text %j',
    (text) => expect(safeCsvText(text)).toBe("'" + text),
  );
  it('preserves ordinary text for the CSV serializer to quote', () =>
    expect(safeCsvText('Paper, "A4"')).toBe('Paper, "A4"'));
});

describe('P14 sales conflict context', () => {
  it('links the sales resource rather than a purchase resource', () => {
    const id = new ObjectId('a'.repeat(24));
    expect(salesTarget({ _id: id, reference: 'SO-AAAAAAAAAAAAAAAAAAAAAAAA' })).toEqual({
      kind: 'salesOrder',
      id: id.toHexString(),
      reference: 'SO-AAAAAAAAAAAAAAAAAAAAAAAA',
      parentId: null,
    });
  });
});
