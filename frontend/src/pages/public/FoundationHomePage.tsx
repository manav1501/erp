import { CurrencySchema } from '@stockroom/contracts';

const sampleCurrency = CurrencySchema.parse({ code: 'INR', minorUnit: 2 });

export function FoundationHomePage() {
  return (
    <section className="space-y-4" aria-labelledby="foundation-heading">
      <h1 id="foundation-heading" className="text-4xl font-semibold tracking-tight">
        Inventory foundation is standing up
      </h1>
      <p className="max-w-2xl text-lg leading-relaxed text-[color:rgba(20,33,61,0.8)]">
        This scaffold confirms the React/Vite app consumes compiled{' '}
        <code className="rounded bg-white/70 px-1.5 py-0.5">@stockroom/contracts</code> exports.
        Owner login, private shell, and operational screens arrive in later phases.
      </p>
      <p data-testid="contracts-currency" className="text-sm">
        Contracts sample currency: {sampleCurrency.code} / minorUnit {sampleCurrency.minorUnit}
      </p>
    </section>
  );
}
