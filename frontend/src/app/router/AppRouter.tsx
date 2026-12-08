import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { PrivateLayout } from '../layouts/PrivateLayout';
import { AppProviders } from '../providers/AppProviders';
import { FoundationHomePage } from '../../pages/public/FoundationHomePage';
import { LoginPage } from '../../pages/public/LoginPage';
import { SettingsPage } from '../../pages/private/SettingsPage';
import { privateHome, settingsSegment } from './privateReadRoutes';

const plannedRoutes = [
  ['products', 'Products'],
  ['suppliers', 'Suppliers'],
  ['customers', 'Customers'],
  ['inventory', 'Inventory'],
  ['warehouses', 'Warehouses'],
  ['transfers', 'Transfers'],
  ['counts', 'Counts'],
  ['movements', 'Movements'],
  ['purchase-orders', 'Purchase orders'],
  ['receipts', 'Receipts'],
  ['sales-orders', 'Sales orders'],
  ['shipments', 'Shipments'],
  ['reports', 'Reports'],
  ['settings/billing', 'Plan details'],
] as const;

function Unavailable({ title }: { title: string }) {
  return (
    <section className="surface">
      <h1>{title}</h1>
      <p>This screen is not available yet.</p>
      <Link to="/app">Workspace home</Link>
    </section>
  );
}

function AccessRoutes() {
  const location = useLocation();
  const mode = /^\/demo(?:\/|$)/.test(location.pathname) ? 'demo' : 'owner';
  return (
    <AppProviders key={mode}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<FoundationHomePage />} />
          <Route path="login" element={<LoginPage />} />
          <Route
            path="demo/*"
            element={
              <section className="surface">
                <h1>Demo unavailable</h1>
                <Link to="/">Return to site</Link>
              </section>
            }
          />
          <Route
            path="*"
            element={
              <section className="surface">
                <h1>Page not found</h1>
                <Link to="/">Return to site</Link>
              </section>
            }
          />
        </Route>
        <Route path={privateHome} element={<PrivateLayout />}>
          <Route
            index
            element={
              <section className="surface">
                <h1>Dashboard</h1>
                <Link to="/app/settings">Open workspace settings</Link>
              </section>
            }
          />
          <Route path={settingsSegment} element={<SettingsPage />} />
          {plannedRoutes.map(([path, title]) => (
            <Route key={path} path={path} element={<Unavailable title={title} />} />
          ))}
          <Route
            path="*"
            element={
              <section className="surface">
                <h1>Workspace page not found</h1>
                <Link to="/app">Workspace home</Link>
              </section>
            }
          />
        </Route>
      </Routes>
    </AppProviders>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <AccessRoutes />
    </BrowserRouter>
  );
}
