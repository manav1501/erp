import { PLAN_CATALOG } from '@stockroom/contracts';
import { Link } from 'react-router-dom';
const steps = [
  ['Issue purchase order', 0, 0, 0, 100],
  ['Receive 60', 60, 0, 60, 40],
  ['Reserve 30', 60, 30, 30, 40],
  ['Pick 30', 60, 30, 30, 40],
  ['Ship all 30', 30, 0, 30, 40],
  ['Close remainder 40', 30, 0, 30, 0],
  ['Post fresh reasoned count 29', 29, 0, 29, 0],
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
function ScreenshotSlot({ title, description }: { title: string; description: string }) {
  return (
    <section className="surface stack">
      <h3>{title}</h3>
      <div
        className="grid min-h-48 place-items-center rounded-lg border"
        role="img"
        aria-label={`${title}: application screenshot unavailable`}
      >
        <p>Application screenshot unavailable</p>
      </div>
      <p>{description}</p>
    </section>
  );
}
export function LandingPage() {
  return (
    <div className="stack landing-page">
      <section className="surface stack">
        <p>Stockroom · Inventory & warehouse ERP proof of concept</p>
        <h1>Know what is on hand, committed and ready to ship.</h1>
        <p>
          One connected workspace for small distributors and wholesalers: products, purchasing,
          receiving, reservations, picking, full shipments, transfers and reviewed stock counts.
        </p>
        <p>
          <Link to="/demo">Explore Demo</Link> · <Link to="/login">Sign in</Link>
        </p>
        <p>The public sample is read only. Private access is for the configured owner.</p>
        <ScreenshotSlot
          title="Warehouse dashboard"
          description="The implemented dashboard separates low-stock SKUs, open receipt orders, orders awaiting dispatch and recent physical movements. Real sample images will be added when available."
        />
      </section>
      <section id="workflow" className="surface stack">
        <h2>Follow stock from receiving to dispatch</h2>
        <p>
          Illustrative workflow — sample quantities. One SKU, measured in pieces, at one warehouse;
          these are teaching quantities rather than live workspace data.
        </p>
        <div className="table-scroll">
          <table>
            <caption>Illustrative workflow — sample quantities</caption>
            <thead>
              <tr>
                <th>Step</th>
                <th>On hand</th>
                <th>Reserved</th>
                <th>Available</th>
                <th>Open purchase quantity</th>
              </tr>
            </thead>
            <tbody>
              {steps.map(([step, h, r, a, open]) => (
                <tr key={step}>
                  <th scope="row">{step}</th>
                  <td>{h}</td>
                  <td>{r}</td>
                  <td>{a}</td>
                  <td>{open}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Available = on hand − reserved. Issuing an order creates expected supply, not physical
          stock. Picking and remainder closure create no physical movement. Full shipment consumes
          that order’s matching reservations.
        </p>
        <p>
          A count needs a fresh reviewed snapshot, a reason for a nonzero adjustment and enough
          counted stock to cover reservations. Transfer dispatch leaves stock unavailable in transit
          until destination receipt.
        </p>
      </section>
      <section className="surface stack">
        <h2>Connected, auditable operations</h2>
        <ul>
          <li>
            Manage products, contacts, warehouses and bins while preserving recorded source
            snapshots.
          </li>
          <li>Receive only what arrived now, across partial receipts and eligible bins.</li>
          <li>Reserve complete sales orders; inspect shortages before preparing and shipping.</li>
          <li>Read current inventory, low stock, outstanding purchases and movement reports.</li>
          <li>Trace physical changes through immutable linked movement history.</li>
        </ul>
      </section>
      <section id="screens" className="stack">
        <h2>Application views</h2>
        <p>
          The application views are implemented; production screenshots are currently unavailable.
        </p>
        <ScreenshotSlot
          title="Warehouse inventory"
          description="Inventory presents SKU, bin, on-hand, reserved and available quantities with separate incoming and transfer context."
        />
        <ScreenshotSlot
          title="Sales order and fulfillment history"
          description="Sales detail links recorded allocations, picking and shipment facts without rewriting history when master records change."
        />
      </section>
      <section id="plans" className="surface stack">
        <h2>Simple simulated plans</h2>
        <p>
          Simulated plans. No payment is collected. Public demo Pro status does not grant visitor
          write or export permission.
        </p>
        <div className="list-toolbar">
          {PLAN_CATALOG.map((p) => (
            <section key={p.plan}>
              <h3>{p.plan === 'starter' ? 'Starter' : 'Pro'}</h3>
              <p>${p.monthlyMinor / 100} USD/month</p>
              <p>
                One owner seat ·{' '}
                {p.warehouseLimit === 1 ? '1 active warehouse' : 'up to 3 active warehouses'}
              </p>
              <p>
                Core inventory, purchasing, receiving, sales, full shipments, counts and all four
                reports.
              </p>
              <p>
                {p.transfers
                  ? 'Private Pro transfers and CSV included.'
                  : 'Transfers and CSV require Pro.'}
              </p>
              <Link to="/demo">Explore read-only sample</Link> ·{' '}
              <Link to="/login">Owner sign in</Link>
            </section>
          ))}
        </div>
      </section>
      <section id="faq" className="surface stack">
        <h2>Frequently asked questions</h2>
        {faq.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
      <footer className="surface">
        <p>Stockroom — a single-owner inventory and warehouse ERP proof of concept.</p>
        <Link to="/demo">Explore Demo</Link> · <Link to="/login">Sign in</Link> ·{' '}
        <a href="#workflow">Workflow</a> · <a href="#screens">Application views</a> ·{' '}
        <a href="#plans">Plans</a> · <a href="#faq">FAQ</a>
      </footer>
    </div>
  );
}
