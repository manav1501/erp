import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { LoginInputSchema } from '@stockroom/contracts';
import { useAccess } from '../../app/providers/AccessContext';
import { loginDestination } from '../../app/router/privateReadRoutes';
import { DeliveryUnknown, RequestProblem } from '../../lib/api/accessApi';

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
    <section className="surface mx-auto grid max-w-md gap-5" aria-labelledby="sign-in">
      <h1 id="sign-in">Sign in</h1>
      {access.phase === 'signing-out' ? (
        <p role="status">Signing out…</p>
      ) : access.phase === 'signout-pending' ? (
        <>
          <p role="status">Sign-out could not be confirmed.</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => void access.retry()}>
              Check access
            </button>
            <button type="button" onClick={() => void access.logout()}>
              Retry sign-out
            </button>
          </div>
        </>
      ) : (
        <form className="grid gap-4" onSubmit={(event) => void submit(event)} aria-busy={busy}>
          {access.phase === 'checking' && <p role="status">Checking access…</p>}
          {access.phase === 'unavailable' && (
            <p role="status">
              Workspace access is temporarily unavailable.{' '}
              <button type="button" onClick={() => void access.retry()}>
                Check access
              </button>
            </p>
          )}
          {error && (
            <p className="notice notice-error" role="alert">
              {error}
            </p>
          )}
          <label className="field">
            Email{' '}
            <input
              name="email"
              type="email"
              autoComplete="username"
              autoCapitalize="none"
              required
            />
          </label>
          <label className="field">
            Password{' '}
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          <button type="submit" className="primary" disabled={!canSubmit}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      )}
      <div className="flex flex-wrap gap-4">
        <Link to="/">Return to site</Link>
        <Link to="/demo">Explore demo</Link>
      </div>
    </section>
  );
}
