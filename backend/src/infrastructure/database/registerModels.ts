import type { Connection } from 'mongoose';
import { getUserModel } from '../../modules/auth/models/user.model.js';
import { getWorkspaceModel } from '../../modules/workspaces/models/workspace.model.js';
import { getProductModel } from '../../modules/products/models/product.model.js';
import { getSupplierModel } from '../../modules/suppliers/models/supplier.model.js';
import { getCustomerModel } from '../../modules/customers/models/customer.model.js';
import { getWarehouseModel } from '../../modules/warehouses/models/warehouse.model.js';
import { getBinModel } from '../../modules/warehouses/models/bin.model.js';
import { getStockBalanceModel } from '../../modules/inventory/models/stockBalance.model.js';
import { getReservationModel } from '../../modules/inventory/models/reservation.model.js';
import { getStockMovementModel } from '../../modules/inventory/models/stockMovement.model.js';
import { getPostingOperationModel } from '../../modules/inventory/models/postingOperation.model.js';
import { getPurchaseOrderModel } from '../../modules/purchasing/models/purchaseOrder.model.js';
import { getReceiptModel } from '../../modules/purchasing/models/receipt.model.js';
import { getSalesOrderModel } from '../../modules/sales/models/salesOrder.model.js';
import { getShipmentModel } from '../../modules/sales/models/shipment.model.js';
import { getSalesOrderEventModel } from '../../modules/sales/models/salesOrderEvent.model.js';
import { getTransferModel } from '../../modules/transfers/models/transfer.model.js';
import { getStockCountModel } from '../../modules/counts/models/stockCount.model.js';

/** Registers all 18 application Mongoose models (sessions remain connect-mongo owned). */
export function registerAllModels(connection: Connection): void {
  getUserModel(connection);
  getWorkspaceModel(connection);
  getProductModel(connection);
  getSupplierModel(connection);
  getCustomerModel(connection);
  getWarehouseModel(connection);
  getBinModel(connection);
  getStockBalanceModel(connection);
  getReservationModel(connection);
  getStockMovementModel(connection);
  getPostingOperationModel(connection);
  getPurchaseOrderModel(connection);
  getReceiptModel(connection);
  getSalesOrderModel(connection);
  getShipmentModel(connection);
  getSalesOrderEventModel(connection);
  getTransferModel(connection);
  getStockCountModel(connection);
}

export const APPLICATION_COLLECTIONS = [
  'users',
  'workspaces',
  'products',
  'suppliers',
  'customers',
  'warehouses',
  'bins',
  'stock_balances',
  'reservations',
  'purchase_orders',
  'receipts',
  'sales_orders',
  'shipments',
  'sales_order_events',
  'transfers',
  'stock_counts',
  'stock_movements',
  'posting_operations',
] as const;
