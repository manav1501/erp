import { Link, Outlet } from 'react-router-dom';
import { CheckCircle2, Package, ShieldCheck, Warehouse } from 'lucide-react';

const valuePoints = [
  { icon: Package, text: 'Products, contacts, warehouses and bins in one workspace' },
  { icon: Warehouse, text: 'Receiving, reservations, picking and shipments with audit' },
  { icon: ShieldCheck, text: 'Secure Owner/Admin access with session isolation' },
] as const;

export function AuthLayout() {
  return (
    <div className="auth-shell grid min-h-dvh bg-[var(--sr-color-canvas)] lg:grid-cols-2">
      <aside
        className="auth-brand relative flex flex-col justify-between overflow-hidden px-6 py-6 text-white md:px-10 md:py-10 lg:min-h-dvh lg:px-12 lg:py-14"
        style={{
          background:
            'linear-gradient(135deg, var(--sr-primary-950) 0%, var(--sr-primary-800) 55%, var(--sr-primary-700) 100%)',
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          aria-hidden
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, white 0.5px, transparent 0.6px), radial-gradient(circle at 80% 60%, white 0.5px, transparent 0.6px)',
            backgroundSize: '24px 24px, 32px 32px',
          }}
        />
        <div className="relative z-[1]">
          <Link to="/" className="inline-flex items-center gap-2.5 no-underline text-white">
            <span className="inline-flex size-9 items-center justify-center rounded-[var(--sr-radius-md)] bg-white/15 text-sm font-bold tracking-tight backdrop-blur">
              S
            </span>
            <span className="text-xl font-semibold tracking-tight">Stockroom</span>
          </Link>
          <p className="mt-6 max-w-sm text-[length:var(--sr-type-lead-size)] leading-[var(--sr-type-lead-leading)] text-white/85 lg:mt-10 lg:text-[length:var(--sr-type-section-size)] lg:leading-[var(--sr-type-section-leading)]">
            Inventory and warehouse operations for distributors — clear stock, auditable history,
            one workspace.
          </p>
        </div>
        <ul className="relative z-[1] mt-6 hidden max-w-md space-y-4 lg:mt-0 lg:block">
          {valuePoints.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 text-white/90">
              <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-[var(--sr-radius-md)] bg-white/10">
                <Icon className="size-4" aria-hidden strokeWidth={1.5} />
              </span>
              <span className="text-[length:var(--sr-type-body-size)] leading-[var(--sr-type-body-leading)]">
                {text}
              </span>
            </li>
          ))}
        </ul>
        <p className="relative z-[1] mt-6 flex items-center gap-2 text-[length:var(--sr-type-caption-size)] text-white/70 lg:mt-0">
          <CheckCircle2 className="size-3.5 shrink-0" aria-hidden strokeWidth={1.5} />
          Starter and Pro plans · simulated billing · read-only demo available
        </p>
      </aside>
      <div className="flex flex-1 items-center justify-center px-[var(--sr-layout-gutter-narrow)] py-10 md:px-[var(--sr-layout-gutter-wide)] md:py-14">
        <div className="w-full max-w-[26.25rem]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
