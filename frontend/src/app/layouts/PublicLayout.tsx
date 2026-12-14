import { Link, Outlet } from 'react-router-dom';
import { Button } from '../../components/ui/button';

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-[var(--sr-color-canvas)]">
      <header className="public-header">
        <div className="mx-auto flex max-w-[var(--sr-layout-public-max)] flex-wrap items-center justify-between gap-4 px-[var(--sr-layout-gutter-narrow)] py-3 md:px-[var(--sr-layout-gutter-wide)]">
          <Link to="/" className="inline-flex items-center gap-2 no-underline text-[var(--sr-color-foreground)]">
            <span className="sr-brand-mark" aria-hidden>
              S
            </span>
            <span className="text-xl font-semibold tracking-tight">Stockroom</span>
          </Link>
          <nav aria-label="Public navigation" className="flex flex-wrap items-center gap-3">
            <div className="hidden sm:flex flex-wrap items-center gap-3 text-[length:var(--sr-type-small-size)]">
              <a href="/#workflow" className="no-underline text-[var(--sr-color-foreground-muted)] hover:text-[var(--sr-color-primary)]">
                Workflow
              </a>
              <a href="/#screens" className="no-underline text-[var(--sr-color-foreground-muted)] hover:text-[var(--sr-color-primary)]">
                Application views
              </a>
              <a href="/#plans" className="no-underline text-[var(--sr-color-foreground-muted)] hover:text-[var(--sr-color-primary)]">
                Plans
              </a>
              <a href="/#faq" className="no-underline text-[var(--sr-color-foreground-muted)] hover:text-[var(--sr-color-primary)]">
                FAQ
              </a>
            </div>
            <details className="sm:hidden relative">
              <summary className="cursor-pointer list-none rounded-[var(--sr-radius-sm)] border border-[var(--sr-color-border-control)] bg-[var(--sr-color-surface)] px-3 py-2 text-sm">
                Sections
              </summary>
              <div className="absolute right-0 z-20 mt-2 grid min-w-44 gap-1 rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-raised)] p-2 shadow-[var(--sr-shadow-md)]">
                {[
                  ['Workflow', '/#workflow'],
                  ['Application views', '/#screens'],
                  ['Plans', '/#plans'],
                  ['FAQ', '/#faq'],
                ].map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className="rounded-[var(--sr-radius-sm)] px-2 py-2 no-underline text-[var(--sr-color-foreground)] hover:bg-[var(--sr-color-selection)]"
                    onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </details>
            <Button asChild variant="outline" size="compact">
              <Link to="/demo">Explore Demo</Link>
            </Button>
            <Button asChild size="compact">
              <Link to="/login">Sign in</Link>
            </Button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-[var(--sr-layout-public-max)] px-[var(--sr-layout-gutter-narrow)] py-8 md:px-[var(--sr-layout-gutter-wide)] md:py-12">
        <Outlet />
      </main>
    </div>
  );
}
