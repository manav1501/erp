import { randomBytes } from 'node:crypto';
import argon2 from 'argon2';
import { ProvisionPasswordSchema } from '@stockroom/contracts';

const parameters = {
  type: argon2.argon2id,
  memoryCost: 19_456,
  timeCost: 2,
  parallelism: 1,
  hashLength: 32,
} as const;

export async function hashOwnerPassword(input: string): Promise<string> {
  return argon2.hash(ProvisionPasswordSchema.parse(input), {
    ...parameters,
    salt: randomBytes(16),
  });
}

export function makeDummyHash(): Promise<string> {
  return hashOwnerPassword(randomBytes(32).toString('base64url'));
}

export async function verifyPassword(hash: string, password: string): Promise<boolean> {
  if (!hash.startsWith('$argon2id$')) throw new Error('Unsupported credential format');
  return argon2.verify(hash, password);
}
