import { useEffect, useState, type RefObject } from 'react';
import type { RoleDirectorySchema } from '@stockroom/contracts';
import type { z } from 'zod';
import { Eye, EyeOff } from 'lucide-react';
import { fetchRoleDirectory } from '../../lib/api/accessApi';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { InlineNotice } from '../../components/feedback/InlineNotice';

type DirectoryEntry = z.infer<typeof RoleDirectorySchema>[number];

type Props = {
  emailRef: RefObject<HTMLInputElement | null>;
  passwordRef: RefObject<HTMLInputElement | null>;
};

function RoleCredentialRow({
  entry,
  onFill,
}: {
  entry: DirectoryEntry;
  onFill: () => void;
}) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <article className="rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] p-4">
      <header className="grid gap-1">
        <h3 className="text-[length:var(--sr-type-body-size)] font-semibold">{entry.label}</h3>
        <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          {entry.blurb}
        </p>
      </header>
      <dl className="mt-3 grid gap-2 text-[length:var(--sr-type-small-size)]">
        <div className="grid gap-1">
          <dt className="text-[var(--sr-color-foreground-muted)]">Email</dt>
          <dd>
            <code className="break-all">{entry.email}</code>
          </dd>
        </div>
        <div className="grid gap-1">
          <dt className="text-[var(--sr-color-foreground-muted)]">Password</dt>
          <dd className="flex flex-wrap items-center gap-2">
            <Input
              readOnly
              type={showPassword ? 'text' : 'password'}
              value={entry.password}
              className="min-h-9 flex-1 font-mono text-[length:var(--sr-type-small-size)]"
              aria-label={`Password for ${entry.label}`}
            />
            <Button
              type="button"
              variant="outline"
              size="iconCompact"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
            </Button>
          </dd>
        </div>
      </dl>
      <Button type="button" variant="secondary" size="compact" className="mt-3" onClick={onFill}>
        Fill credentials
      </Button>
    </article>
  );
}

export function LoginRoleDirectory({ emailRef, passwordRef }: Props) {
  const [entries, setEntries] = useState<DirectoryEntry[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    void fetchRoleDirectory(controller.signal)
      .then(setEntries)
      .catch(() => {
        if (!controller.signal.aborted) setError('Role directory could not be loaded.');
      });
    return () => controller.abort();
  }, []);

  function fill(entry: DirectoryEntry) {
    if (emailRef.current) emailRef.current.value = entry.email;
    if (passwordRef.current) passwordRef.current.value = entry.password;
    emailRef.current?.focus();
  }

  return (
    <details className="mt-8 rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] p-4 open:shadow-[var(--sr-shadow-sm)]">
      <summary className="cursor-pointer list-none text-[length:var(--sr-type-body-size)] font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
        Try every role
      </summary>
      <div className="mt-4 grid gap-4">
        <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          Shared portfolio demo accounts for each workspace role. They use the same live workspace
          data; switching roles does not reset stock, orders, or settings.
        </p>
        {error && <InlineNotice tone="warning">{error}</InlineNotice>}
        {entries === null && !error && <InlineNotice tone="info">Loading demo accounts…</InlineNotice>}
        {entries?.length === 0 && (
          <InlineNotice tone="info">No published demo accounts are configured for this environment.</InlineNotice>
        )}
        {entries && entries.length > 0 && (
          <ul className="grid gap-3">
            {entries.map((entry) => (
              <li key={entry.role}>
                <RoleCredentialRow entry={entry} onFill={() => fill(entry)} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}