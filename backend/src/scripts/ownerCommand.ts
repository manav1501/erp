import { readFile, lstat } from 'node:fs/promises';
import { isAbsolute } from 'node:path';
import { MongoClient, ObjectId } from 'mongodb';
import { STOCKROOM_MONGO_CLIENT_OPTIONS } from '../infrastructure/database/client.js';
import {
  InvalidDatabaseTarget,
  LOCAL_REPLICA_URI,
  parseLocalTarget,
  verifyLocalConfiguration,
  verifyLocalPrimary,
  verifyTestRun,
} from '../infrastructure/database/target.js';
import { setupVerifiedSchema } from './database/setupDatabase.js';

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

export async function ownerCommand(
  execute: (input: {
    client: MongoClient;
    db: ReturnType<MongoClient['db']>;
    binding: { workspaceId: ObjectId; userId: ObjectId };
    mode: 'plan' | 'apply' | 'verify';
  }) => Promise<string>,
) {
  const flags = process.argv.slice(2);
  const mode = flags[flags.indexOf('--mode') + 1];
  const expectTarget = flags[flags.indexOf('--expect-target') + 1];
  if (
    flags.length !== 4 ||
    !flags.includes('--mode') ||
    !flags.includes('--expect-target') ||
    (mode !== 'plan' && mode !== 'apply' && mode !== 'verify') ||
    !expectTarget
  ) {
    throw new InvalidDatabaseTarget('An explicit mode and reviewed fingerprint are required');
  }
  const path = process.env.STOCKROOM_TARGET_DESCRIPTOR_FILE;
  if (!path || !isAbsolute(path))
    throw new InvalidDatabaseTarget('An absolute target descriptor path is required');
  const target = parseLocalTarget(JSON.parse(await readFile(path, 'utf8')) as unknown);
  verifyLocalConfiguration(target, expectTarget, process.env);
  const client = new MongoClient(LOCAL_REPLICA_URI, STOCKROOM_MONGO_CLIENT_OPTIONS);
  try {
    await client.connect();
    const db = client.db(target.database);
    if (target.environment === 'test') {
      await verifyTestRun(db, target, process.env.STOCKROOM_TEST_RUN_CAPABILITY ?? '');
    } else {
      await verifyLocalPrimary(db, target);
    }
    await setupVerifiedSchema(db, 'verify');
    const binding = {
      workspaceId: new ObjectId(target.privateWorkspaceId),
      userId: new ObjectId(target.ownerUserId),
    };
    const outcome = await execute({ client, db, binding, mode });
    console.log(JSON.stringify({ target: expectTarget, mode, outcome }));
  } finally {
    await client.close();
  }
}
