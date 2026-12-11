import { DATABASE_DEFINITION_FINGERPRINT } from '../../src/infrastructure/database/manifest.js';
import { describe, expect, it } from 'vitest';
import { ObjectId, Long } from 'mongodb';
import { withRawClient } from '../support/replicaSet.js';
import { setupVerifiedSchema } from '../../src/scripts/database/setupDatabase.js';
import {
  verifyLocalConfiguration,
  verifyTestRun,
} from '../../src/infrastructure/database/target.js';

describe('raw BSON / validator / unique corpus', () => {
  it('refuses wrong targets and compares actual schema before writing', async () => {
    await withRawClient(async (_client, db, run) => {
      expect(() =>
        verifyLocalConfiguration(run.target, run.fingerprint, {
          STOCKROOM_ENVIRONMENT: 'test',
          STOCKROOM_DB_NAME: 'stockroom_local',
        }),
      ).toThrow(/does not match/);
      await expect(verifyTestRun(db, run.target, '0'.repeat(64))).rejects.toThrow(/ownership/);

      const before = await db.listCollections().toArray();
      expect((await setupVerifiedSchema(db, 'plan')).collections).toBeGreaterThan(0);
      await expect(setupVerifiedSchema(db, 'verify')).rejects.toThrow(/missing/);
      expect(await db.listCollections().toArray()).toEqual(before);

      await setupVerifiedSchema(db, 'apply');
      const installed = await db.listCollections().toArray();
      expect(await setupVerifiedSchema(db, 'verify')).toEqual({
        collections: 0,
        indexes: 0,
        definitionFingerprint: DATABASE_DEFINITION_FINGERPRINT,
      });
      expect(await setupVerifiedSchema(db, 'apply')).toEqual({
        collections: 0,
        indexes: 0,
        definitionFingerprint: DATABASE_DEFINITION_FINGERPRINT,
      });
      expect(await db.listCollections().toArray()).toEqual(installed);

      await db.collection('users').dropIndex('uq_users_email');
      await db.collection('users').createIndex({ emailKey: 1 }, { name: 'uq_users_email' });
      await expect(setupVerifiedSchema(db, 'verify')).rejects.toThrow(/Index metadata differs/);
      await expect(setupVerifiedSchema(db, 'apply')).rejects.toThrow(/Index metadata differs/);
      expect(
        (await db.collection('users').indexes()).find((index) => index.name === 'uq_users_email')
          ?.unique,
      ).toBeUndefined();
    });
  });

  it('rejects missing required fields and accepts coherent product', async () => {
    await withRawClient(async (_client, db) => {
      await db.createCollection('products', {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: ['schemaVersion', 'workspaceId', 'sku', 'name', 'unit', 'status'],
            additionalProperties: true,
            properties: {
              schemaVersion: { bsonType: 'int' },
              workspaceId: { bsonType: 'objectId' },
              sku: { bsonType: 'string' },
              name: { bsonType: 'string' },
              unit: { bsonType: 'string' },
              status: { enum: ['active', 'archived'] },
              lowStockThreshold: { bsonType: 'long' },
            },
          },
        },
        validationLevel: 'strict',
        validationAction: 'error',
      });
      await db
        .collection('products')
        .createIndex(
          { workspaceId: 1, sku: 1 },
          { unique: true, name: 'uq_products_workspace_sku' },
        );

      await expect(db.collection('products').insertOne({ sku: 'X' } as never)).rejects.toThrow(
        /Document failed validation|schema/,
      );

      const workspaceId = new ObjectId();
      const ok = await db.collection('products').insertOne({
        schemaVersion: 1,
        workspaceId,
        sku: 'PEN-001',
        name: 'Blue Pen',
        unit: 'each',
        status: 'active',
        lowStockThreshold: Long.fromBigInt(10n),
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      expect(ok.acknowledged).toBe(true);

      await expect(
        db.collection('products').insertOne({
          schemaVersion: 1,
          workspaceId,
          sku: 'PEN-001',
          name: 'Dup',
          unit: 'each',
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date(),
        }),
      ).rejects.toThrow(/duplicate|E11000/i);
    });
  });

  it('enforces Long quantity bounds on stock_balances', async () => {
    await withRawClient(async (_client, db) => {
      await db.createCollection('stock_balances', {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: ['workspaceId', 'productId', 'binId', 'onHand', 'reserved'],
            properties: {
              onHand: { bsonType: 'long', minimum: 0, maximum: 1_000_000_000 },
              reserved: { bsonType: 'long', minimum: 0, maximum: 1_000_000_000 },
            },
          },
        },
        validationLevel: 'strict',
        validationAction: 'error',
      });

      await expect(
        db.collection('stock_balances').insertOne({
          workspaceId: new ObjectId(),
          productId: new ObjectId(),
          binId: new ObjectId(),
          onHand: Long.fromNumber(-1),
          reserved: Long.fromNumber(0),
        }),
      ).rejects.toThrow(/Document failed validation|schema/);

      const ok = await db.collection('stock_balances').insertOne({
        workspaceId: new ObjectId(),
        productId: new ObjectId(),
        binId: new ObjectId(),
        onHand: Long.fromBigInt(5n),
        reserved: Long.fromBigInt(2n),
      });
      expect(ok.acknowledged).toBe(true);
    });
  });
});
