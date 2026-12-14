import { useCallback, useContext, useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  NavLink,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
  UNSAFE_DataRouterContext,
} from 'react-router-dom';
import {
  ArrowLeftRight,
  BarChart3,
  Boxes,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  ShoppingCart,
  Truck,
  Users,
  Warehouse,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useAccess } from '../providers/AccessContext';
import { SettingsOperationsProvider } from '../providers/SettingsOperations';
import { useSettingsOperations } from '../providers/settingsOperationsContext';
import { loginRedirect, privateSettings } from '../router/privateReadRoutes';
import { OperationOutcomePanel } from '../../components/feedback/OperationOutcomePanel';
import { MasterOperationsProvider } from '../providers/MasterOperations';
import { RouteLeaveGuard } from '../../components/forms/RouteLeaveGuard';
import { ReviewDialog } from '../../components/ui/ReviewDialog';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { PostingOutcomes } from '../../components/feedback/PostingOutcomes';

const navigation: ReadonlyArray<{
  group: string;
  icon: LucideIcon;
  links: ReadonlyArray<readonly [string, string]>;
}> = [
  { group: 'Dashboard', icon: LayoutDashboard, links: [['Dashboard', '/app']] },
  { group: 'Products', icon: Package, links: [['Products', '/app/products']] },
  {
    group: 'Contacts',
    icon: Users,
    links: [
      ['Suppliers', '/app/suppliers'],
      ['Customers', '/app/customers'],
    ],
  },
  {
    group: 'Inventory',
    icon: Warehouse,
    links: [
      ['Inventory', '/app/inventory'],
      ['Warehouses', '/app/warehouses'],
      ['Transfers', '/app/transfers'],
      ['Counts', '/app/counts'],
      ['Movements', '/app/movements'],
    ],
  },
  {
    group: 'Purchasing',
    icon: ShoppingCart,
    links: [
      ['Purchase orders', '/app/purchase-orders'],
      ['Receipts', '/app/receipts'],
    ],
  },
  {
    group: 'Sales',
    icon: Truck,
    links: [
      ['Sales orders', '/app/sales-orders'],
      ['Shipments', '/app/shipments'],
    ],
  },
  { group: 'Reports', icon: BarChart3, links: [['Reports', '/app/reports']] },
  {
    group: 'Settings',
    icon: Settings,
    links: [
      ['Settings', '/app/settings'],
      ['Plan details', '/app/settings/billing'],
    ],
  },
];

const linkIcons: Record<string, LucideIcon> = {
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
};

type SettingsCard = string;
export type PrivateOutlet = { setDirty: (card: SettingsCard, value: boolean) => void };

function Nav() {
  return (
    <nav aria-label="Workspace" className="workspace-nav">
      {navigation.map(({ group, icon: GroupIcon, links }) => (
        <section key={group} aria-label={group}>
          {links.length > 1 && (
            <p className="flex items-center gap-2 px-2 text-[length:var(--sr-type-caption-size)] uppercase tracking-wide">
              <GroupIcon className="size-3.5" aria-hidden strokeWidth={2} />
              {group}
            </p>
          )}
          {links.map(([label, to]) => {
            const Icon = linkIcons[to] ?? GroupIcon;
            return (
              <NavLink end key={to} to={to}>
                <Icon className="size-[var(--sr-icon-md)] shrink-0 opacity-80" aria-hidden strokeWidth={2} />
                <span>{label}</span>
              </NavLink>
            );
          })}
        </section>
      ))}
    </nav>
  );
}

