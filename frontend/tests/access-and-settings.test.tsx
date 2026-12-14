import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { focusManager, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { CURRENCY_CATALOG, type ProblemDetails } from '@stockroom/contracts';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppProviders } from '../src/app/providers/AppProviders';
import { useAccess, type Me } from '../src/app/providers/AccessContext';
import { AppRouter } from '../src/app/router/AppRouter';

const requestId = 'c0acfd0f-17bb-47ba-9bbb-444dfd6a53b5';
const expiresAt = new Date(Date.now() + 600_000).toISOString();
const owner: Me['owner'] = {
  id: 'a'.repeat(24),
  name: 'Initial Owner',
  email: 'owner@example.test',
  role: 'owner',
  status: 'active',
  membershipStatus: 'active',
  revision: '1',
};
const workspace: Me['workspace'] = {
  id: 'b'.repeat(24),
  name: 'Initial Workspace',
  timezone: 'UTC',
  currency: { code: 'INR', minorUnit: 2 },
  plan: 'starter',
  subscriptionMode: 'simulated',
  status: 'active',
  revision: '1',
  planRevision: '1',
  currencyLocked: false,
};
const me: Me = { mode: 'private', owner, workspace, sessionExpiresAt: expiresAt };
const settings = {
  ...workspace,
  currencyEligibility: { editable: true, lock: null, blockers: [] },
};
const options = {
  currencies: Object.entries(CURRENCY_CATALOG).map(([code, minorUnit]) => ({ code, minorUnit })),
  countries: ['IN', 'US', 'GB', 'DE', 'FR', 'CA', 'AU', 'SG', 'AE', 'JP'],
  timezones: ['UTC', 'Asia/Kolkata'],
};

function ok(data: unknown, changed: boolean | null = null) {
  return new Response(
    JSON.stringify({
      data,
      meta: {
        requestId,
        changed,
        applied: {},
        page: null,
        observation: null,
        replayed: null,
        assignments: [],
        summary: null,
      },
    }),
    { headers: { 'Content-Type': 'application/json', 'X-Request-Id': requestId } },
  );
}

function problem(
  status: number,
  code: ProblemDetails['code'],
  extra: Partial<ProblemDetails> = {},
) {
  return new Response(
    JSON.stringify({
      type: 'about:blank',
      title: 'Request failed',
      detail: 'The server rejected this request.',
      status,
      code,
      requestId,
      instance: `urn:uuid:${requestId}`,
      attemptOutcome: 'notAdmitted',
      errors: [],
      errorsTruncated: false,
      context: null,
      ...extra,
    }),
    { status, headers: { 'Content-Type': 'application/problem+json', 'X-Request-Id': requestId } },
  );
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => {
    resolve = done;
  });
  return { promise, resolve };
}

function stubFetch(
  override: (path: string, method: string) => Response | Promise<Response> | undefined,
) {
  const fetch = vi.fn(async (path: string, init?: RequestInit) => {
    const changed = override(path, init?.method ?? 'GET');
    if (changed) return changed;
    if (path === '/api/v1/me' && init?.method === 'GET') return ok(me);
    if (path === '/api/v1/workspace' && init?.method === 'GET') return ok(settings);
    if (path === '/api/v1/workspace/options') return ok(options);
    if (path === '/api/v1/auth/csrf') {
      return ok({ csrfToken: 'A'.repeat(43), sessionKind: 'authenticated', expiresAt });
    }
    throw new Error(`Unexpected request: ${init?.method} ${path}`);
  });
  vi.stubGlobal('fetch', fetch);
  return fetch;
}

