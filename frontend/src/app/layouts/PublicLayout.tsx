import { Link, Outlet } from 'react-router-dom';

export function PublicLayout() {
  return (
    <div className="min-h-screen px-6 py-10">
      <header className="mx-auto mb-10 flex max-w-5xl items-baseline justify-between gap-4">
        <p className="text-2xl font-semibold tracking-tight text-[var(--stockroom-ink)]">
          Stockroom
        </p>
        <Link to="/login">Sign in</Link>
      </header>
      <main className="mx-auto max-w-5xl">
        <Outlet />
      </main>
    </div>
  );
}
