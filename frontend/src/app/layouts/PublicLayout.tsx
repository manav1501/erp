import { Link, Outlet } from 'react-router-dom';

export function PublicLayout() {
  return (
    <div className="min-h-screen px-6 py-10">
      <header className="mx-auto mb-10 flex max-w-5xl flex-wrap items-baseline justify-between gap-4">
        <p className="text-2xl font-semibold tracking-tight text-[var(--stockroom-ink)]">
          Stockroom
        </p>
        <nav aria-label="Public navigation">
          <Link to="/demo">Explore Demo</Link> · <Link to="/login">Sign in</Link>
          <details>
            <summary>Sections</summary>
            <a
              href="/#workflow"
              onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}
            >
              Workflow
            </a>{' '}
            ·{' '}
            <a
              href="/#screens"
              onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}
            >
              Application views
            </a>{' '}
            ·{' '}
            <a
              href="/#plans"
              onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}
            >
              Plans
            </a>{' '}
            ·{' '}
            <a
              href="/#faq"
              onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}
            >
              FAQ
            </a>
          </details>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl">
        <Outlet />
      </main>
    </div>
  );
}
