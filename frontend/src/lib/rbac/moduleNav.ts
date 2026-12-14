import type { AppModule } from '@stockroom/contracts';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowLeftRight,
  BarChart3,
  Boxes,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Truck,
  Users,
  UserCog,
  Warehouse,
} from 'lucide-react';

export type NavLinkDef = {
  label: string;
  to: string;
  module: AppModule;
};

export type NavGroupDef = {
  group: string;
  icon: LucideIcon;
  links: ReadonlyArray<NavLinkDef>;
};

export const MODULE_PATH: Record<AppModule, string> = {
  dashboard: '/app',
  products: '/app/products',
  suppliers: '/app/suppliers',
  customers: '/app/customers',
  inventory: '/app/inventory',
  warehouses: '/app/warehouses',
  transfers: '/app/transfers',
  counts: '/app/counts',
  movements: '/app/movements',
  purchaseOrders: '/app/purchase-orders',
  receipts: '/app/receipts',
  salesOrders: '/app/sales-orders',
  shipments: '/app/shipments',
  reports: '/app/reports',
  settings: '/app/settings',
  billing: '/app/settings/billing',
  team: '/app/team',
};

export const PRIVATE_NAV_GROUPS: ReadonlyArray<NavGroupDef> = [
  {
    group: 'Dashboard',
    icon: LayoutDashboard,
    links: [{ label: 'Dashboard', to: '/app', module: 'dashboard' }],
  },
  {
    group: 'Products',
    icon: Package,
    links: [{ label: 'Products', to: '/app/products', module: 'products' }],
  },
  {
    group: 'Contacts',
    icon: Users,
    links: [
      { label: 'Suppliers', to: '/app/suppliers', module: 'suppliers' },
      { label: 'Customers', to: '/app/customers', module: 'customers' },
    ],
  },
  {
    group: 'Inventory',
    icon: Warehouse,
    links: [
      { label: 'Inventory', to: '/app/inventory', module: 'inventory' },
      { label: 'Warehouses', to: '/app/warehouses', module: 'warehouses' },
      { label: 'Transfers', to: '/app/transfers', module: 'transfers' },
      { label: 'Counts', to: '/app/counts', module: 'counts' },
      { label: 'Movements', to: '/app/movements', module: 'movements' },
    ],
  },
  {
    group: 'Purchasing',
    icon: ShoppingCart,
    links: [
      { label: 'Purchase orders', to: '/app/purchase-orders', module: 'purchaseOrders' },
      { label: 'Receipts', to: '/app/receipts', module: 'receipts' },
    ],
  },
  {
    group: 'Sales',
    icon: Truck,
    links: [
      { label: 'Sales orders', to: '/app/sales-orders', module: 'salesOrders' },
      { label: 'Shipments', to: '/app/shipments', module: 'shipments' },
    ],
  },
  {
    group: 'Reports',
    icon: BarChart3,
    links: [{ label: 'Reports', to: '/app/reports', module: 'reports' }],
  },
  {
    group: 'Settings',
    icon: Settings,
    links: [
      { label: 'Settings', to: '/app/settings', module: 'settings' },
      { label: 'Plan details', to: '/app/settings/billing', module: 'billing' },
      { label: 'Team', to: '/app/team', module: 'team' },
    ],
  },
];

export const linkIcons: Record<string, LucideIcon> = {
  '/app': LayoutDashboard,
  '/app/products': Package,
  '/app/suppliers': Users,
  '/app/customers': Users,
  '/app/inventory': Boxes,
  '/app/warehouses': Warehouse,
  '/app/transfers': ArrowLeftRight,
  '/app/counts': ClipboardList,
  '/app/movements': FileText,
  '/app/purchase-orders': ShoppingCart,
  '/app/receipts': ClipboardList,
  '/app/sales-orders': Truck,
  '/app/shipments': Truck,
  '/app/reports': BarChart3,
  '/app/settings': Settings,
  '/app/settings/billing': Settings,
  '/app/team': UserCog,
};

export function moduleSet(modules: readonly AppModule[]): Set<AppModule> {
  return new Set(modules);
}

export function hasModule(allowed: Set<AppModule>, module: AppModule): boolean {
  return allowed.has(module);
}

export function filterNavGroups(
  groups: ReadonlyArray<NavGroupDef>,
  allowed: Set<AppModule>,
): NavGroupDef[] {
  return groups
    .map((group) => ({
      ...group,
      links: group.links.filter((link) => hasModule(allowed, link.module)),
    }))
    .filter((group) => group.links.length > 0);
}

const PATH_MODULE_RULES: ReadonlyArray<readonly [AppModule, string]> = [
  ['billing', '/app/settings/billing'],
  ['team', '/app/team'],
  ['settings', '/app/settings'],
  ['reports', '/app/reports'],
  ['movements', '/app/movements'],
  ['counts', '/app/counts'],
  ['transfers', '/app/transfers'],
  ['inventory', '/app/inventory'],
  ['warehouses', '/app/warehouses'],
  ['receipts', '/app/receipts'],
  ['purchaseOrders', '/app/purchase-orders'],
  ['shipments', '/app/shipments'],
  ['salesOrders', '/app/sales-orders'],
  ['customers', '/app/customers'],
  ['suppliers', '/app/suppliers'],
  ['products', '/app/products'],
];

export function moduleForPrivatePath(pathname: string): AppModule | null {
  const path = pathname.replace(/\/$/, '') || '/app';
  if (path === '/app') return 'dashboard';
  for (const [module, prefix] of PATH_MODULE_RULES) {
    if (path === prefix || path.startsWith(prefix + '/')) return module;
  }
  return null;
}