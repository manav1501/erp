import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PLAN_CATALOG } from '@stockroom/contracts';
import {
  ArrowRight,
  BarChart3,
  Check,
  ClipboardCheck,
  LayoutDashboard,
  Package,
  PieChart,
  ShieldCheck,
  TrendingUp,
  Truck,
  Warehouse,
} from 'lucide-react';
import { ScreenshotPlaceholder } from '../../components/feedback/ScreenshotPlaceholder';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { BreakdownDonutChart, GroupBarChart, TrendAreaChart } from '../../components/charts';
import { cn } from '../../lib/utils';

/** Illustrative teaching workflow — one SKU, one warehouse, sample quantities (doc 25/11). */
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

type StepRow = {
  index: number;
  label: string;
  onHand: number;
  reserved: number;
  available: number;
  open: number;
};

const stepRows: StepRow[] = steps.map(([label, onHand, reserved, available, open], index) => ({
  index,
  label,
  onHand,
  reserved,
  available,
  open,
}));

/** Chart datasets below reuse the same illustrative workflow quantities above — nothing invented. */
const trendChartData = stepRows.map((row) => ({
  step: `Step ${row.index + 1}`,
  onHand: row.onHand,
  available: row.available,
}));

const barChartData = stepRows.map((row) => ({
  step: `Step ${row.index + 1}`,
  reserved: row.reserved,
  open: row.open,
}));

const snapshotRow: StepRow =
  stepRows.find((row) => row.label === 'Reserve 30') ??
  stepRows[2] ?? {
    index: 2,
    label: 'Reserve 30',
    onHand: 60,
    reserved: 30,
    available: 30,
    open: 40,
  };

const donutData = [
  { name: 'Reserved', value: snapshotRow.reserved, color: 'var(--sr-chart-1)' },
  { name: 'Available', value: snapshotRow.available, color: 'var(--sr-chart-2)' },
  { name: 'Expected (open PO)', value: snapshotRow.open, color: 'var(--sr-chart-4)' },
];

const EASE_STANDARD = [0.2, 0, 0, 1] as const;

const featureContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

const featureItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_STANDARD } },
};

function StatTile({ label, value, tone = 'default' }: { label: string; value: number; tone?: 'default' | 'primary' }) {
  return (
    <div className="rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] px-3 py-2">
      <p className="text-[length:var(--sr-type-caption-size)] text-[var(--sr-color-foreground-muted)]">{label}</p>
      <p
        className={cn(
          'text-[length:var(--sr-type-section-size)] font-semibold tabular-nums text-[var(--sr-color-foreground)]',
          tone === 'primary' && 'text-[var(--sr-color-primary)]',
        )}
      >
        {value}
      </p>
    </div>
  );
}

