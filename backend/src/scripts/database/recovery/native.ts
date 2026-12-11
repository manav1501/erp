import { spawn, execFile } from 'node:child_process';
import { Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { Readable, Writable } from 'node:stream';
import { fileHash } from './files.js';
import { RecoveryConfig, type Profile, LIMITS } from './schema.js';
export class Job {
  readonly abort = new AbortController();
  private readonly deadline = Date.now() + LIMITS.jobMs;
  private readonly timer = setTimeout(() => this.abort.abort(), LIMITS.jobMs);
  remaining = () => {
    const left = this.deadline - Date.now();
    if (left <= 0 || this.abort.signal.aborted) throw new Error('Operator job deadline reached');
    return Math.min(left, 5000);
  };
  close() {
    clearTimeout(this.timer);
  }
}
export const childEnv = (scratch: string): NodeJS.ProcessEnv => ({
  PATH: process.env.PATH ?? '',
  ...(process.env.SystemRoot ? { SystemRoot: process.env.SystemRoot } : {}),
  TEMP: scratch,
  TMP: scratch,
  TMPDIR: scratch,
});
export async function tools(profile: Profile) {
  for (const tool of Object.values(profile.tools)) {
    if ((await fileHash(tool.path, 268_435_456)).sha256 !== tool.sha256)
      throw new RecoveryConfig('Operator executable fingerprint differs');
    await new Promise<void>((resolve, reject) =>
      execFile(
        tool.path,
        ['--version'],
        { windowsHide: true, timeout: 5000, maxBuffer: 16_384, env: childEnv(profile.scratchRoot) },
        (err, stdout, stderr) => {
          const version = (stdout + ' ' + stderr).match(/\b(?:100\.20\.1|1\.3\.2)\b/g);
          if (err || !version?.includes(tool.version))
            reject(new RecoveryConfig('Operator utility version differs'));
          else resolve();
        },
      ),
    );
  }
}
export function bounded(limit: number) {
  let bytes = 0;
  return new Transform({
    transform(chunk: Buffer, _encoding, done) {
      bytes += chunk.length;
      if (bytes > limit) done(new Error('Native stream exceeds its bound'));
      else done(null, chunk);
    },
  });
}
export function child(path: string, args: string[], job: Job, scratch: string) {
  job.remaining();
  const process = spawn(path, args, {
    shell: false,
    windowsHide: true,
    env: childEnv(scratch),
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  process.stdin.on('error', () => job.abort.abort());
  let errorBytes = 0;
  process.stderr.on('data', (chunk: Buffer) => {
    errorBytes += chunk.length;
    if (errorBytes > 16384) job.abort.abort();
  });
  let escalation: ReturnType<typeof setTimeout> | undefined;
  const stop = () => {
    process.kill();
    escalation = setTimeout(() => process.kill('SIGKILL'), 2000);
  };
  job.abort.signal.addEventListener('abort', stop, { once: true });
  const done = new Promise<void>((resolve, reject) => {
    let failed = false;
    process.once('error', () => {
      failed = true;
    });
    process.once('close', (code) => {
      job.abort.signal.removeEventListener('abort', stop);
      clearTimeout(escalation);
      if (failed || code !== 0 || errorBytes > 16384)
        reject(new Error('Native utility failed; target/artifacts remain quarantined'));
      else resolve();
    });
  });
  // Attach a handler immediately; callers still await the same outcome after all streams settle.
  void done.catch(() => job.abort.abort());
  return { process, done, stop };
}
export async function transfer(input: Readable, output: Writable, limit: number, job: Job) {
  await pipeline(input, bounded(limit), output, { signal: job.abort.signal });
}
export async function settled(promises: Promise<unknown>[], job: Job) {
  const results = await Promise.allSettled(
    promises.map((p) =>
      p.catch((error) => {
        job.abort.abort();
        throw error;
      }),
    ),
  );
  if (results.some((r) => r.status === 'rejected'))
    throw new Error('Operator stream/process outcome failed; preserve the quarantined set');
}
