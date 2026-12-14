import { Link, Outlet } from 'react-router-dom';
import { Button } from '../../components/ui/button';

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-[var(--sr-color-canvas)]">
      <header className="public-header">
        <div className="flex w-full flex-wrap items-center justify-between gap-4 px-[var(--sr-layout-gutter-wide)] py-3">
          <Link to="/" className="inline-flex items-center gap-2 no-underline text-[var(--sr-color-foreground)]">
            <span className="sr-brand-mark" aria-hidden>
              S
            </span>
            <span className="text-xl font-semibold tracking-tight">Stockroom</span>
          </Link>
          <nav aria-label="Public navigation" className="flex flex-wrap items-center gap-3">
            <div className="hidden sm:flex flex-wrap items-center gap-3 text-[length:var(--sr-type-small-size)]">
              <a href="/#workflow" className="no-underline text-[var(--sr-color-foreground-muted)] hover:text-[var(--sr-color-primary)]">
                How it works
              </a>
              <a href="/#screens" className="no-underline text-[var(--sr-color-foreground-muted)] hover:text-[var(--sr-color-primary)]">
                Product
              </a>
              <a href="/#plans" className="no-underline text-[var(--sr-color-foreground-muted)] hover:text-[var(--sr-color-primary)]">
                Pricing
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
                  ['How it works', '/#workflow'],
                  ['Product', '/#screens'],
                  ['Pricing', '/#plans'],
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
            <Button asChild size="compact">
              <Link to="/login">Sign in</Link>
            </Button>
          </nav>
        </div>
      </header>
      <main className="w-full px-[var(--sr-layout-gutter-wide)] py-[var(--sr-layout-gutter-wide)] md:py-8">
        <Outlet />
      </main>
    </div>
  );
}