export function PrivateLayout() {
  const access = useAccess();
  const dataRouter = useContext(UNSAFE_DataRouterContext);
  const location = useLocation();
  const navigate = useNavigate();
  const main = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pending = useRef<(() => void) | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const dirtyCards = useRef(new Set<SettingsCard>());
  const [confirm, setConfirm] = useState(false);
  const setDirty = useCallback((card: SettingsCard, value: boolean) => {
    if (value) dirtyCards.current.add(card);
    else dirtyCards.current.delete(card);
  }, []);

  useEffect(() => {
    main.current?.focus();
  }, [location.pathname, access.phase]);
  useEffect(() => {
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (dirtyCards.current.size) event.preventDefault();
    };
    window.addEventListener('beforeunload', beforeUnload);
    return () => window.removeEventListener('beforeunload', beforeUnload);
  }, []);

  function closeMenu() {
    if (!menu.current?.open) return;
    menu.current.close();
    menuButton.current?.focus();
  }

  function guard(run: () => void) {
    closeMenu();
    if (!dirtyCards.current.size) {
      run();
      return;
    }
    const focused = document.activeElement;
    returnFocus.current = focused instanceof HTMLElement ? focused : null;
    pending.current = run;
    setConfirm(true);
  }

  function intercept(event: MouseEvent<HTMLDivElement>) {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('/')) return;
    if (menu.current?.contains(link) && link.getAttribute('aria-current') === 'page') {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (href === location.pathname + location.search + location.hash) return;
    if (dataRouter) {
      closeMenu();
      return;
    }
    event.preventDefault();
    guard(() => {
      void navigate(href);
    });
  }

  if (
    access.phase === 'anonymous' ||
    access.phase === 'signout-pending' ||
    access.phase === 'signing-out'
  ) {
    const destination = location.pathname + location.search;
    return (
      <Navigate replace to={access.phase !== 'anonymous' ? '/login' : loginRedirect(destination)} />
    );
  }
  if (!access.me)
    return (
      <main className="mx-auto mt-10 max-w-xl rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] p-6 shadow-[var(--sr-shadow-sm)]">
        <h1>Workspace access</h1>
        {access.phase === 'unavailable' ? (
          <>
            <p role="status" className="text-[var(--sr-color-foreground-muted)]">
              The workspace is temporarily unavailable.
            </p>
            <Button type="button" className="mt-4" onClick={() => void access.retry()}>
              Check access
            </Button>
          </>
        ) : (
          <p role="status">Checking access…</p>
        )}
      </main>
    );

  return (
    <div className="private-shell" onClickCapture={intercept}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="private-header">
        <div className="flex items-center gap-3 min-w-0">
          <span className="sr-brand-mark hidden sm:inline-flex" aria-hidden>
            S
          </span>
          <div className="min-w-0">
            <strong className="block truncate">{access.me.workspace.name}</strong>
            <p className="flex flex-wrap items-center gap-2 text-[length:var(--sr-type-small-size)]">
              <span className="truncate">{access.me.owner.name}</span>
              <Badge tone={access.me.workspace.plan === 'pro' ? 'info' : 'neutral'} icon={false}>
                {access.me.workspace.plan === 'pro' ? 'Pro' : 'Starter'}
              </Badge>
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            ref={menuButton}
            type="button"
            variant="outline"
            size="compact"
            className="lg:hidden"
            onClick={() => menu.current?.showModal()}
          >
            <Menu className="size-4" aria-hidden />
            Menu
          </Button>
          <Button
            type="button"
            variant="outline"
            size="compact"
            onClick={() => guard(() => void access.logout())}
          >
            <LogOut className="size-4" aria-hidden />
            Sign out
          </Button>
        </div>
      </header>
      <aside className="hidden lg:block bg-[var(--sr-color-surface)]">
        <Nav />
      </aside>
      <dialog
        ref={menu}
        aria-labelledby="nav-title"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 id="nav-title">Workspace menu</h2>
          <Button type="button" variant="ghost" size="iconCompact" onClick={closeMenu} aria-label="Close menu">
            <X className="size-4" aria-hidden />
          </Button>
        </div>
        <Nav />
      </dialog>
      <ReviewDialog
        open={confirm}
        title="Leave without saving?"
        description="Your unsaved changes will be discarded."
        returnFocus={() => returnFocus.current}
        onOpenChange={(open) => {
          if (!open) pending.current = null;
          setConfirm(open);
        }}
      >
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            pending.current = null;
            setConfirm(false);
          }}
        >
          Stay
        </Button>
        <Button
          type="button"
          variant="destructive"
          onClick={() => {
            const action = pending.current;
            pending.current = null;
            dirtyCards.current.clear();
            setConfirm(false);
            action?.();
          }}
        >
          Leave
        </Button>
      </ReviewDialog>
      <main id="main-content" tabIndex={-1} ref={main} className="sr-enter">
        <SettingsOperationsProvider key={access.epoch} me={access.me}>
          <MasterOperationsProvider>
            <SettingsOutcomesAway />
            <PostingOutcomes />
            {dataRouter && <RouteLeaveGuard dirty={() => dirtyCards.current.size > 0} />}
            <Outlet key={location.pathname} context={{ setDirty } satisfies PrivateOutlet} />
          </MasterOperationsProvider>
        </SettingsOperationsProvider>
      </main>
    </div>
  );
}

function SettingsOutcomesAway() {
  const { pathname } = useLocation();
  const { owner, workspace } = useSettingsOperations();
  if (/^\/app\/settings\/?$/i.test(pathname)) return null;
  return [owner, workspace].map(({ attempt, refresh }, index) => (
    <OperationOutcomePanel
      key={index}
      outcome={attempt?.kind === 'rejected' ? undefined : attempt}
      refresh={refresh}
      recovery={<NavLink to={privateSettings}>Review current settings</NavLink>}
    />
  ));
}
