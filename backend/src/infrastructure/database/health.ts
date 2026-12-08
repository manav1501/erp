import type { Db } from 'mongodb';

export type DbHealth = {
  reachable: boolean;
  detail?: string;
};

/** Maintenance-mode readiness: DB ping only (D35). Open-mode still requires owner/session (P02). */
export async function probeDatabaseReachable(db: Db): Promise<DbHealth> {
  try {
    await db.command({ ping: 1 });
    return { reachable: true };
  } catch (error) {
    return {
      reachable: false,
      detail: error instanceof Error ? error.message : 'ping failed',
    };
  }
}
