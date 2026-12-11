import { InvalidDatabaseTarget } from '../infrastructure/database/target.js';
import { ObjectId, type MongoClient, type Db } from 'mongodb';
import { operatorConnection } from './operatorConnection.js';
import { setupVerifiedSchema } from './database/setupDatabase.js';
export { readSecret } from './protectedSecret.js';
export async function ownerCommand(
  execute: (input: {
    client: MongoClient;
    db: Db;
    binding: { workspaceId: ObjectId; userId: ObjectId };
    mode: 'plan' | 'apply' | 'verify';
  }) => Promise<string>,
) {
  const flags = process.argv.slice(2);
  if (
    flags.length !== 4 ||
    new Set([flags[0], flags[2]]).size !== 2 ||
    !['--mode', '--expect-target'].every((k) => flags.includes(k))
  )
    throw new InvalidDatabaseTarget('Explicit operator flags required');
  const mode = flags[flags.indexOf('--mode') + 1],
    fingerprint = flags[flags.indexOf('--expect-target') + 1];
  if (!['plan', 'apply', 'verify'].includes(mode ?? '') || !fingerprint)
    throw new InvalidDatabaseTarget('Invalid operator mode');
  const c = await operatorConnection(mode as 'plan' | 'apply' | 'verify', fingerprint);
  try {
    await setupVerifiedSchema(c.db, 'verify');
    const outcome = await execute({
      client: c.client,
      db: c.db,
      binding: {
        workspaceId: new ObjectId(c.target.privateWorkspaceId),
        userId: new ObjectId(c.target.ownerUserId),
      },
      mode: mode as 'plan' | 'apply' | 'verify',
    });
    console.log(
      JSON.stringify({
        mode,
        target: fingerprint,
        releaseId: c.environment.STOCKROOM_RELEASE_ID ?? null,
        outcome,
      }),
    );
  } finally {
    await c.close();
  }
}
