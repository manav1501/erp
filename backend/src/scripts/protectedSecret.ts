import { readFile, lstat } from 'node:fs/promises';
import { isAbsolute } from 'node:path';
export async function readSecret(name: string, env = process.env): Promise<string> {
  const value = env[name];
  const filename = env[name + '_FILE'];
  if ((value === undefined) === (filename === undefined))
    throw new Error('Supply exactly one secret source');
  if (value !== undefined) return value;
  if (!filename || !isAbsolute(filename))
    throw new Error('A protected absolute secret file is required');
  const metadata = await lstat(filename);
  if (!metadata.isFile() || metadata.size > 16_384)
    throw new Error('Invalid protected secret file');
  const content = await readFile(filename);
  if (
    content.length > 16_384 ||
    (content[0] === 0xef && content[1] === 0xbb && content[2] === 0xbf)
  ) {
    throw new Error('Invalid protected secret file');
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(content);
}
