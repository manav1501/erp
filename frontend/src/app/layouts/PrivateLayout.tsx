import { useCallback, useContext, useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  NavLink,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
  UNSAFE_DataRouterContext,
} from 'react-router-dom';
import { useAccess } from '../providers/AccessContext';
import { SettingsOperationsProvider } from '../providers/SettingsOperations';
import { useSettingsOperations } from '../providers/settingsOperationsContext';
import { loginRedirect, privateSettings } from '../router/privateReadRoutes';
import { OperationOutcomePanel } from '../../components/feedback/OperationOutcomePanel';
import { MasterOperationsProvider } from '../providers/MasterOperations';
import { RouteLeaveGuard } from '../../components/forms/RouteLeaveGuard';
import { ReviewDialog } from '../../components/ui/ReviewDialog';

const navigation = [
  ['Dashboard', [['Dashboard', '/app']]],
  ['Products', [['Products', '/app/products']]],
  [
    'Contacts',
    [
      ['Suppliers', '/app/suppliers'],
      ['Customers', '/app/customers'],
    ],
  ],
  [
    'Inventory',
    [
      ['Inventory', '/app/inventory'],
      ['Warehouses', '/app/warehouses'],
      ['Transfers', '/app/transfers'],
      ['Counts', '/app/counts'],
      ['Movements', '/app/movements'],
    ],
  ],
  [
    'Purchasing',
    [
      ['Purchase orders', '/app/purchase-orders'],
      ['Receipts', '/app/receipts'],
    ],
  ],
  [
    'Sales',
    [
      ['Sales orders', '/app/sales-orders'],
      ['Shipments', '/app/shipments'],
    ],
  ],
  ['Reports', [['Reports', '/app/reports']]],
  [
    'Settings',
    [
      ['Settings', '/app/settings'],
      ['Plan details', '/app/settings/billing'],
    ],
  ],
] as const;
type SettingsCard = string;
export type PrivateOutlet = { setDirty: (card: SettingsCard, value: boolean) => void };

function Nav() {
  return (
    <nav aria-label="Workspace" className="workspace-nav">
      {navigation.map(([group, links]) => (
        <section key={group} aria-label={group}>
          {links.length > 1 && <p>{group}</p>}
          {links.map(([label, to]) => (
            <NavLink end key={to} to={to}>
              {label}
            </NavLink>
          ))}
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
      <main className="surface mx-auto mt-10 max-w-xl">
        <h1>Workspace access</h1>
        {access.phase === 'unavailable' ? (
          <>
            <p role="status">The workspace is temporarily unavailable.</p>
            <button type="button" onClick={() => void access.retry()}>
              Check access
            </button>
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
        <div>
          <strong>{access.me.workspace.name}</strong>
          <p>
            {access.me.owner.name} · {access.me.workspace.plan === 'pro' ? 'Pro' : 'Starter'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            ref={menuButton}
            type="button"
            className="lg:hidden"
            onClick={() => menu.current?.showModal()}
          >
            Menu
          </button>
          <button type="button" onClick={() => guard(() => void access.logout())}>
            Sign out
          </button>
        </div>
      </header>
      <aside className="hidden lg:block">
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
        <h2 id="nav-title">Workspace menu</h2>
        <button type="button" onClick={closeMenu}>
          Close menu
        </button>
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
        <button
          type="button"
          onClick={() => {
            pending.current = null;
            setConfirm(false);
          }}
        >
          Stay
        </button>
        <button
          type="button"
          onClick={() => {
            const action = pending.current;
            pending.current = null;
            dirtyCards.current.clear();
            setConfirm(false);
            action?.();
          }}
        >
          Leave
        </button>
      </ReviewDialog>
      <main id="main-content" tabIndex={-1} ref={main}>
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
import { PostingOutcomes } from '../../components/feedback/PostingOutcomes';
