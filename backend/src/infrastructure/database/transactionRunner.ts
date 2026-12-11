import { randomInt } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { setTimeout as delay } from 'node:timers/promises';
import {
  MongoError,
  MongoNetworkError,
  MongoOperationTimeoutError,
  MongoServerSelectionError,
  MongoServerError,
  MongoWriteConcernError,
  type ClientSession,
  type MongoClient,
} from 'mongodb';

export const CORE_TRANSACTION_BUDGETS = {
  maxAttempts: 3,
  maxCommitCalls: 3,
  bodyMs: 8_000,
  responseMs: 15_000,
  minCommitRemainingMs: 2_500,
  commitTimeoutMs: 2_000,
  readBudgetMs: 5_000,
} as const;

export class TransactionDeadline extends Error {
  constructor() {
    super('Database transaction deadline exhausted');
  }
}
/** Explicit, definite pre-commit contention; never used for ambiguous commits. */
export class CoreRetryableConflict extends Error {}

export type CoreTransactionResult<T> =
  | { status: 'committed'; value: T; attempts: number }
  | { status: 'aborted' | 'unknown'; error: unknown; attempts: number };

export type CoreTransactionWork<T> = (
  session: ClientSession,
  remainingBodyMs: () => number,
) => Promise<T>;

const pendingByClient = new WeakMap<MongoClient, Set<Promise<unknown>>>();
const uncertainClients = new WeakSet<MongoClient>();

/** Cleanup cannot erase evidence for an outcome the runner could not determine. */
export function hasUncertainTransactions(client: MongoClient): boolean {
  return uncertainClients.has(client);
}

export async function drainCoreTransactions(client: MongoClient): Promise<void> {
  const pending = pendingByClient.get(client);
  if (pending) await Promise.allSettled(pending);
}

function retryBody(error: unknown): boolean {
  return (
    error instanceof CoreRetryableConflict ||
    (error instanceof MongoError && error.hasErrorLabel('TransientTransactionError'))
  );
}

function ambiguousCommit(error: unknown): boolean {
  // The locked driver labels ambiguous commit and transport responses. An
  // unexpected exception after dispatch cannot establish a definite abort.
  return (
    !(error instanceof MongoServerError) ||
    error.hasErrorLabel('UnknownTransactionCommitResult') ||
    error instanceof MongoNetworkError ||
    error instanceof MongoOperationTimeoutError ||
    error instanceof MongoServerSelectionError ||
    error instanceof MongoWriteConcernError
  );
}

async function pause(backoff: number, deadline: number, minimumRemaining = 0): Promise<boolean> {
  const wait = backoff + randomInt(26);
  if (deadline - performance.now() < wait + minimumRemaining) return false;
  await delay(wait);
  return true;
}

export async function runCoreTransaction<T>(
  client: MongoClient,
  work: CoreTransactionWork<T>,
  options: {
    admittedAt?: number;
    kind?: 'mutation' | 'read';
    readBudgetMs?: 2_000 | 5_000;
    deadlineAt?: number;
    onLateResult?: (status: CoreTransactionResult<T>['status']) => void;
    onSettled?: () => void;
  } = {},
): Promise<CoreTransactionResult<T>> {
  const start = options.admittedAt ?? performance.now();
  const readsOnly = options.kind === 'read';
  const budget = CORE_TRANSACTION_BUDGETS;
  const responseDeadline = Math.min(
    options.deadlineAt ?? Infinity,
    start + (readsOnly ? (options.readBudgetMs ?? budget.readBudgetMs) : budget.responseMs),
  );
  const bodyDeadline = readsOnly ? responseDeadline : start + budget.bodyMs;
  const commitReserve = readsOnly ? 0 : budget.minCommitRemainingMs;
  let attempts = 0;
  let commitPossible = false;
  let closed = false;
  let accepted: { value: T } | undefined;

  const remainingBodyMs = () => {
    const remaining = Math.floor(bodyDeadline - performance.now());
    if (closed || remaining < 1) throw new TransactionDeadline();
    return remaining;
  };
  async function execute(): Promise<CoreTransactionResult<T>> {
    let error: unknown = new TransactionDeadline();
    while (!closed && performance.now() < bodyDeadline && attempts < budget.maxAttempts) {
      const session = client.startSession();
      attempts += 1;
      try {
        session.startTransaction({
          readPreference: 'primary',
          readConcern: { level: 'snapshot' },
          writeConcern: { w: 'majority', j: true },
          maxCommitTimeMS: budget.commitTimeoutMs,
        });
        const value = await work(session, remainingBodyMs);
        remainingBodyMs();
        for (let call = 1; call <= budget.maxCommitCalls; call += 1) {
          if (closed || responseDeadline - performance.now() < commitReserve) break;
          const hadUnresolvedCommit = commitPossible;
          commitPossible = true;
          try {
            await session.commitTransaction();
            accepted = { value };
            return { status: 'committed', value, attempts };
          } catch (commitError) {
            error = commitError;
            if (!hadUnresolvedCommit && !ambiguousCommit(commitError)) {
              commitPossible = false;
              throw commitError;
            }
            if (
              !ambiguousCommit(commitError) ||
              call === budget.maxCommitCalls ||
              !(await pause(call === 1 ? 50 : 150, responseDeadline, commitReserve))
            )
              break;
          }
        }
        if (commitPossible) return { status: 'unknown', error, attempts };
        throw new TransactionDeadline();
      } catch (attemptError) {
        error = attemptError;
        if (!retryBody(error) || attempts >= budget.maxAttempts) {
          return { status: 'aborted', error, attempts };
        }
      } finally {
        if (!commitPossible && session.inTransaction()) {
          await session.abortTransaction().catch(() => undefined);
        }
        await session.endSession().catch(() => undefined);
      }
      if (!(await pause(attempts === 1 ? 25 : 75, bodyDeadline))) break;
    }
    return { status: 'aborted', error, attempts };
  }

  const pending = pendingByClient.get(client) ?? new Set<Promise<unknown>>();
  pendingByClient.set(client, pending);
  const running = execute().catch((error: unknown): CoreTransactionResult<T> => ({
    status: commitPossible ? 'unknown' : 'aborted',
    error,
    attempts,
  }));
  pending.add(running);
  void running
    .then((result) => {
      pending.delete(running);
      options.onSettled?.();
      if (closed && options.onLateResult) options.onLateResult(result.status);
    })
    .catch(() => undefined);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<CoreTransactionResult<T>>((resolve) => {
    timer = setTimeout(
      () => {
        closed = true;
        resolve(
          accepted
            ? { status: 'committed', value: accepted.value, attempts }
            : {
                status: commitPossible ? 'unknown' : 'aborted',
                error: new TransactionDeadline(),
                attempts,
              },
        );
      },
      Math.max(0, responseDeadline - performance.now()),
    );
  });
  try {
    const result = await Promise.race([running, deadline]);
    if (result.status === 'unknown') uncertainClients.add(client);
    return result;
  } finally {
    clearTimeout(timer);
  }
}
