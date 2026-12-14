import {
  createBrowserRouter,
  RouterProvider,
  Link,
  Route,
  Routes,
} from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { PrivateLayout } from '../layouts/PrivateLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { AppProviders } from '../providers/AppProviders';
import { LandingPage } from '../../pages/public/LandingPage';
import { LoginPage } from '../../pages/public/LoginPage';
import { SettingsPage } from '../../pages/private/SettingsPage';
import { ProductsListPage } from '../../pages/private/products/ProductsListPage';
import { ProductDetailPage } from '../../pages/private/products/ProductDetailPage';
import { ProductFormPage } from '../../pages/private/products/ProductFormPage';
import { ContactsListPage } from '../../pages/private/contacts/ContactsListPage';
import { ContactDetailPage } from '../../pages/private/contacts/ContactDetailPage';
import { ContactFormPage } from '../../pages/private/contacts/ContactFormPage';
import { WarehousesListPage } from '../../pages/private/warehouses/WarehousesListPage';
import { WarehouseDetailPage } from '../../pages/private/warehouses/WarehouseDetailPage';
import { WarehouseFormPage } from '../../pages/private/warehouses/WarehouseFormPage';
import { BinDetailPage } from '../../pages/private/warehouses/BinDetailPage';
import { BinFormPage } from '../../pages/private/warehouses/BinFormPage';
import { InventoryPage } from '../../pages/private/inventory/InventoryPage';
import { MovementsPage } from '../../pages/private/inventory/MovementsPage';
import { MovementDetailPage } from '../../pages/private/inventory/MovementDetailPage';
import { PurchaseListPage } from '../../pages/private/purchasing/PurchaseListPage';
import { PurchaseFormPage } from '../../pages/private/purchasing/PurchaseFormPage';
import { PurchaseDetailPage } from '../../pages/private/purchasing/PurchaseDetailPage';
import { ReceivePurchasePage } from '../../pages/private/purchasing/ReceivePurchasePage';
import { ReceiptDetailPage } from '../../pages/private/purchasing/ReceiptDetailPage';
import { privateHome, settingsSegment } from './privateReadRoutes';

import { SalesListPage } from '../../pages/private/sales/SalesListPage';
import { SalesFormPage } from '../../pages/private/sales/SalesFormPage';
import { SalesDetailPage } from '../../pages/private/sales/SalesDetailPage';
import { SalesActionPage } from '../../pages/private/sales/SalesActionPage';
import { FulfillmentPage } from '../../pages/private/sales/FulfillmentPage';
import { ShipmentDetailPage } from '../../pages/private/sales/ShipmentDetailPage';
import { TransferListPage } from '../../pages/private/transfers/TransferListPage';
import { TransferFormPage } from '../../pages/private/transfers/TransferFormPage';
import { TransferDetailPage } from '../../pages/private/transfers/TransferDetailPage';
import { TransferActionPage } from '../../pages/private/transfers/TransferActionPage';
import { CountListPage } from '../../pages/private/counts/CountListPage';
import { CountFormPage } from '../../pages/private/counts/CountFormPage';
import { CountDetailPage } from '../../pages/private/counts/CountDetailPage';
import { DashboardPage } from '../../pages/private/reports/DashboardPage';
import {
  LowReportPage,
  OutstandingReportPage,
} from '../../pages/private/reports/OperationalReportPage';
import { ReportsIndexPage } from '../../pages/private/reports/ReportsIndexPage';
import { BillingPage } from '../../pages/private/BillingPage';
import { TeamPage } from '../../pages/private/settings/TeamPage';
import { RequireCapability } from './RequireCapability';
import { Button } from '../../components/ui/button';
import { SectionCard } from '../../components/ui/card';

const plannedRoutes: readonly (readonly [string, string])[] = [];

function Unavailable({ title }: { title: string }) {
  return (
    <SectionCard title={title}>
      <div className="grid gap-3">
        <p>This screen is not available yet.</p>
        <Button asChild variant="outline" size="compact" className="w-fit">
          <Link to="/app">Workspace home</Link>
        </Button>
      </div>
    </SectionCard>
  );
}

