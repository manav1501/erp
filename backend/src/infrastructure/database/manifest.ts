import { createHash } from 'node:crypto';
import { BSON } from 'mongodb';
import { userDefinition } from '../../modules/auth/models/databaseDefinition.js';
import { workspaceDefinition } from '../../modules/workspaces/models/databaseDefinition.js';
import { productDefinition } from '../../modules/products/models/databaseDefinition.js';
import {
  supplierDefinition,
  customerDefinition,
} from '../../modules/contacts/databaseDefinition.js';
import {
  warehouseDefinition,
  binDefinition,
} from '../../modules/warehouses/models/databaseDefinition.js';
import {
  balanceDefinition,
  reservationDefinition,
  movementDefinition,
  operationDefinition,
} from '../../modules/inventory/models/databaseDefinition.js';
import {
  purchaseOrderDefinition,
  receiptDefinition,
} from '../../modules/purchasing/models/databaseDefinition.js';
import {
  salesOrderDefinition,
  shipmentDefinition,
  salesEventDefinition,
} from '../../modules/sales/models/databaseDefinition.js';
import { transferDefinition } from '../../modules/transfers/models/databaseDefinition.js';
import { stockCountDefinition } from '../../modules/counts/models/databaseDefinition.js';
import { sessionDefinition } from '../sessions/databaseDefinition.js';

export const DATABASE_DEFINITIONS = [
  userDefinition,
  workspaceDefinition,
  productDefinition,
  supplierDefinition,
  customerDefinition,
  warehouseDefinition,
  binDefinition,
  balanceDefinition,
  reservationDefinition,
  purchaseOrderDefinition,
  receiptDefinition,
  salesOrderDefinition,
  shipmentDefinition,
  salesEventDefinition,
  transferDefinition,
  stockCountDefinition,
  movementDefinition,
  operationDefinition,
  sessionDefinition,
];
export const DATABASE_DEFINITION_FINGERPRINT = createHash('sha256')
  .update(
    BSON.EJSON.stringify({ version: 1, collections: DATABASE_DEFINITIONS }, { relaxed: false }),
  )
  .digest('hex');
