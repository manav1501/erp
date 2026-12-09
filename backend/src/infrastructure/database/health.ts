import { performance } from 'node:perf_hooks';
import type { Db } from 'mongodb';

/** One owned primary probe at a time, including commands completing after timeout. */
export class RuntimeReadiness {
  draining = false;
  private cached = { at: -Infinity, ready: false };
  private pending: Promise<boolean> | undefined;
  private command: Promise<void> | undefined;
  private requests = new Set<Promise<void>>();

  constructor(private readonly db?: Db) {}

  trackRequest(): () => void {
    let finish!: () => void;
    const request = new Promise<void>((resolve) => {
      finish = resolve;
    });
    this.requests.add(request);
    return () => {
      this.requests.delete(request);
      finish();
    };
  }

  async ready(): Promise<boolean> {
    if (this.draining || !this.db) return false;
    if (this.pending) return this.pending;
    if (performance.now() - this.cached.at < 2_000) return this.cached.ready;
    if (this.command) return false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let successful = false;
    this.command = this.db
      .command({ hello: 1, maxTimeMS: 1_000 }, { timeoutMS: 1_000 })
      .then((hello) => {
        successful = hello.isWritablePrimary === true && typeof hello.setName === 'string';
      })
      .catch(() => undefined)
      .finally(() => {
        this.command = undefined;
      });
    this.pending = Promise.race([
      this.command.then(() => successful),
      new Promise<boolean>((resolve) => {
        timer = setTimeout(() => resolve(false), 1_000);
      }),
    ])
      .then((ready) => {
        this.cached = { at: performance.now(), ready: ready && !this.draining };
        return this.cached.ready;
      })
      .finally(() => {
        clearTimeout(timer);
        this.pending = undefined;
      });
    return this.pending;
  }

  async drain(): Promise<void> {
    this.draining = true;
    await Promise.allSettled([...this.requests, ...(this.command ? [this.command] : [])]);
  }
}

export async function probeDatabaseReachable(db: Db): Promise<{ reachable: boolean }> {
  return { reachable: await new RuntimeReadiness(db).ready() };
}
