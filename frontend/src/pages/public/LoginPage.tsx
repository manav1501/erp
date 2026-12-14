import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { LoginInputSchema } from '@stockroom/contracts';
import { LockKeyhole, Mail } from 'lucide-react';
import { useAccess } from '../../app/providers/AccessContext';
import { loginDestination } from '../../app/router/privateReadRoutes';
import { DeliveryUnknown, RequestProblem } from '../../lib/api/accessApi';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { InlineNotice } from '../../components/feedback/InlineNotice';

export function LoginPage() {
  const access = useAccess();
  const location = useLocation();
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
    <div className="mx-auto flex min-h-[70vh] max-w-sm items-center sr-enter">
      <Card className="w-full shadow-[var(--sr-shadow-lg)]" aria-labelledby="sign-in">
        <CardHeader className="items-center gap-1 pb-2 text-center">
          <div className="mx-auto mb-1 sr-brand-mark" aria-hidden>
            S
          </div>
          <CardTitle id="sign-in" className="text-[length:var(--sr-type-page-size)]">
            Sign in
          </CardTitle>
          <CardDescription>
            Sign in with the configured Owner/Admin credentials for your private workspace.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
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
            <form className="grid gap-3.5" onSubmit={(event) => void submit(event)} aria-busy={busy}>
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
              {error && (
                <InlineNotice tone="danger">{error}</InlineNotice>
              )}
              <div className="grid gap-[var(--sr-field-stack-gap)]">
                <Label htmlFor="login-email">Email</Label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--sr-color-foreground-muted)]"
                    aria-hidden
                  />
                  <Input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    autoCapitalize="none"
                    required
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="grid gap-[var(--sr-field-stack-gap)]">
                <Label htmlFor="login-password">Password</Label>
                <div className="relative">
                  <LockKeyhole
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--sr-color-foreground-muted)]"
                    aria-hidden
                  />
                  <Input
                    id="login-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="pl-10"
                  />
                </div>
              </div>
              <Button type="submit" size="lg" className="w-full" busy={busy} disabled={!canSubmit}>
                {busy ? 'Signing in…' : 'Sign in'}
              </Button>
            </form>
          )}
        </CardContent>
        <CardFooter className="justify-center gap-4 pt-2 text-[length:var(--sr-type-small-size)]">
          <Link to="/">Return to site</Link>
          <Link to="/demo">Explore demo</Link>
        </CardFooter>
      </Card>
    </div>
  );
}
