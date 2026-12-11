import { readFile } from 'node:fs/promises';
import { isAbsolute } from 'node:path';
import { MongoClient } from 'mongodb';
import { readSecret } from './protectedSecret.js';
import { STOCKROOM_MONGO_CLIENT_OPTIONS } from '../infrastructure/database/client.js';
import {
  parseOperatorTarget,
  verifyOperatorConfiguration,
  verifyOperatorPrimary,
  InvalidDatabaseTarget,
} from '../infrastructure/database/target.js';
import { drainCoreTransactions } from '../infrastructure/database/transactionRunner.js';
export async function operatorConnection(
  mode: 'plan' | 'apply' | 'verify',
  fingerprint: string,
  environment: NodeJS.ProcessEnv = { ...process.env },
) {
  const file = environment.STOCKROOM_TARGET_DESCRIPTOR_FILE;
  if (!file || !isAbsolute(file))
    throw new InvalidDatabaseTarget('Absolute reviewed target descriptor required');
  let target: ReturnType<typeof parseOperatorTarget>;
  try {
    target = parseOperatorTarget(JSON.parse(await readFile(file, 'utf8')) as unknown);
  } catch {
    throw new InvalidDatabaseTarget('Invalid target descriptor');
  }
  if (environment.STOCKROOM_MONGODB_URI_FILE) {
    environment.STOCKROOM_MONGODB_URI = await readSecret('STOCKROOM_MONGODB_URI', environment);
    delete environment.STOCKROOM_MONGODB_URI_FILE;
  }
  const uri = verifyOperatorConfiguration(target, fingerprint, environment);
  if (
    mode === 'apply' &&
    (environment.STOCKROOM_SERVE_MODE !== 'maintenance' ||
      environment.STOCKROOM_DEMO_ENABLED !== 'false')
  )
    throw new InvalidDatabaseTarget('Apply requires unpublished maintenance and quiesced writers');
  const hosted = target.environment === 'staging' || target.environment === 'production';
  if (hosted && !/^[A-Za-z0-9._-]{1,80}$/.test(environment.STOCKROOM_RELEASE_ID ?? ''))
    throw new InvalidDatabaseTarget('Hosted operator release identity required');
  const client = new MongoClient(uri, {
    ...STOCKROOM_MONGO_CLIENT_OPTIONS,
    ...(hosted
      ? { tls: true, tlsAllowInvalidCertificates: false, tlsAllowInvalidHostnames: false }
      : {}),
  });
  const close = async () => {
    await drainCoreTransactions(client);
    await client.close();
  };
  try {
    await client.connect();
    const db = client.db(target.database);
    await verifyOperatorPrimary(db, target, environment.STOCKROOM_TEST_RUN_CAPABILITY ?? '');
    return { client, db, target, environment, close };
  } catch (error) {
    await close();
    throw error;
  }
}