function AccessRoutes() {
  return (
    <AppProviders>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<LandingPage />} />
          <Route
            path="*"
            element={
              <SectionCard title="Page not found">
                <Button asChild variant="outline" size="compact" className="w-fit">
                  <Link to="/">Return to site</Link>
                </Button>
              </SectionCard>
            }
          />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="login" element={<LoginPage />} />
        </Route>
        <Route path={privateHome} element={<PrivateLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path={settingsSegment} element={<SettingsPage />} />
          <Route
            path="settings/billing"
            element={
              <RequireCapability module="billing">
                <BillingPage />
              </RequireCapability>
            }
          />
          <Route
            path="team"
            element={
              <RequireCapability module="team">
                <TeamPage />
              </RequireCapability>
            }
          />
          <Route path="reports" element={<ReportsIndexPage />} />
          <Route path="reports/current-inventory" element={<InventoryPage report />} />
          <Route path="reports/low-stock" element={<LowReportPage />} />
          <Route path="reports/outstanding-purchases" element={<OutstandingReportPage />} />
          <Route path="reports/movements" element={<MovementsPage report />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="counts" element={<CountListPage />} />
          <Route path="counts/new" element={<CountFormPage mode="create" />} />
          <Route path="counts/:countId" element={<CountDetailPage />} />
          <Route path="counts/:countId/edit" element={<CountFormPage mode="edit" />} />
          <Route path="counts/:countId/review" element={<CountDetailPage review />} />
          <Route path="movements" element={<MovementsPage />} />
          <Route path="movements/:movementId" element={<MovementDetailPage />} />
          <Route path="transfers" element={<TransferListPage />} />
          <Route path="transfers/new" element={<TransferFormPage mode="create" />} />
          <Route path="transfers/:transferId" element={<TransferDetailPage />} />
          <Route path="transfers/:transferId/edit" element={<TransferFormPage mode="edit" />} />
          <Route
            path="transfers/:transferId/dispatch"
            element={<TransferActionPage action="transfer.dispatch" />}
          />
          <Route
            path="transfers/:transferId/receive"
            element={<TransferActionPage action="transfer.receive" />}
          />
          <Route path="shipments" element={<FulfillmentPage />} />
          <Route path="shipments/:shipmentId" element={<ShipmentDetailPage />} />
          <Route
            path="sales-orders/:salesOrderId/pick-list"
            element={<SalesActionPage action="pick" />}
          />
          <Route
            path="sales-orders/:salesOrderId/ship"
            element={<SalesActionPage action="ship" />}
          />
          <Route path="sales-orders" element={<SalesListPage />} />
          <Route path="sales-orders/new" element={<SalesFormPage mode="create" />} />
          <Route path="sales-orders/:salesOrderId" element={<SalesDetailPage />} />
          <Route path="sales-orders/:salesOrderId/edit" element={<SalesFormPage mode="edit" />} />
          <Route
            path="sales-orders/:salesOrderId/confirm"
            element={<SalesActionPage action="confirm" />}
          />
          <Route
            path="sales-orders/:salesOrderId/cancel"
            element={<SalesActionPage action="cancel" />}
          />
          <Route path="purchase-orders" element={<PurchaseListPage />} />
          <Route path="purchase-orders/new" element={<PurchaseFormPage mode="create" />} />
          <Route path="purchase-orders/:purchaseOrderId" element={<PurchaseDetailPage />} />
          <Route
            path="purchase-orders/:purchaseOrderId/edit"
            element={<PurchaseFormPage mode="edit" />}
          />
          <Route
            path="purchase-orders/:purchaseOrderId/receive"
            element={<ReceivePurchasePage />}
          />
          <Route path="receipts" element={<PurchaseListPage receipts />} />
          <Route path="receipts/:receiptId" element={<ReceiptDetailPage />} />
          <Route path="products" element={<ProductsListPage />} />
          <Route path="products/new" element={<ProductFormPage mode="create" />} />
          <Route path="products/:productId" element={<ProductDetailPage />} />
          <Route path="products/:productId/edit" element={<ProductFormPage mode="edit" />} />
          <Route path="suppliers" element={<ContactsListPage family="suppliers" />} />
          <Route
            path="suppliers/new"
            element={<ContactFormPage family="suppliers" mode="create" />}
          />
          <Route path="suppliers/:supplierId" element={<ContactDetailPage family="suppliers" />} />
          <Route
            path="suppliers/:supplierId/edit"
            element={<ContactFormPage family="suppliers" mode="edit" />}
          />
          <Route path="customers" element={<ContactsListPage family="customers" />} />
          <Route
            path="customers/new"
            element={<ContactFormPage family="customers" mode="create" />}
          />
          <Route path="customers/:customerId" element={<ContactDetailPage family="customers" />} />
          <Route
            path="customers/:customerId/edit"
            element={<ContactFormPage family="customers" mode="edit" />}
          />
          <Route path="warehouses" element={<WarehousesListPage />} />
          <Route path="warehouses/new" element={<WarehouseFormPage mode="create" />} />
          <Route path="warehouses/:warehouseId" element={<WarehouseDetailPage />} />
          <Route path="warehouses/:warehouseId/edit" element={<WarehouseFormPage mode="edit" />} />
          <Route path="warehouses/:warehouseId/bins/new" element={<BinFormPage mode="create" />} />
          <Route path="warehouses/:warehouseId/bins/:binId" element={<BinDetailPage />} />
          <Route
            path="warehouses/:warehouseId/bins/:binId/edit"
            element={<BinFormPage mode="edit" />}
          />
          {plannedRoutes.map(([path, title]) => (
            <Route key={path} path={path} element={<Unavailable title={title} />} />
          ))}
          <Route
            path="*"
            element={
              <SectionCard title="Workspace page not found">
                <Button asChild variant="outline" size="compact" className="w-fit">
                  <Link to="/app">Workspace home</Link>
                </Button>
              </SectionCard>
            }
          />
        </Route>
      </Routes>
    </AppProviders>
  );
}

const router = createBrowserRouter([{ path: '*', element: <AccessRoutes /> }]);
export function AppRouter() {
  return <RouterProvider router={router} />;
}
