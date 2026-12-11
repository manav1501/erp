import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import {
  accessApi,
  DeliveryUnknown,
  privateAccessApi,
  RequestProblem,
} from '../../lib/api/accessApi';
import { AccessContext, type Access, type Me } from './AccessContext';
import { PostingOperationsProvider } from './PostingOperations';

function client() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 0,
        gcTime: 300_000,
        retry: (attempt, error) =>
          attempt < 2 && (!(error instanceof RequestProblem) || error.problem.status >= 500),
        retryDelay: (attempt) => [1_000, 2_000][attempt] ?? 2_000,
        refetchOnWindowFocus: true,
      },
      mutations: { retry: false, networkMode: 'always' },
    },
  });
}

const hintName = 'stockroom.access.changed';
type Hint = 'changed' | 'signout-start' | 'signed-out';

export function AppProviders({ children }: { children: ReactNode }) {
  const location = useLocation();
  const landing = location.pathname === '/';
  const demo = /^\/demo(?:\/|$)/.test(location.pathname);
  const publicOnly = /^\/(?:login\/*)?$/i.test(location.pathname);
  const [cache, setCache] = useState(client);
  const cacheRef = useRef(cache);
  const epoch = useRef(0);
  const [visibleEpoch, setEpoch] = useState(0);
  const [phase, setPhase] = useState<Access['phase']>('checking');
  const [me, setMe] = useState<Me | null>(null);
  const csrf = useRef<{ value: string; expiresAt: number } | null>(null);
  const privacyLock = useRef(false);
  const channel = useRef<BroadcastChannel | null>(null);
  const read = useRef<AbortController | null>(null);
  const activeMe = useRef<Me | null>(null);

  const invalidate = useCallback(() => {
    ++epoch.current;
    read.current?.abort();
    csrf.current = null;
    void cacheRef.current.cancelQueries();
    cacheRef.current.clear();
    return epoch.current;
  }, []);
  const retire = useCallback(() => {
    const id = invalidate();
    setEpoch(id);
    cacheRef.current = client();
    setCache(cacheRef.current);
    setMe(null);
    activeMe.current = null;
    return id;
  }, [invalidate]);
  const publish = useCallback((value: Hint) => {
    if (channel.current) return channel.current.postMessage(value);
    try {
      localStorage.setItem(hintName, value);
      localStorage.removeItem(hintName);
    } catch {
      /* lifecycle fallback */
    }
  }, []);

  const check = useCallback(
    async (unlock = false) => {
      const id = retire();
      if (unlock) privacyLock.current = false;
      setPhase(privacyLock.current ? 'signout-pending' : 'checking');
      const controller = new AbortController();
      read.current = controller;
      try {
        const response = await accessApi.me(controller.signal);
        if (id !== epoch.current || privacyLock.current) return;
        if (!response) throw new DeliveryUnknown();
        setMe(response.data);
        activeMe.current = response.data;
        setPhase('private');
      } catch (error) {
        if (id !== epoch.current) return;
        if (error instanceof RequestProblem && error.problem.status === 401) {
          privacyLock.current = false;
          setPhase('anonymous');
        } else if (!privacyLock.current) setPhase('unavailable');
      }
    },
    [retire],
  );

  const isPrivateEpoch = useCallback(
    () => visibleEpoch === epoch.current && activeMe.current !== null,
    [visibleEpoch],
  );
  const unauthorized = useCallback(() => {
    if (isPrivateEpoch()) void check();
  }, [check, isPrivateEpoch]);
  const privateApi = useCallback(
    () => privateAccessApi({ current: isPrivateEpoch, unauthorized }),
    [isPrivateEpoch, unauthorized],
  );

  useEffect(() => {
    if (demo || landing) return;
    const hint = (value: unknown) => {
      if (value === 'signout-start') {
        privacyLock.current = true;
        retire();
        setPhase('signout-pending');
      } else if (value === 'signed-out' || value === 'changed') void check(value === 'signed-out');
    };
    try {
      channel.current = new BroadcastChannel(hintName);
      channel.current.onmessage = (event: MessageEvent<unknown>) => hint(event.data);
    } catch {
      channel.current = null;
    }
    const storage = (event: StorageEvent) => {
      if (event.key === hintName) hint(event.newValue);
    };
    window.addEventListener('storage', storage);
    void check();
    return () => {
      invalidate();
      channel.current?.close();
      channel.current = null;
      window.removeEventListener('storage', storage);
    };
  }, [check, demo, landing, invalidate, retire]);

  useEffect(() => {
    // Initial resolution and explicit login recovery are handled separately.
    if (demo || publicOnly) return;
    const controller = new AbortController();
    const validate = () => {
      if (privacyLock.current) return;
      const before = activeMe.current;
      const id = epoch.current;
      if (!before) {
        void check();
        return;
      }
      void accessApi
        .me(controller.signal)
        .then((response) => {
          if (controller.signal.aborted || id !== epoch.current) return;
          const after = response?.data;
          if (
            !after ||
            after.owner.id !== before.owner.id ||
            after.workspace.id !== before.workspace.id ||
            after.sessionExpiresAt !== before.sessionExpiresAt
          ) {
            void check();
            return;
          }
          const current = activeMe.current;
          if (!current) return;
          const owner =
            BigInt(after.owner.revision) >= BigInt(current.owner.revision)
              ? after.owner
              : current.owner;
          const latestWorkspace =
            BigInt(after.workspace.revision) >= BigInt(current.workspace.revision)
              ? after.workspace
              : current.workspace;
          const latestPlan =
            BigInt(after.workspace.planRevision) >= BigInt(current.workspace.planRevision)
              ? after.workspace
              : current.workspace;
          const safe = {
            ...after,
            owner,
            workspace: {
              ...latestWorkspace,
              plan: latestPlan.plan,
              planRevision: latestPlan.planRevision,
            },
          };
          activeMe.current = safe;
          setMe(safe);
        })
        .catch(() => {
          if (!controller.signal.aborted && id === epoch.current) void check();
        });
    };
    const restored = (event: PageTransitionEvent) => {
      if (event.persisted && !privacyLock.current) void check();
    };
    window.addEventListener('focus', validate);
    window.addEventListener('online', validate);
    window.addEventListener('pageshow', restored);
    return () => {
      controller.abort();
      window.removeEventListener('focus', validate);
      window.removeEventListener('online', validate);
      window.removeEventListener('pageshow', restored);
    };
  }, [check, demo, publicOnly]);

  useEffect(() => {
    if (!me || phase !== 'private') return;
    const expiresAt = Date.parse(me.sessionExpiresAt);
    const timer = window.setTimeout(
      () => {
        if (publicOnly) {
          retire();
          setPhase('anonymous');
        } else void check();
      },
      Math.max(0, expiresAt - Date.now()),
    );
    return () => window.clearTimeout(timer);
  }, [check, me, phase, publicOnly, retire]);

  async function token() {
    if (csrf.current && csrf.current.expiresAt > Date.now()) return csrf.current.value;
    const id = epoch.current;
    const result = await (activeMe.current ? privateApi().bootstrap() : accessApi.bootstrap());
    if (id !== epoch.current || !result) throw new DeliveryUnknown();
    if (activeMe.current && result.data.sessionKind !== 'authenticated') {
      await check();
      throw new Error('Sign in again before making changes.');
    }
    csrf.current = { value: result.data.csrfToken, expiresAt: Date.parse(result.data.expiresAt) };
    return csrf.current.value;
  }

  async function login(input: { email: string; password: string }) {
    const id = visibleEpoch;
    if (phase !== 'anonymous' || id !== epoch.current) return;
    try {
      const signing = await token();
      if (id !== epoch.current) return;
      const result = await accessApi.login(input, signing);
      if (id !== epoch.current) return;
      if (!result) throw new DeliveryUnknown();
      retire();
      privacyLock.current = false;
      csrf.current = { value: result.data.csrfToken, expiresAt: Date.parse(result.data.expiresAt) };
      setMe(result.data.context);
      activeMe.current = result.data.context;
      setPhase('private');
      publish('changed');
    } catch (error) {
      if (id !== epoch.current) return;
      if (error instanceof RequestProblem && error.problem.code === 'CSRF_REJECTED') {
        csrf.current = null;
      }
      if (error instanceof DeliveryUnknown) void check();
      throw error;
    }
  }

  async function logout() {
    privacyLock.current = true;
    const frozenToken =
      csrf.current && csrf.current.expiresAt > Date.now() ? csrf.current.value : null;
    const id = retire();
    setPhase('signing-out');
    publish('signout-start');
    try {
      const signing = frozenToken ?? (await accessApi.bootstrap())?.data.csrfToken;
      if (!signing || id !== epoch.current) return;
      await accessApi.logout(signing);
      if (id !== epoch.current) return;
      privacyLock.current = false;
      setPhase('anonymous');
      publish('signed-out');
    } catch {
      if (id === epoch.current) await check();
    }
  }

  return (
    <QueryClientProvider client={cache}>
      <AccessContext.Provider
        value={{
          phase,
          me,
          epoch: visibleEpoch,
          retry: check,
          enter: check,
          login,
          logout,
          token,
          clearToken: (id) => {
            if (id === epoch.current) csrf.current = null;
          },
          privateApi,
          current: (id) => id === epoch.current,
          updateMe: (update, id) => {
            if (id === epoch.current && activeMe.current) {
              const value = update(activeMe.current);
              activeMe.current = value;
              setMe(value);
            }
          },
        }}
      >
        <PostingOperationsProvider>{children}</PostingOperationsProvider>
      </AccessContext.Provider>
    </QueryClientProvider>
  );
}
