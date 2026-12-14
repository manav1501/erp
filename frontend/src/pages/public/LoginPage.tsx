import { useRef, useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { LoginInputSchema } from '@stockroom/contracts';
import { LockKeyhole, Mail } from 'lucide-react';
import { useAccess } from '../../app/providers/AccessContext';
import { loginDestination } from '../../app/router/privateReadRoutes';
import { DeliveryUnknown, RequestProblem } from '../../lib/api/accessApi';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { LoginRoleDirectory } from './LoginRoleDirectory';

export function LoginPage() {
  const access = useAccess();
  const location = useLocation();
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const canSubmit = !busy && access.phase === 'anonymous';
  if (access.phase === 'private')
    return <Navigate to={loginDestination(location.search)} replace />;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const parsed = LoginInputSchema.safeParse({
      email: fields.get('email'),
      password: fields.get('password'),
    });
    if (!parsed.success) {
      setError('Enter a valid email address and password.');
      return;
    }
    const id = access.epoch;
    setError('');
    setBusy(true);
    try {
      await access.login(parsed.data);
    } catch (problem) {
      if (problem instanceof DeliveryUnknown || access.current(id)) {
        const context = problem instanceof RequestProblem ? problem.problem.context : null;
        setError(
          context?.kind === 'retry'
            ? 'Try signing in again in ' + context.retryAfterSeconds + ' seconds.'
            : problem instanceof RequestProblem
              ? problem.problem.detail
              : 'Sign-in could not be confirmed. Try again once access has been checked.',
        );
      }
    } finally {
      const password = form.elements.namedItem('password');
      if (password instanceof HTMLInputElement) password.value = '';
      setBusy(false);
    }
  }

  return (
    <div className="sr-enter">
      <header className="mb-8">
        <h1
          id="sign-in"
          className="text-[length:var(--sr-type-page-size)] leading-[var(--sr-type-page-leading)] font-semibold tracking-[var(--sr-tracking-heading)]"
        >
          Sign in to Stockroom
        </h1>
        <p className="mt-2 text-[length:var(--sr-type-body-size)] text-[var(--sr-color-foreground-muted)]">
          Use the configured Owner/Admin credentials for your private workspace.
        </p>
      </header>

      {access.phase === 'signing-out' ? (
        <InlineNotice tone="info">Signing out…</InlineNotice>
      ) : access.phase === 'signout-pending' ? (
        <div className="grid gap-3">
          <InlineNotice tone="warning">Sign-out could not be confirmed.</InlineNotice>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={() => void access.retry()}>
              Check access
            </Button>
            <Button type="button" onClick={() => void access.logout()}>
              Retry sign-out
            </Button>
          </div>
        </div>
      ) : (
        <form className="grid gap-5" onSubmit={(event) => void submit(event)} aria-busy={busy}>
          {access.phase === 'checking' && (
            <InlineNotice tone="info">Checking access…</InlineNotice>
          )}
          {access.phase === 'unavailable' && (
            <InlineNotice tone="warning">
              Workspace access is temporarily unavailable.{' '}
              <Button type="button" variant="link" size="compact" onClick={() => void access.retry()}>
                Check access
              </Button>
            </InlineNotice>
          )}
          {error && <InlineNotice tone="danger">{error}</InlineNotice>}
          <div className="grid gap-[var(--sr-field-stack-gap)]">
            <Label
              htmlFor="login-email"
              className="text-[length:var(--sr-type-caption-size)] font-medium uppercase tracking-[var(--sr-tracking-caption)] text-[var(--sr-color-foreground-muted)]"
            >
              Email
            </Label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--sr-color-foreground-muted)]"
                aria-hidden
              />
              <Input
                ref={emailRef}
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                autoCapitalize="none"
                required
                className="min-h-[var(--sr-control-auth-min-block)] pl-10"
              />
            </div>
          </div>
          <div className="grid gap-[var(--sr-field-stack-gap)]">
            <Label
              htmlFor="login-password"
              className="text-[length:var(--sr-type-caption-size)] font-medium uppercase tracking-[var(--sr-tracking-caption)] text-[var(--sr-color-foreground-muted)]"
            >
              Password
            </Label>
            <div className="relative">
              <LockKeyhole
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--sr-color-foreground-muted)]"
                aria-hidden
              />
              <Input
                ref={passwordRef}
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="min-h-[var(--sr-control-auth-min-block)] pl-10"
              />
            </div>
          </div>
          <Button type="submit" size="auth" className="w-full" busy={busy} disabled={!canSubmit}>
            {busy ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
      )}

      {access.phase !== 'signing-out' && access.phase !== 'signout-pending' && (
        <LoginRoleDirectory emailRef={emailRef} passwordRef={passwordRef} />
      )}

      <footer className="mt-8 border-t border-[var(--sr-color-border-subtle)] pt-5 text-[length:var(--sr-type-small-size)]">
        <Link to="/" className="text-[var(--sr-color-foreground-muted)] no-underline hover:text-[var(--sr-color-primary)]">
          Return to site
        </Link>
      </footer>
    </div>
  );
}
