import { afterEach, describe, expect, it, vi } from 'vitest';
import type { OperationMarker } from '@stockroom/contracts';
import {
  MarkerStorageFailure,
  OPERATION_STORAGE_KEY,
  readOperationMarkers,
  retainOperationMarker,
  removeOperationMarker,
} from '../src/lib/api/operationMarkers';
const marker = (n = 0): OperationMarker => ({
  version: 1,
  principalId: 'a'.repeat(24),
  workspaceId: 'b'.repeat(24),
  action: 'purchase.issue',
  sourceId: 'c'.repeat(24),
  operationKey: `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`,
  submittedAt: '2026-12-11T00:00:00.000Z',
  operationId: null,
});
afterEach(() => {
  vi.restoreAllMocks();
  sessionStorage.clear();
});
describe('P14 minimal operation recovery markers', () => {
  it('retains exactly twenty unresolved entries across access scopes without eviction', () => {
    for (let n = 0; n < 20; n++)
      retainOperationMarker({ ...marker(n), principalId: n % 2 ? 'd'.repeat(24) : 'a'.repeat(24) });
    const before = sessionStorage.getItem(OPERATION_STORAGE_KEY);
    expect(() => retainOperationMarker(marker(20))).toThrow(MarkerStorageFailure);
    expect(sessionStorage.getItem(OPERATION_STORAGE_KEY)).toBe(before);
    expect(readOperationMarkers().markers).toHaveLength(20);
  });
  it('rejects private payload fields instead of persisting them', () => {
    expect(() =>
      retainOperationMarker({
        ...marker(),
        payload: { customer: 'PRIVATE SENTINEL' },
      } as OperationMarker),
    ).toThrow();
    expect(sessionStorage.getItem(OPERATION_STORAGE_KEY)).toBeNull();
  });
  it('preserves identity on duplicate retention and removes only the exact reviewed marker', () => {
    retainOperationMarker(marker());
    retainOperationMarker(marker());
    expect(readOperationMarkers().markers).toHaveLength(1);
    removeOperationMarker({ ...marker(), sourceId: 'd'.repeat(24) });
    expect(readOperationMarkers().markers).toHaveLength(1);
    removeOperationMarker(marker());
    expect(readOperationMarkers().markers).toEqual([]);
  });
  it.each([
    'not json',
    JSON.stringify([marker(), marker()]),
    JSON.stringify([{ ...marker(), payload: 'private' }]),
    'x'.repeat(41003),
  ])('blocks new dispatch for malformed or excessive stored material', (raw) => {
    sessionStorage.setItem(OPERATION_STORAGE_KEY, raw);
    expect(readOperationMarkers().failure).not.toBeNull();
    expect(() => retainOperationMarker(marker(1))).toThrow(MarkerStorageFailure);
    expect(sessionStorage.getItem(OPERATION_STORAGE_KEY)).toBe(raw);
  });
  it('detects denied storage and writes that were silently discarded', () => {
    const write = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Denied', 'SecurityError');
    });
    expect(() => retainOperationMarker(marker())).toThrow(MarkerStorageFailure);
    write.mockImplementation(() => {});
    expect(() => retainOperationMarker(marker())).toThrow(MarkerStorageFailure);
  });
});
