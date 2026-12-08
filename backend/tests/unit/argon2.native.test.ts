import { describe, expect, it } from 'vitest';
import argon2 from 'argon2';

describe('argon2 native smoke', () => {
  it('hashes and verifies on this platform', async () => {
    const hash = await argon2.hash('stockroom-foundation-smoke', {
      type: argon2.argon2id,
    });
    await expect(argon2.verify(hash, 'stockroom-foundation-smoke')).resolves.toBe(true);
    await expect(argon2.verify(hash, 'wrong-password')).resolves.toBe(false);
  }, 30_000);
});
