/**
 * Idempotent plan/apply/verify schema setup (D35).
 * Never auto-drops or repairs on drift — reports mismatch and exits non-zero.
 */
import { readFile } from 'node:fs/promises';
import { isAbsolute } from 'node:path';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { STOCKROOM_MONGO_CLIENT_OPTIONS } from '../../infrastructure/database/client.js';
import {
  InvalidDatabaseTarget,
  LOCAL_REPLICA_URI,
  parseLocalTarget,
  verifyLocalConfiguration,
  verifyLocalPrimary,
  verifyTestRun,
} from '../../infrastructure/database/target.js';
import { MongoClient, MongoServerError, type Db, type Document } from 'mongodb';
import {
  DATABASE_DEFINITIONS,
  DATABASE_DEFINITION_FINGERPRINT,
} from '../../infrastructure/database/manifest.js';
import type { IndexDefinition } from '../../infrastructure/database/definitions.js';

type Mode = 'plan' | 'apply' | 'verify';

function arg(name: string): string | undefined {
  const idx = process.argv.indexOf(`--${name}`);
  return idx >= 0 ? process.argv[idx + 1] : undefined;
}

function requireArg(name: string): string {
  const value = arg(name);
  if (!value) throw new InvalidDatabaseTarget(`Missing --${name}`);
  return value;
}

class SchemaDrift extends Error {}

async function inspect(db: Db) {
  const existing = new Map(
    (await db.listCollections({}, { nameOnly: false, promoteLongs: false }).toArray()).map(
      (entry) => [entry.name, entry],
    ),
  );
  const create: string[] = [];
  const indexes: { collection: string; spec: IndexDefinition }[] = [];
  for (const definition of DATABASE_DEFINITIONS) {
    const { name, validator } = definition;
    if (!validator) throw new Error('Missing validator: ' + name);
    const entry = existing.get(name);
    if (!entry) create.push(name);
    const options = entry?.options;
    if (
      entry &&
      (entry.type !== 'collection' ||
        !isDeepStrictEqual(options?.validator, validator) ||
        (options?.validationLevel ?? 'strict') !== 'strict' ||
        (options?.validationAction ?? 'error') !== 'error' ||
        (options?.collation && options.collation.locale !== 'simple'))
    )
      throw new SchemaDrift('Collection metadata differs: ' + name);

    const installedIndexes = entry ? await db.collection(name).indexes() : [];
    if (
      installedIndexes.some(
        (installed) =>
          installed.name !== '_id_' &&
          !definition.indexes.some((expected) => expected.name === installed.name),
      )
    )
      throw new SchemaDrift('Unexpected index metadata: ' + name);
    for (const spec of definition.indexes) {
      const sameKey = (key: Document) =>
        isDeepStrictEqual(Object.entries(key), Object.entries(spec.key));
      const installed = installedIndexes.find((index) => index.name === spec.name);
      if (!installed) {
        if (installedIndexes.some((index) => sameKey(index.key))) {
          throw new SchemaDrift('Index key already uses another name: ' + name + '.' + spec.name);
        }
        indexes.push({ collection: name, spec });
      } else if (
        !sameKey(installed.key) ||
        Boolean(installed.unique) !== Boolean(spec.unique) ||
        !isDeepStrictEqual(installed.partialFilterExpression, spec.partialFilterExpression) ||
        installed.sparse ||
        installed.hidden ||
        installed.expireAfterSeconds !== spec.expireAfterSeconds ||
        (installed.collation && installed.collation.locale !== 'simple')
      )
        throw new SchemaDrift('Index metadata differs: ' + name + '.' + spec.name);
    }
  }
  return { create, indexes };
}

export async function setupVerifiedSchema(db: Db, mode: Mode) {
  const changes = await inspect(db);
  const counts = {
    collections: changes.create.length,
    indexes: changes.indexes.length,
    definitionFingerprint: DATABASE_DEFINITION_FINGERPRINT,
  };
  if (mode === 'plan') return counts;
  if (mode === 'apply') {
    for (const name of changes.create) {
      await db.createCollection(name, {
        validator: DATABASE_DEFINITIONS.find((definition) => definition.name === name)!.validator,
        validationLevel: 'strict',
        validationAction: 'error',
      });
    }
    for (const { collection, spec } of changes.indexes) {
      await db.collection(collection).createIndex(spec.key, {
        name: spec.name,
        unique: spec.unique ?? false,
        ...(spec.partialFilterExpression
          ? { partialFilterExpression: spec.partialFilterExpression }
          : {}),
        ...(spec.expireAfterSeconds !== undefined
          ? { expireAfterSeconds: spec.expireAfterSeconds }
          : {}),
      });
    }
  }
  const remaining = mode === 'apply' ? await inspect(db) : changes;
  if (remaining.create.length || remaining.indexes.length) {
    throw new SchemaDrift('Required collections or indexes are missing');
  }
  return counts;
}

async function main(): Promise<void> {
  const flags = process.argv.slice(2);
  if (flags.length !== 4 || !flags.includes('--mode') || !flags.includes('--expect-target'))
    throw new InvalidDatabaseTarget('Supply exactly --mode and --expect-target');
  const mode = requireArg('mode');
  if (mode !== 'plan' && mode !== 'apply' && mode !== 'verify') {
    throw new InvalidDatabaseTarget('Invalid setup mode');
  }
  const expectTarget = requireArg('expect-target');
  const descriptorPath = process.env.STOCKROOM_TARGET_DESCRIPTOR_FILE;
  if (!descriptorPath || !isAbsolute(descriptorPath)) {
    throw new InvalidDatabaseTarget('An absolute target descriptor path is required');
  }
  const target = parseLocalTarget(JSON.parse(await readFile(descriptorPath, 'utf8')) as unknown);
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
    const counts = await setupVerifiedSchema(db, mode);
    console.log(JSON.stringify({ mode, target: expectTarget, result: 'PASS', ...counts }));
  } finally {
    await client.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error: unknown) => {
    if (error instanceof MongoServerError && [11000, 85, 86].includes(Number(error.code))) {
      console.error('Schema setup conflicts with existing data or index metadata');
      process.exitCode = 3;
    } else if (error instanceof InvalidDatabaseTarget || error instanceof SchemaDrift) {
      console.error(error.message);
      process.exitCode = error instanceof InvalidDatabaseTarget ? 2 : 3;
    } else {
      console.error('Schema setup could not complete');
      process.exitCode = 1;
    }
  });
}
