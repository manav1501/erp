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
  ChevronsLeft,
  ChevronsRight,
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../components/ui/tooltip';
import { ThemeProvider, ThemeShell } from '../../components/providers/ThemeProvider';
import { ThemeToggle } from '../../components/ui/theme-toggle';
import { cn } from '../../lib/utils';

const SIDEBAR_KEY = 'sr-sidebar-collapsed';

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

function Nav({ collapsed }: { collapsed: boolean }) {
  return (
    <nav aria-label="Workspace" className="workspace-nav">
      {navigation.map(({ group, icon: GroupIcon, links }) => (
        <section key={group} aria-label={group}>
          {links.length > 1 && !collapsed && (
            <p className="flex items-center gap-2 px-2 text-[length:var(--sr-type-caption-size)] uppercase tracking-wide">
              <GroupIcon className="size-3.5" aria-hidden strokeWidth={2} />
              {group}
            </p>
          )}
          {links.map(([label, to]) => {
            const Icon = linkIcons[to] ?? GroupIcon;
            const link = (
              <NavLink
                end
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    'group flex items-center gap-2 rounded-[var(--sr-radius-sm)] border-l-[3px] border-transparent no-underline text-[var(--sr-color-foreground)]',
                    collapsed ? 'justify-center px-2' : 'px-2.5',
                    isActive &&
                      'bg-[var(--sr-color-selection)] text-[var(--sr-color-selection-foreground)] border-l-[var(--sr-color-selection-indicator)] font-medium',
                  )
                }
              >
                <Icon className="size-[var(--sr-icon-md)] shrink-0 opacity-80" aria-hidden strokeWidth={2} />
                {!collapsed && <span className="truncate">{label}</span>}
                {collapsed && <span className="sr-only">{label}</span>}
              </NavLink>
            );
            if (!collapsed) return <div key={to}>{link}</div>;
            return (
              <Tooltip key={to}>
                <TooltipTrigger asChild>
                  <div>{link}</div>
                </TooltipTrigger>
                <TooltipContent side="right">{label}</TooltipContent>
              </Tooltip>
            );
          })}
        </section>
      ))}
    </nav>
  );
}

function PrivateShellInner() {
  const access = useAccess();
  const dataRouter = useContext(UNSAFE_DataRouterContext);
  const location = useLocation();
  const navigate = useNavigate();
  const main = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pending = useRef<(() => void) | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const dirtyCards = useRef(new Set<SettingsCard>());
  const [confirm, setConfirm] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_KEY) === '1';
    } catch {
      return false;
    }
  });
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
  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0');
    } catch {
      /* ignore */
    }
  }, [collapsed]);

  function closeMenu() {
    setMobileOpen(false);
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
    if (mobileOpen && link.getAttribute('aria-current') === 'page') {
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

  const initial = (access.me.workspace.name.trim()[0] || 'S').toUpperCase();
  const planLabel = access.me.workspace.plan === 'pro' ? 'Pro' : 'Starter';

  return (
    <ThemeShell
      className={cn('private-shell', collapsed && 'private-shell--collapsed')}
    >
      <div className="contents" onClickCapture={intercept}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <header className="private-header">
          <div className="flex items-center gap-3 min-w-0">
            <Button
              ref={menuButton}
              type="button"
              variant="outline"
              size="iconCompact"
              className="lg:hidden"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-4" aria-hidden />
            </Button>
            <div className="hidden sm:flex size-8 items-center justify-center rounded-[var(--sr-radius-md)] bg-[var(--sr-color-primary)] text-[length:var(--sr-type-small-size)] font-semibold text-[var(--sr-color-on-primary)]">
              {initial}
            </div>
            <div className="min-w-0">
              <strong className="block truncate text-[length:var(--sr-type-body-size)]">
                {access.me.workspace.name}
              </strong>
              <p className="flex flex-wrap items-center gap-2 text-[length:var(--sr-type-caption-size)]">
                <span className="truncate">{access.me.owner.name}</span>
                <Badge tone={access.me.workspace.plan === 'pro' ? 'info' : 'neutral'} icon={false}>
                  {planLabel}
                </Badge>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ThemeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="outline" size="compact">
                  Account
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  <div className="grid gap-0.5">
                    <span>{access.me.owner.name}</span>
                    <span className="font-normal text-[var(--sr-color-foreground-muted)]">
                      {access.me.owner.email}
                    </span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={() =>
                    guard(() => {
                      void navigate('/app/settings');
                    })
                  }
                >
                  <Settings className="size-4" aria-hidden />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() =>
                    guard(() => {
                      void navigate('/app/settings/billing');
                    })
                  }
                >
                  Plan details
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={() => guard(() => void access.logout())}
                  className="text-[var(--sr-color-danger-foreground)]"
                >
                  <LogOut className="size-4" aria-hidden />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <aside className="private-aside hidden lg:flex flex-col bg-[var(--sr-color-surface)]">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--sr-color-border-subtle)] px-3 py-3.5">
            {!collapsed ? (
              <span className="inline-flex items-center gap-2 text-[length:var(--sr-type-body-size)] font-semibold tracking-tight">
                <span className="sr-brand-mark" aria-hidden>
                  S
                </span>
                Stockroom
              </span>
            ) : (
              <span className="sr-brand-mark mx-auto" aria-hidden>
                S
              </span>
            )}
            {!collapsed && (
              <Button
                type="button"
                variant="ghost"
                size="iconCompact"
                aria-label="Collapse sidebar"
                onClick={() => setCollapsed(true)}
              >
                <ChevronsLeft className="size-4" aria-hidden />
              </Button>
            )}
          </div>
          {collapsed && (
            <div className="flex justify-center border-b border-[var(--sr-color-border-subtle)] py-2">
              <Button
                type="button"
                variant="ghost"
                size="iconCompact"
                aria-label="Expand sidebar"
                onClick={() => setCollapsed(false)}
              >
                <ChevronsRight className="size-4" aria-hidden />
              </Button>
            </div>
          )}
          <TooltipProvider delayDuration={200}>
            <div className="min-h-0 flex-1 overflow-auto">
              <Nav collapsed={collapsed} />
            </div>
          </TooltipProvider>
        </aside>
        <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
          <DialogContent className="left-0 top-0 h-dvh w-[min(20rem,100%)] max-w-none translate-x-0 translate-y-0 rounded-none border-y-0 border-l-0 p-0 sm:rounded-none">
            <DialogHeader className="border-b border-[var(--sr-color-border-subtle)] px-4 py-3">
              <DialogTitle>Workspace menu</DialogTitle>
            </DialogHeader>
            <div className="overflow-auto" onClick={() => closeMenu()}>
              <Nav collapsed={false} />
            </div>
          </DialogContent>
        </Dialog>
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
          <div className="flex flex-wrap justify-end gap-2">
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
          </div>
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
    </ThemeShell>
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

export function PrivateLayout() {
  return (
    <ThemeProvider>
      <PrivateShellInner />
    </ThemeProvider>
  );
}
