import { createReadStream, createWriteStream } from 'node:fs';
import { lstat, mkdtemp, rmdir, readFile, rename, chmod } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { Readable, Writable } from 'node:stream';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import type { z } from 'zod';
import {
  CatalogSchema,
  ManifestSchema,
  ReceiptSchema,
  RecoveryConfig,
  RecoveryConflict,
  LIMITS,
  type Profile,
} from './schema.js';
import { exclusive, fileHash, privatePath, promote, readJson, removeOwned } from './files.js';
import { child, settled, transfer, type Job } from './native.js';
import { reviewedRecipients } from './context.js';

export class Scratch {
  private readonly owned: { path: string; ino: bigint; dev: bigint }[] = [];
  private constructor(readonly root: string) {}
  static async create(profile: Profile) {
    const root = await mkdtemp(join(profile.scratchRoot, 'stockroom-'));
    if (process.platform !== 'win32') await chmod(root, 0o700);
    await privatePath(root, true);
    return new Scratch(root);
  }
  async write(name: string, content: Buffer | string) {
    if (!/^[a-zA-Z0-9.-]+$/.test(name)) throw new RecoveryConfig('Invalid scratch identity');
    const path = join(this.root, name);
    await exclusive(path, content);
    await this.claim(path);
    return path;
  }
  async claim(path: string) {
    const s = await lstat(path, { bigint: true });
    this.owned.push({ path, ino: s.ino, dev: s.dev });
  }
  async close() {
    for (const file of [...this.owned].reverse()) await removeOwned(file.path, this.root, file);
    // Never recurse: unexpected files or ownership changes preserve the directory.
    await rmdir(this.root);
  }
}
export async function encrypt(
  profile: Profile,
  input: Readable,
  destination: string,
  limit: number,
  job: Job,
) {
  const recipients = await reviewedRecipients(profile);
  const age = child(
    profile.tools.age.path,
    ['--encrypt', ...recipients.flatMap((recipient) => ['--recipient', recipient])],
    job,
    profile.scratchRoot,
  );
  await settled(
    [
      transfer(input, age.process.stdin, limit, job),
      transfer(
        age.process.stdout,
        createWriteStream(destination, { flags: 'wx', mode: 0o600 }),
        limit,
        job,
      ),
      age.done,
    ],
    job,
  );
  return fileHash(destination, limit);
}
export async function decrypt(
  profile: Profile,
  file: string,
  output: Writable,
  limit: number,
  job: Job,
  expected?: { bytes: number; sha256: string },
) {
  const age = child(
    profile.tools.age.path,
    ['--decrypt', '--identity', profile.identityFile],
    job,
    profile.scratchRoot,
  );
  const input = createReadStream(file),
    digest = createHash('sha256');
  let count = 0;
  input.on('data', (chunk) => {
    const data = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    count += data.length;
    digest.update(data);
  });
  await settled(
    [
      transfer(input, age.process.stdin, limit, job),
      transfer(age.process.stdout, output, limit, job),
      age.done,
    ],
    job,
  );
  const actual = digest.digest('hex');
  if (expected && (count !== expected.bytes || actual !== expected.sha256))
    throw new RecoveryConflict('Authenticated stream differs from trusted artifact provenance');
}
export const discard = () =>
  new Writable({
    write(_chunk, _encoding, callback) {
      callback();
    },
  });