async function showSettings() {
  await act(async () => {
    window.history.replaceState({}, '', '/app/settings');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
  render(<AppRouter />);
  await screen.findByLabelText('Workspace name');
}

function leaveSettings() {
  fireEvent.click(screen.getAllByRole('link', { name: 'Dashboard', hidden: true })[0]!);
  const dialog = screen.getByRole('dialog', { name: 'Leave without saving?' });
  fireEvent.click(within(dialog).getByRole('button', { name: 'Leave', exact: true }));
}

afterEach(() => {
  cleanup();
  focusManager.setFocused(undefined);
  vi.unstubAllGlobals();
  window.history.replaceState({}, '', '/');
});

describe('private access boundaries', () => {
  it('refetches ordinary private reads on focus and hides private data during 401 retirement', async () => {
    let workspaceRead = 0;
    let accessRead = 0;
    const recheck = deferred<Response>();
    stubFetch((path, method) => {
      if (path === '/api/v1/me' && ++accessRead > 1) return recheck.promise;
      if (path === '/api/v1/workspace' && method === 'GET') {
        workspaceRead += 1;
        if (workspaceRead === 2)
          return ok({ ...settings, name: 'Refetched Workspace', revision: '2' });
        if (workspaceRead === 3) return problem(401, 'AUTH_REQUIRED');
      }
    });
    await showSettings();
    const focus = () =>
      act(() => {
        focusManager.setFocused(false);
        focusManager.setFocused(true);
      });
    focus();
    await screen.findByDisplayValue('Refetched Workspace');
    focus();
    await screen.findByText('Checking access…');
    expect(screen.queryByDisplayValue('Refetched Workspace')).toBeNull();
    expect(accessRead).toBe(2);
    await act(async () => {
      recheck.resolve(problem(401, 'AUTH_REQUIRED'));
    });
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeTruthy();
    expect(new URLSearchParams(location.search).get('returnTo')).toBe('/app/settings');
  });

  it('clears the retired query client and ignores an old-epoch 401 and current 403s', async () => {
    let reads = 0;
    let accessRead = 0;
    const old = deferred<Response>();
    stubFetch((path) => {
      if (path === '/api/v1/me') accessRead += 1;
      if (path === '/api/v1/workspace') {
        reads += 1;
        if (reads === 1) return old.promise;
        return problem(403, reads === 2 ? 'PLAN_REQUIRED' : 'CSRF_REJECTED');
      }
    });
    let formerCache: QueryClient | undefined;
    const errors = vi.fn();
    function Probe() {
      const access = useAccess();
      const cache = useQueryClient();
      return (
        <>
          <output>{access.phase}</output>
          <button
            type="button"
            onClick={() => {
              formerCache ??= cache;
              cache.setQueryData(['test-private'], 'private result');
              void access.privateApi().workspace().catch(errors);
            }}
          >
            Read
          </button>
          <button type="button" onClick={() => void access.retry()}>
            Renew
          </button>
        </>
      );
    }
    render(
      <MemoryRouter initialEntries={['/app/settings']}>
        <AppProviders>
          <Probe />
        </AppProviders>
      </MemoryRouter>,
    );
    await screen.findByText('private');
    fireEvent.click(screen.getByText('Read'));
    fireEvent.click(screen.getByText('Renew'));
    await waitFor(() => expect(accessRead).toBe(2));
    await screen.findByText('private');
    expect(formerCache?.getQueryData(['test-private'])).toBeUndefined();
    await act(async () => {
      old.resolve(problem(401, 'AUTH_REQUIRED'));
    });
    fireEvent.click(screen.getByText('Read'));
    fireEvent.click(screen.getByText('Read'));
    await waitFor(() => expect(errors).toHaveBeenCalledTimes(3));
    expect(accessRead).toBe(2);
    expect(screen.getByText('private')).toBeTruthy();
  });
});

describe('route-lived settings saves', () => {
  it('keeps acceptance after leaving mid-save and reports a separate refresh failure', async () => {
    const patch = deferred<Response>();
    let patched = false;
    const fetch = stubFetch((path, method) => {
      if (path === '/api/v1/me' && method === 'PATCH') {
        patched = true;
        return patch.promise;
      }
      if (path === '/api/v1/me' && patched) return problem(503, 'SERVICE_UNAVAILABLE');
    });
    await showSettings();
    fireEvent.change(screen.getByLabelText('Owner name'), { target: { value: 'Saved Owner' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save profile' }));
    await waitFor(() => expect(patched).toBe(true));
    leaveSettings();
    expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeTruthy();
    await act(async () => {
      patch.resolve(ok({ ...owner, name: 'Saved Owner', revision: '2' }, true));
    });
    expect(await screen.findByText('Owner profile saved.')).toBeTruthy();
    expect(
      await screen.findByText('Saved, but the latest settings could not be refreshed.'),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole('link', { name: 'Review current settings' }));
    expect(await screen.findByDisplayValue('Saved Owner')).toBeTruthy();
    expect(fetch.mock.calls.filter(([, init]) => init?.method === 'PATCH')).toHaveLength(1);
  });

  it('blocks another workspace save until an explicit read and never auto-resubmits an unknown save', async () => {
    const patch = deferred<Response>();
    let patched = false;
    let authoritative = settings;
    const fetch = stubFetch((path, method) => {
      if (path !== '/api/v1/workspace') return;
      if (method === 'PATCH') {
        patched = true;
        return patch.promise;
      }
      return ok(authoritative);
    });
    await showSettings();
    fireEvent.change(screen.getByLabelText('Workspace name'), {
      target: { value: 'Possibly Saved' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Save workspace' }));
    await waitFor(() => expect(patched).toBe(true));
    leaveSettings();
    authoritative = { ...settings, name: 'Possibly Saved', revision: '2' };
    await act(async () => {
      patch.resolve(new Response('lost response', { status: 502 }));
    });
    expect(await screen.findByText(/workspace settings save could not be confirmed/)).toBeTruthy();
    fireEvent.click(screen.getByRole('link', { name: 'Review current settings' }));
    await screen.findByLabelText('Workspace name');
    fireEvent.change(screen.getByLabelText('Workspace name'), { target: { value: 'New attempt' } });
    const save = screen.getByRole<HTMLButtonElement>('button', { name: 'Save workspace' });
    expect(save.disabled).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Reload workspace' }));
    expect(await screen.findByText(/They do not confirm what happened/)).toBeTruthy();
    expect(await screen.findByDisplayValue('Possibly Saved')).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Workspace name'), { target: { value: 'New attempt' } });
    expect(save.disabled).toBe(false);
    expect(fetch.mock.calls.filter(([, init]) => init?.method === 'PATCH')).toHaveLength(1);
  });

  it('keeps a dirty draft on a newer background read and shows linked field errors and frozen currency review', async () => {
    let current = settings;
    const fetch = stubFetch((path, method) =>
      path === '/api/v1/workspace' && method === 'GET' ? ok(current) : undefined,
    );
    await showSettings();
    const name = screen.getByLabelText<HTMLInputElement>('Workspace name');
    const save = screen.getByRole<HTMLButtonElement>('button', { name: 'Save workspace' });
    fireEvent.change(name, { target: { value: '' } });
    fireEvent.click(save);
    const summary = screen.getByRole('alert');
    expect(document.activeElement).toBe(summary);
    fireEvent.click(within(summary).getByRole('link', { name: /valid workspace name/ }));
    expect(document.activeElement).toBe(name);
    expect(name.getAttribute('aria-invalid')).toBe('true');
    fireEvent.change(name, { target: { value: 'Draft name' } });
    fireEvent.change(screen.getByLabelText('Base currency'), { target: { value: 'JPY' } });
    fireEvent.click(save);
    const review = screen.getByRole('dialog', { name: 'Review base currency change' });
    expect(within(review).getByText(/INR to JPY.*does not convert.*rewrite history/)).toBeTruthy();
    fireEvent.click(within(review).getByRole('button', { name: 'Back to editing' }));
    current = { ...settings, name: 'External update', revision: '2' };
    act(() => {
      focusManager.setFocused(false);
      focusManager.setFocused(true);
    });
    expect(
      await screen.findByText(/Workspace settings or currency eligibility changed/),
    ).toBeTruthy();
    expect(name.value).toBe('Draft name');
    expect(save.disabled).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Reload workspace' }));
    expect(await screen.findByDisplayValue('External update')).toBeTruthy();
    expect(fetch.mock.calls.filter(([, init]) => init?.method === 'PATCH')).toHaveLength(0);
  });
});
