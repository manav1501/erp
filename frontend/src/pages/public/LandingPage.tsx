import { ScreenshotPlaceholder } from '../../components/feedback/ScreenshotPlaceholder';
import { PLAN_CATALOG } from '@stockroom/contracts';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  Package,
  ShieldCheck,
  Truck,
  Warehouse,
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

const steps = [
  ['Issue purchase order', 0, 0, 0, 100],
  ['Receive 60', 60, 0, 60, 40],
  ['Reserve 30', 60, 30, 30, 40],
  ['Pick 30', 60, 30, 30, 40],
  ['Ship all 30', 30, 0, 30, 40],
  ['Close remainder 40', 30, 0, 30, 0],
  ['Post fresh reasoned count 29', 29, 0, 29, 0],
] as const;

const benefits = [
  {
    icon: Package,
    title: 'Master data that preserves history',
    body: 'Manage products, contacts, warehouses and bins while preserving recorded source snapshots.',
  },
  {
    icon: ClipboardCheck,
    title: 'Partial receiving with bin placement',
    body: 'Receive only what arrived now, across partial receipts and eligible bins.',
  },
  {
    icon: Truck,
    title: 'Complete sales confirmation',
    body: 'Reserve complete sales orders; inspect shortages before preparing and shipping.',
  },
  {
    icon: Warehouse,
    title: 'Operational reports',
    body: 'Read current inventory, low stock, outstanding purchases and movement reports.',
  },
  {
    icon: ShieldCheck,
    title: 'Auditable stock history',
    body: 'Trace physical changes through immutable linked movement history.',
  },
] as const;

const faq = [
  [
    'Can I explore without signing in?',
    'Explore Demo opens the configured synthetic Pro sample without shared credentials. If the sample is unavailable, retry later; it never falls back to a private workspace.',
  ],
  [
    'Can I edit, post, reset or export the sample?',
    'The public sample is read only. Posting stock, changing records, resetting data and downloading CSV are unavailable to visitors.',
  ],
  [
    'How does private access work?',
    'A configured Owner/Admin signs in to a private workspace. This proof of concept has one owner seat, no public signup, invitations or supplier/customer portal accounts.',
  ],
  [
    'Is billing real?',
    'Plans are simulated. No payment is collected. Starter is $0 USD/month and Pro is an illustrative $29 USD/month; these catalog prices are separate from the workspace base currency.',
  ],
  [
    'What do stock quantities mean?',
    'On hand is physical stock. Reserved is committed to unshipped orders. Available equals on hand minus reserved. Expected purchases and transfer transit are separate and unavailable until received.',
  ],
  [
    'What does Pro add, and can I downgrade?',
    'Both plans include core workflows and four reports. Pro adds transfers, private CSV and up to three active warehouses. Starter permits one active warehouse. Downgrade requires exactly one active warehouse and no Draft or In Transit transfers; historical records remain readable.',
  ],
  [
    'Is the sample real business data?',
    'The office-accessories sample uses synthetic products and contacts with Surat and Ahmedabad warehouses. It is separate from private workspace data.',
  ],
  [
    'What is outside this first release?',
    'Public signup, extra staff roles, live payments, accounting, tax invoicing, payroll, manufacturing, AI forecasting, storefront/carrier integrations, barcode scanning, returns, serial/expiry tracking and partial sales shipments are deferred.',
  ],
] as const;