function StepStat({ label, value, emphasis }: { label: string; value: number; emphasis?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[var(--sr-radius-sm)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-2 py-1 text-[length:var(--sr-type-caption-size)]">
      <span className="text-[var(--sr-color-foreground-muted)]">{label}</span>
      <span
        className={cn(
          'tabular-nums font-semibold text-[var(--sr-color-foreground)]',
          emphasis && 'text-[var(--sr-color-primary)]',
        )}
      >
        {value}
      </span>
    </span>
  );
}

function HeroVisual({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.div
      {...(reduceMotion
        ? {}
        : {
            initial: { opacity: 0, y: 28 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, ease: EASE_STANDARD },
          })}
    >
      <motion.div
        {...(reduceMotion
          ? {}
          : {
              animate: { y: [0, -10, 0] },
              transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' as const },
            })}
      >
        <Card className="overflow-hidden shadow-[var(--sr-shadow-lg)]">
          <CardHeader className="flex-row items-center justify-between gap-2 pb-3">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="size-4 text-[var(--sr-color-primary)]" aria-hidden strokeWidth={2} />
              <CardTitle className="text-[length:var(--sr-type-body-size)]">Workspace snapshot</CardTitle>
            </div>
            <Badge tone="neutral" icon={false}>
              Illustrative
            </Badge>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-3 gap-2">
              <StatTile label="On hand" value={snapshotRow.onHand} />
              <StatTile label="Reserved" value={snapshotRow.reserved} />
              <StatTile label="Available" value={snapshotRow.available} tone="primary" />
            </div>
            <TrendAreaChart
              data={trendChartData}
              xKey="step"
              series={[
                { key: 'onHand', label: 'On hand' },
                { key: 'available', label: 'Available' },
              ]}
              height={150}
              ariaLabel="Illustrative on hand and available stock across workflow steps"
              summary="Illustrative sample data — on hand and available quantities across the receiving-to-shipping workflow."
            />
            <p className="text-[length:var(--sr-type-caption-size)] text-[var(--sr-color-foreground-muted)]">
              Illustrative sample data from the workflow steps below — not a live workspace capture.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}

export function LandingPage() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="stack gap-12 md:gap-16 landing-page">
      <section className="sr-hero-gradient relative overflow-hidden rounded-[var(--sr-radius-xl)] border border-[var(--sr-color-border-subtle)] p-6 md:p-10 shadow-[var(--sr-shadow-sm)]">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Badge tone="info" className="mb-4" icon={false}>
              Stockroom · Inventory &amp; Warehouse Platform
            </Badge>
            <h1 className="max-w-xl text-[length:var(--sr-type-hero-size)] leading-[var(--sr-type-hero-leading)] font-bold tracking-[var(--sr-tracking-heading)] text-[var(--sr-color-foreground)]">
              Know what is on hand, committed and ready to ship.
            </h1>
            <p className="mt-4 max-w-[52ch] text-[length:var(--sr-type-lead-size)] leading-[var(--sr-type-lead-leading)] text-[var(--sr-color-foreground-muted)]">
              One connected workspace for small distributors and wholesalers: products, purchasing,
              receiving, reservations, picking, full shipments, transfers and reviewed stock counts.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/demo">
                  Explore Demo
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/login">Sign in</Link>
              </Button>
            </div>
            <p className="mt-4 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
              A proof-of-concept workspace: one owner seat, simulated billing and a read-only public
              sample. The sample is read only; private access is for the configured owner.
            </p>
          </div>
          <HeroVisual reduceMotion={reduceMotion} />
        </div>
      </section>

      <section className="stack sr-enter">
        <div className="max-w-[65ch]">
          <h2>Connected, auditable operations</h2>
          <p className="text-[var(--sr-color-foreground-muted)]">
            Every workflow below shares the same source of truth, so stock numbers never drift
            between purchasing, the warehouse floor and sales.
          </p>
        </div>
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          {...(reduceMotion
            ? {}
            : {
                variants: featureContainerVariants,
                initial: 'hidden',
                whileInView: 'visible',
                viewport: { once: true, amount: 0.3 },
              })}
        >
          {benefits.map(({ icon: Icon, title, body }) => (
            <motion.div
              key={title}
              {...(reduceMotion ? {} : { variants: featureItemVariants })}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="mb-2 inline-flex size-10 items-center justify-center rounded-[var(--sr-radius-md)] bg-[var(--sr-color-selection)] text-[var(--sr-color-primary)]">
                    <Icon className="size-5" aria-hidden strokeWidth={2} />
                  </div>
                  <CardTitle className="text-[length:var(--sr-type-body-size)]">{title}</CardTitle>
                  <CardDescription>{body}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section id="workflow" className="stack sr-enter">
        <div className="max-w-[65ch]">
          <h2>Follow stock from receiving to dispatch</h2>
          <p className="text-[var(--sr-color-foreground-muted)]">
            Illustrative workflow — sample quantities. One SKU, measured in pieces, at one warehouse;
            these are teaching quantities rather than live workspace data.
          </p>
        </div>
        <div className="relative">
          <div
            className="pointer-events-none absolute left-[1.55rem] top-2 bottom-2 w-px bg-[var(--sr-color-border-subtle)]"
            aria-hidden
          />
          <ol className="relative grid gap-4" aria-label="Illustrative stock workflow steps">
            {stepRows.map((row) => (
              <li
                key={row.label}
                className="relative pl-14 sr-stagger"
                style={{ animationDelay: `${row.index * 50}ms` }}
              >
                <span className="absolute left-0 top-0 inline-flex size-10 items-center justify-center rounded-full border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-selection)] text-[length:var(--sr-type-small-size)] font-semibold text-[var(--sr-color-primary)] ring-4 ring-[var(--sr-color-canvas)]">
                  {row.index + 1}
                </span>
                <Card>
                  <CardContent className="grid gap-3 py-4">
                    <p className="font-medium">{row.label}</p>
                    <div className="flex flex-wrap gap-2">
                      <StepStat label="On hand" value={row.onHand} />
                      <StepStat label="Reserved" value={row.reserved} />
                      <StepStat label="Available" value={row.available} emphasis />
                      <StepStat label="Open purchase qty" value={row.open} />
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </div>
        <Card>
          <CardContent className="grid gap-2 pt-6 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
            <p>
              Available = on hand − reserved. Issuing an order creates expected supply, not physical
              stock. Picking and remainder closure create no physical movement. Full shipment
              consumes that order’s matching reservations.
            </p>
            <p>
              A count needs a fresh reviewed snapshot, a reason for a nonzero adjustment and enough
              counted stock to cover reservations. Transfer dispatch leaves stock unavailable in
              transit until destination receipt.
            </p>
          </CardContent>
        </Card>
      </section>

      <section id="screens" className="stack sr-enter">
        <div className="max-w-[65ch]">
          <h2>See stock movement at a glance</h2>
          <p className="text-[var(--sr-color-foreground-muted)]">
            Illustrative sample data, reusing the workflow quantities above to show how dashboard
            charts present stock movement. Production screenshots are not yet captured.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="size-4 text-[var(--sr-color-primary)]" aria-hidden strokeWidth={2} />
                <CardTitle className="text-[length:var(--sr-type-body-size)]">On hand vs. available</CardTitle>
              </div>
              <CardDescription>Illustrative sample data from the workflow steps above.</CardDescription>
            </CardHeader>
            <CardContent>
              <TrendAreaChart
                data={trendChartData}
                xKey="step"
                series={[
                  { key: 'onHand', label: 'On hand' },
                  { key: 'available', label: 'Available' },
                ]}
                height={220}
                ariaLabel="Illustrative on hand and available stock across workflow steps"
                summary="Illustrative sample data showing on hand and available quantities through the receiving-to-shipping workflow."
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <BarChart3 className="size-4 text-[var(--sr-color-primary)]" aria-hidden strokeWidth={2} />
                <CardTitle className="text-[length:var(--sr-type-body-size)]">Reserved vs. expected supply</CardTitle>
              </div>
              <CardDescription>Illustrative sample data from the workflow steps above.</CardDescription>
            </CardHeader>
            <CardContent>
              <GroupBarChart
                data={barChartData}
                xKey="step"
                series={[
                  { key: 'reserved', label: 'Reserved' },
                  { key: 'open', label: 'Open purchase qty' },
                ]}
                height={220}
                ariaLabel="Illustrative reserved and open purchase quantities across workflow steps"
                summary="Illustrative sample data comparing reserved stock against expected incoming purchase quantity."
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <PieChart className="size-4 text-[var(--sr-color-primary)]" aria-hidden strokeWidth={2} />
                <CardTitle className="text-[length:var(--sr-type-body-size)]">Snapshot at “Reserve 30”</CardTitle>
              </div>
              <CardDescription>Illustrative sample data — composition at workflow step 3.</CardDescription>
            </CardHeader>
            <CardContent>
              <BreakdownDonutChart
                data={donutData}
                height={220}
                ariaLabel="Illustrative breakdown of reserved, available and expected purchase quantity"
                summary="Illustrative sample data breaking down reserved, available and expected purchase quantity at the Reserve 30 workflow step."
              />
            </CardContent>
          </Card>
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
            <Card
              key={p.plan}
              className={
                p.plan === 'pro'
                  ? 'relative border-[var(--sr-color-primary)] shadow-[var(--sr-shadow-md)]'
                  : undefined
              }
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>{p.plan === 'starter' ? 'Starter' : 'Pro'}</CardTitle>
                  {p.plan === 'pro' && <Badge tone="info">Popular</Badge>}
                </div>
                <CardDescription>
                  {p.warehouseLimit === 1 ? 'Start with one warehouse.' : 'Scale across three warehouses.'}
                </CardDescription>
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
          <a href="#workflow">How it works</a>
          <a href="#screens">Product</a>
          <a href="#plans">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
      </footer>
    </div>
  );
}