export async function manifest(
  profile: Profile,
  path: string,
  job: Job,
  expected?: { bytes: number; sha256: string },
) {
  const pieces: Buffer[] = [];
  await decrypt(
    profile,
    path,
    new Writable({
      write(chunk: Buffer, _encoding, callback) {
        pieces.push(Buffer.from(chunk));
        callback();
      },
    }),
    LIMITS.manifest,
    job,
    expected,
  );
  try {
    return ManifestSchema.parse(JSON.parse(Buffer.concat(pieces).toString('utf8')) as unknown);
  } catch {
    throw new RecoveryConfig('Authenticated manifest has an invalid closed contract');
  }
}
export async function collision(profile: Profile, backupId: string) {
  const catalog = await readJson(profile.catalogFile, CatalogSchema);
  if (catalog.entries.some((e) => e.backupId === backupId))
    throw new RecoveryConflict('Backup identity already exists in trusted catalog');
  for (const root of profile.encryptedRoots)
    for (const suffix of ['archive.gz.age', 'manifest.json.age', 'receipt.json'])
      for (const ending of ['', '.partial']) {
        try {
          await lstat(join(root, `${backupId}.${suffix}${ending}`));
        } catch (error) {
          if ((error as NodeJS.ErrnoException).code === 'ENOENT') continue;
          throw error;
        }
        throw new RecoveryConflict('Backup identity collides with retained artifacts');
      }
}
export async function trustedSet(
  profile: Profile,
  backupId: string,
  sourceFingerprint: string,
  job: Job,
) {
  const catalog = await readJson(profile.catalogFile, CatalogSchema),
    entry = catalog.entries.find((e) => e.backupId === backupId);
  if (
    !entry ||
    !['CAPTURED', 'VERIFIED'].includes(entry.state) ||
    !isDeepStrictEqual(entry.copies, profile.encryptedRoots)
  )
    throw new RecoveryConfig('Independent trusted catalog does not authorize this set');
  let receipt: z.output<typeof ReceiptSchema> | undefined;
  for (const root of profile.encryptedRoots) {
    const path = join(root, `${backupId}.receipt.json`);
    await privatePath(path);
    if ((await fileHash(path, LIMITS.manifest)).sha256 !== entry.receiptSha256)
      throw new RecoveryConfig('Trusted receipt fingerprint differs');
    const r = await readJson(path, ReceiptSchema);
    if (
      r.backupId !== backupId ||
      r.sourceFingerprint !== sourceFingerprint ||
      r.recipientSetFingerprint !== profile.recipientSetFingerprint ||
      (receipt && !isDeepStrictEqual(receipt, r))
    )
      throw new RecoveryConfig('Artifact receipt binding differs');
    for (const artifact of [r.archive, r.manifest]) {
      const file = join(root, artifact.filename);
      await privatePath(file);
      const observed = await fileHash(
        file,
        artifact === r.archive ? LIMITS.archive : LIMITS.manifest,
      );
      if (observed.bytes !== artifact.bytes || observed.sha256 !== artifact.sha256)
        throw new RecoveryConflict('Encrypted artifact copy differs');
    }
    // Both encrypted copies are authenticated through EOF, not merely header-checked.
    await decrypt(
      profile,
      join(root, r.archive.filename),
      discard(),
      LIMITS.archive,
      job,
      r.archive,
    );
    const m = await manifest(profile, join(root, r.manifest.filename), job, r.manifest);
    if (
      m.backupId !== backupId ||
      m.sourceFingerprint !== sourceFingerprint ||
      m.releaseId !== r.releaseId ||
      m.stateTime !== r.stateTime ||
      m.captureCompletedAt !== r.completedAt
    )
      throw new RecoveryConfig('Encrypted manifest binding differs');
    receipt = r;
  }
  if (!receipt) throw new RecoveryConfig('Missing protected receipt');
  const m = await manifest(
    profile,
    join(profile.encryptedRoots[0], receipt.manifest.filename),
    job,
    receipt.manifest,
  );
  return {
    entry,
    receipt,
    manifest: m,
    archive: join(profile.encryptedRoots[0], receipt.archive.filename),
  };
}
export async function replicate(
  profile: Profile,
  receipt: z.output<typeof ReceiptSchema>,
  job: Job,
) {
  for (const part of [
    receipt.archive,
    receipt.manifest,
    {
      filename: `${receipt.backupId}.receipt.json`,
      ...(await fileHash(
        join(profile.encryptedRoots[0], `${receipt.backupId}.receipt.json`),
        LIMITS.manifest,
      )),
    },
  ]) {
    const final = join(profile.encryptedRoots[1], part.filename),
      partial = final + '.partial';
    await transfer(
      createReadStream(join(profile.encryptedRoots[0], part.filename)),
      createWriteStream(partial, { flags: 'wx', mode: 0o600 }),
      part.bytes,
      job,
    );
    const copy = await fileHash(partial, part.bytes);
    if (copy.sha256 !== part.sha256 || copy.bytes !== part.bytes)
      throw new RecoveryConflict('Custody copy differs');
    await promote(partial, final);
  }
}
export function json(value: unknown) {
  return JSON.stringify(value) + '\n';
}
export function sha(content: string | Buffer) {
  return createHash('sha256').update(content).digest('hex');
}
export async function appendCaptured(profile: Profile, receipt: z.output<typeof ReceiptSchema>) {
  // Exclusive cooperative lock and content check; the parent is independently protected.
  const lock = profile.catalogFile + '.lock';
  await exclusive(lock, receipt.backupId);
  const identity = await lstat(lock, { bigint: true });
  try {
    const before = await fileHash(profile.catalogFile, LIMITS.manifest),
      catalog = await readJson(profile.catalogFile, CatalogSchema);
    if (catalog.entries.some((e) => e.backupId === receipt.backupId))
      throw new RecoveryConflict('Catalog identity collision');
    catalog.entries.push({
      backupId: receipt.backupId,
      receiptSha256: sha(
        await readFile(join(profile.encryptedRoots[0], `${receipt.backupId}.receipt.json`)),
      ),
      state: 'CAPTURED',
      copies: profile.encryptedRoots,
      retention: 'daily',
      hold: false,
      verification: null,
    });
    CatalogSchema.parse(catalog);
    if ((await fileHash(profile.catalogFile, LIMITS.manifest)).sha256 !== before.sha256)
      throw new RecoveryConflict('Trusted catalog changed');
    const pending = profile.catalogFile + '.' + receipt.backupId + '.partial';
    await exclusive(pending, json(catalog));
    if ((await fileHash(profile.catalogFile, LIMITS.manifest)).sha256 !== before.sha256)
      throw new RecoveryConflict('Trusted catalog changed before promotion');
    // Same-directory atomic replacement under the external cooperative lock. All older
    // entries survive; a crash leaves the old catalog or the complete new catalog.
    await rename(pending, profile.catalogFile);
  } finally {
    await removeOwned(lock, dirname(profile.catalogFile), identity);
  }
}
export const bytes = (value: unknown) => Readable.from([Buffer.from(json(value))]);