export function LandingPage() {
  return (
    <div className="stack gap-10 md:gap-14 landing-page">
      <section className="sr-hero-gradient relative overflow-hidden rounded-[var(--sr-radius-xl)] border border-[var(--sr-color-border-subtle)] p-6 md:p-10 shadow-[var(--sr-shadow-sm)] sr-enter">
        <Badge tone="info" className="mb-4" icon={false}>
          Stockroom · Inventory & warehouse ERP proof of concept
        </Badge>
        <h1
          className="max-w-3xl text-[length:var(--sr-type-hero-size)] leading-[var(--sr-type-hero-leading)] font-bold tracking-[var(--sr-tracking-heading)] text-[var(--sr-color-foreground)]"
        >
          Know what is on hand, committed and ready to ship.
        </h1>
        <p className="mt-4 max-w-[65ch] text-[length:var(--sr-type-lead-size)] leading-[var(--sr-type-lead-leading)] text-[var(--sr-color-foreground-muted)]">
          One connected workspace for small distributors and wholesalers: products, purchasing,
          receiving, reservations, picking, full shipments, transfers and reviewed stock counts.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="default">
            <Link to="/demo">
              Explore Demo
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/login">Sign in</Link>
          </Button>
        </div>
        <p className="mt-3 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          The public sample is read only. Private access is for the configured owner.
        </p>
        <div className="mt-8">
          <ScreenshotPlaceholder
            variant="dashboard"
            title="Warehouse dashboard"
            description="The implemented dashboard separates low-stock SKUs, open receipt orders, orders awaiting dispatch and recent physical movements. Real sample images will be added when available."
          />
        </div>
      </section>

      <section id="workflow" className="stack sr-enter">
        <div className="max-w-[65ch]">
          <h2>Follow stock from receiving to dispatch</h2>
          <p className="text-[var(--sr-color-foreground-muted)]">
            Illustrative workflow — sample quantities. One SKU, measured in pieces, at one warehouse;
            these are teaching quantities rather than live workspace data.
          </p>
        </div>
        <Card>
          <CardContent className="pt-6">
            <div
              className="table-scroll overflow-x-auto"
              role="region"
              aria-label="Illustrative stock workflow"
              tabIndex={0}
            >
              <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
                <caption className="sr-only">Illustrative workflow — sample quantities</caption>
                <thead>
                  <tr className="border-b border-[var(--sr-color-border-subtle)] text-left text-[var(--sr-color-foreground-muted)]">
                    <th className="py-3 pr-4 font-medium">Step</th>
                    <th className="py-3 px-2 font-medium text-right">On hand</th>
                    <th className="py-3 px-2 font-medium text-right">Reserved</th>
                    <th className="py-3 px-2 font-medium text-right">Available</th>
                    <th className="py-3 pl-2 font-medium text-right">Open purchase quantity</th>
                  </tr>
                </thead>
                <tbody>
                  {steps.map(([step, h, r, a, open], index) => (
                    <tr
                      key={step}
                      className="border-b border-[var(--sr-color-border-subtle)] last:border-0 sr-stagger"
                      style={{ animationDelay: `${index * 40}ms` }}
                    >
                      <th scope="row" className="py-3 pr-4 font-medium text-left">
                        <span className="mr-2 inline-flex size-6 items-center justify-center rounded-full bg-[var(--sr-color-selection)] text-[length:var(--sr-type-caption-size)] text-[var(--sr-color-primary)]">
                          {index + 1}
                        </span>
                        {step}
                      </th>
                      <td className="py-3 px-2 text-right tabular-nums">{h}</td>
                      <td className="py-3 px-2 text-right tabular-nums">{r}</td>
                      <td className="py-3 px-2 text-right tabular-nums font-medium">{a}</td>
                      <td className="py-3 pl-2 text-right tabular-nums">{open}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
              Available = on hand − reserved. Issuing an order creates expected supply, not physical
              stock. Picking and remainder closure create no physical movement. Full shipment consumes
              that order’s matching reservations.
            </p>
            <p className="mt-2 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
              A count needs a fresh reviewed snapshot, a reason for a nonzero adjustment and enough
              counted stock to cover reservations. Transfer dispatch leaves stock unavailable in transit
              until destination receipt.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="stack sr-enter">
        <h2>Connected, auditable operations</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, body }, index) => (
            <Card
              key={title}
              className="sr-stagger"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CardHeader>
                <div className="mb-2 inline-flex size-10 items-center justify-center rounded-[var(--sr-radius-md)] bg-[var(--sr-color-selection)] text-[var(--sr-color-primary)]">
                  <Icon className="size-5" aria-hidden strokeWidth={2} />
                </div>
                <CardTitle className="text-[length:var(--sr-type-body-size)]">{title}</CardTitle>
                <CardDescription>{body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section id="screens" className="stack sr-enter">
        <div>
          <h2>Application views</h2>
          <p className="text-[var(--sr-color-foreground-muted)]">
            The application views are implemented; production screenshots are currently unavailable.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <ScreenshotPlaceholder
            variant="inventory"
            title="Warehouse inventory"
            description="Inventory presents SKU, bin, on-hand, reserved and available quantities with separate incoming and transfer context."
          />
          <ScreenshotPlaceholder
            variant="fulfillment"
            title="Sales order and fulfillment history"
            description="Sales detail links recorded allocations, picking and shipment facts without rewriting history when master records change."
          />
        </div>
      </section>

      <section id="plans" className="stack sr-enter">
        <div className="max-w-[65ch]">
          <h2>Simple simulated plans</h2>
          <p className="text-[var(--sr-color-foreground-muted)]">
            Simulated plans. No payment is collected. Public demo Pro status does not grant visitor
            write or export permission.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {PLAN_CATALOG.map((p) => (
            <Card key={p.plan} className={p.plan === 'pro' ? 'border-[var(--sr-color-primary)] shadow-[var(--sr-shadow-md)]' : undefined}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>{p.plan === 'starter' ? 'Starter' : 'Pro'}</CardTitle>
                  {p.plan === 'pro' && <Badge tone="info">Popular</Badge>}
                </div>
                <p className="text-[length:var(--sr-type-metric-size)] font-semibold tracking-tight">
                  ${p.monthlyMinor / 100}
                  <span className="text-[length:var(--sr-type-small-size)] font-normal text-[var(--sr-color-foreground-muted)]">
                    {' '}
                    USD/month
                  </span>
                </p>
              </CardHeader>
              <CardContent className="grid gap-2 text-[length:var(--sr-type-small-size)]">
                {[
                  'One owner seat',
                  p.warehouseLimit === 1 ? '1 active warehouse' : 'Up to 3 active warehouses',
                  'Core inventory, purchasing, receiving, sales, shipments, counts',
                  'All four operational reports',
                  p.transfers ? 'Private Pro transfers and CSV included' : 'Transfers and CSV require Pro',
                ].map((item) => (
                  <p key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-[var(--sr-color-success-foreground)]" aria-hidden />
                    <span>{item}</span>
                  </p>
                ))}
              </CardContent>
              <CardFooter className="gap-3">
                <Button asChild variant="outline" size="compact">
                  <Link to="/demo">Explore read-only sample</Link>
                </Button>
                <Button asChild variant="link" size="compact">
                  <Link to="/login">Owner sign in</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section id="faq" className="stack sr-enter">
        <h2>Frequently asked questions</h2>
        <Card>
          <CardContent className="pt-2">
            <Accordion type="single" collapsible className="w-full">
              {faq.map(([question, answer], index) => (
                <AccordionItem key={question} value={`item-${index}`}>
                  <AccordionTrigger>{question}</AccordionTrigger>
                  <AccordionContent>{answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </section>

      <footer className="rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] p-6 shadow-[var(--sr-shadow-sm)]">
        <p className="font-medium">Stockroom — a single-owner inventory and warehouse ERP proof of concept.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/demo">Explore Demo</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/login">Sign in</Link>
          </Button>
        </div>
        <nav aria-label="Footer sections" className="mt-4 flex flex-wrap gap-4 text-[length:var(--sr-type-small-size)]">
          <a href="#workflow">Workflow</a>
          <a href="#screens">Application views</a>
          <a href="#plans">Plans</a>
          <a href="#faq">FAQ</a>
        </nav>
      </footer>
    </div>
  );
}
