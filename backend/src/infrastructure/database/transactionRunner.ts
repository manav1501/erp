import type { ClientSession, MongoClient } from 'mongodb';

/** D31 Core transaction budgets (attempt/commit/read). */
export const CORE_TRANSACTION_BUDGETS = {
  maxAttempts: 3,
  commitTimeoutMs: 5_000,
  readBudgetMs: 2_000,
} as const;

export type CoreTransactionResult<T> =
  | { status: 'committed'; value: T; attempts: number }
  | { status: 'aborted'; error: unknown; attempts: number };

export type CoreTransactionWork<T> = (session: ClientSession) => Promise<T>;

function isTransientTransactionError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const labeled = error as {
    hasErrorLabel?: (label: string) => boolean;
    code?: number;
    codeName?: string;
  };
  if (typeof labeled.hasErrorLabel === 'function') {
    return (
      labeled.hasErrorLabel('TransientTransactionError') ||
      labeled.hasErrorLabel('UnknownTransactionCommitResult')
    );
  }
  return labeled.codeName === 'WriteConflict' || labeled.code === 112;
}

/**
 * Single canonical Core transaction runner (D31 sections 4/6-8/15-16).
 * Same-session sequential ops; no nested retries inside work.
 */
export async function runCoreTransaction<T>(
  client: MongoClient,
  work: CoreTransactionWork<T>,
  options?: { maxAttempts?: number },
): Promise<CoreTransactionResult<T>> {
  const maxAttempts = options?.maxAttempts ?? CORE_TRANSACTION_BUDGETS.maxAttempts;
  let attempts = 0;
  let lastError: unknown;

  while (attempts < maxAttempts) {
    attempts += 1;
    const session = client.startSession();
    try {
      let value!: T;
      await session.withTransaction(
        async () => {
          value = await work(session);
        },
        {
          maxCommitTimeMS: CORE_TRANSACTION_BUDGETS.commitTimeoutMs,
        },
      );
      return { status: 'committed', value, attempts };
    } catch (error) {
      lastError = error;
      if (!isTransientTransactionError(error) || attempts >= maxAttempts) {
        return { status: 'aborted', error, attempts };
      }
    } finally {
      await session.endSession();
    }
  }

  return { status: 'aborted', error: lastError, attempts };
}
