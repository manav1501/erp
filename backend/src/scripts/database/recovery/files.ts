import { createHash } from 'node:crypto';
import { lstat, realpath, open, readFile, statfs, link, unlink } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { resolve, relative, isAbsolute, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import type { z } from 'zod';
import { RecoveryConfig } from './schema.js';
const repository = resolve(fileURLToPath(new URL('../../../../../', import.meta.url)));
export function inside(root: string, path: string) {
  const rel = relative(resolve(root), resolve(path));
  return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel));
}
export async function privatePath(path: string, directory = false) {
  if (!isAbsolute(path) || inside(repository, path))
    throw new RecoveryConfig('Protected operator material must be outside the repository');
  const meta = await lstat(path);
  const physical = resolve(await realpath(path)),
    logical = resolve(path);
  if (
    meta.isSymbolicLink() ||
    (directory ? !meta.isDirectory() : !meta.isFile()) ||
    (process.platform === 'win32'
      ? physical.toLowerCase() !== logical.toLowerCase()
      : physical !== logical)
  )
    throw new RecoveryConfig('Invalid protected path');
  if (process.platform === 'win32')
    await new Promise<void>((resolvePromise, reject) =>
      execFile(
        'powershell.exe',
        [
          '-NoProfile',
          '-NonInteractive',
          '-File',
          fileURLToPath(
            new URL('../../../../../ops/deployment/assert-private-path.ps1', import.meta.url),
          ),
          '-Path',
          path,
        ],
        { windowsHide: true, timeout: 5000, maxBuffer: 4096 },
        (error) =>
          error
            ? reject(new RecoveryConfig('Protected path ownership/ACL check failed'))
            : resolvePromise(),
      ),
    );
  else if (meta.uid !== process.getuid?.() || (meta.mode & 0o077) !== 0)
    throw new RecoveryConfig('Protected path ownership/permissions check failed');
  if (!directory) await privatePath(dirname(path), true);
  return meta;
}
export async function readJson<T extends z.ZodType>(
  path: string,
  schema: T,
  limit = 16_777_216,
): Promise<z.output<T>> {
  const s = await privatePath(path);
  if (s.size > limit) throw new RecoveryConfig('Protected input exceeds its limit');
  try {
    return schema.parse(JSON.parse(await readFile(path, 'utf8')) as unknown);
  } catch {
    throw new RecoveryConfig('Invalid closed operator input');
  }
}
export async function fileHash(path: string, limit: number) {
  const before = await lstat(path, { bigint: true });
  if (!before.isFile() || before.isSymbolicLink() || before.size > BigInt(limit))
    throw new RecoveryConfig('Invalid artifact');
  const h = createHash('sha256');
  let bytes = 0;
  for await (const chunk of createReadStream(path)) {
    const b = chunk as Buffer;
    bytes += b.length;
    if (bytes > limit) throw new RecoveryConfig('Artifact exceeds limit');
    h.update(b);
  }
  const after = await lstat(path, { bigint: true });
  if (
    before.ino !== after.ino ||
    before.dev !== after.dev ||
    before.size !== BigInt(bytes) ||
    before.mtimeNs !== after.mtimeNs
  )
    throw new RecoveryConfig('Artifact changed during observation');
  return { bytes, sha256: h.digest('hex') };
}
export async function exclusive(path: string, data: string | Buffer) {
  const f = await open(path, 'wx', 0o600);
  try {
    await f.writeFile(data);
    await f.sync();
  } finally {
    await f.close();
  }
}
/** No replacement semantics: a collision retains both the target and the partial file. */
export async function promote(partial: string, final: string) {
  await privatePath(partial);
  const file = await open(partial, 'r+');
  try {
    await file.sync();
  } finally {
    await file.close();
  }
  await link(partial, final);
  await unlink(partial);
}
export async function space(root: string, bytes: number) {
  await privatePath(root, true);
  const s = await statfs(root, { bigint: true });
  if (s.bavail * s.bsize < BigInt(bytes))
    throw new RecoveryConfig('Insufficient protected volume space');
}
export async function removeOwned(
  path: string,
  root: string,
  identity: { ino: bigint; dev: bigint },
) {
  if (!inside(root, path)) throw new RecoveryConfig('Cleanup target escapes owned scratch');
  const s = await lstat(path, { bigint: true });
  if (!s.isFile() || s.isSymbolicLink() || s.ino !== identity.ino || s.dev !== identity.dev)
    throw new RecoveryConfig('Cleanup ownership is uncertain');
  await unlink(path);
}
