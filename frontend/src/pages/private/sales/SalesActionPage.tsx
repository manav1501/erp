import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ActionInputSchemas, type SO, type ConfirmationPreview } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { usePostingOperations } from '../../../app/providers/postingContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { RequestProblem } from '../../../lib/api/transport';
import { SOFacts } from '../../../features/sales/SOFacts';
import { useSalesRefresh } from '../../../features/sales/useSalesRefresh';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
type Review = { order: SO; preview: ConfirmationPreview | null };
export function SalesActionPage({ action }: { action: 'confirm' | 'cancel' }) {
  const { salesOrderId } = useParams();
  const access = useAccess(),
    api = useCatalogApi(),
    posting = usePostingOperations(),
    refresh = useSalesRefresh();
  const [review, setReview] = useState<Review | null>(null),
    [message, setMessage] = useState<string | null>(null),
    [busy, setBusy] = useState(false),
    [accepted, setAccepted] = useState(false),
    [open, setOpen] = useState(false);
  const inFlight = useRef(false),
    focus = useRef<HTMLElement | null>(null);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const current = () => mounted.current && access.current(access.epoch);
  const [needsReview, setNeedsReview] = useState(false);
  const order = useQuery({
    queryKey: ['sales-order', access.epoch, salesOrderId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getSalesOrder(salesOrderId!, signal),
  });
  const pending = posting.entries.some(
    (e) => e.marker.sourceId === salesOrderId && ['submitting', 'unresolved'].includes(e.state),
  );
  async function loadReview() {
    if (inFlight.current || pending) return;
    inFlight.current = true;
    setBusy(true);
    setMessage(null);
    try {
      const response = await api.getSalesOrder(salesOrderId!);
      const row = response.data;
      if (
        (action === 'confirm' && row.status !== 'draft') ||
        (action === 'cancel' && !['draft', 'confirmed'].includes(row.status))
      )
        throw new Error('The current order cannot perform this action. Inspect its current state.');
      const preview = action === 'confirm' ? (await api.getConfirmationPreview(row.id)).data : null;
      if (preview && preview.expectedRevision !== row.revision)
        throw new Error('The source changed while loading the preview. Load a fresh review.');
      if (current()) {
        setReview({ order: structuredClone(row), preview });
        setNeedsReview(false);
      }
    } catch (error) {
      if (current())
        setMessage(
          error instanceof RequestProblem
            ? error.problem.detail
            : error instanceof Error
              ? error.message
              : 'The review could not be loaded.',
        );
    } finally {
      inFlight.current = false;
      if (current()) setBusy(false);
    }
  }
  async function submit() {
    if (!review || inFlight.current || pending || accepted || needsReview) return;
    const saved = review;
    inFlight.current = true;
    setBusy(true);
    setMessage(null);
    try {
      const result =
        action === 'confirm'
          ? await posting.submit(
              'sales.confirm',
              saved.order.id,
              ActionInputSchemas['sales.confirm'].parse({
                expectedRevision: saved.order.revision,
                allocations: saved.preview!.allocations.map((a) => ({
                  salesOrderLineId: a.salesOrderLineId,
                  productId: a.productId,
                  binId: a.bin.binId,
                  binRevision: a.binRevision,
                  balanceId: a.balanceId,
                  balanceRevision: a.balanceRevision,
                  quantity: String(a.quantity),
                })),
              }),
              refresh,
            )
          : await posting.submit(
              'sales.cancel',
              saved.order.id,
              { expectedRevision: saved.order.revision, returnAcknowledgements: [] },
              refresh,
            );
      if (!current()) return;
      if (result?.state === 'accepted') {
        setAccepted(true);
        setOpen(false);
        setMessage(
          'Accepted. Current records refresh separately; the accepted outcome is retained above.',
        );
      } else if (result) {
        if (result.state === 'rejected') setNeedsReview(true);
        setMessage(result.message);
        if (result.problem?.problem.context?.kind === 'shortages')
          setMessage(
            result.message +
              ' ' +
              result.problem.problem.context.lines
                .map(
                  (l) =>
                    `${l.product.sku}: requested ${l.requested}, available ${l.available}, short ${l.shortage}`,
                )
                .join('; '),
          );
      }
    } catch (error) {
      if (current())
        setMessage(error instanceof Error ? error.message : 'The action could not be prepared.');
    } finally {
      inFlight.current = false;
      if (current()) setBusy(false);
    }
  }
  const row = review?.order ?? order.data?.data,
    preview = review?.preview;
  const eligible =
    row &&
    (action === 'confirm' ? row.status === 'draft' : ['draft', 'confirmed'].includes(row.status));
  return (
    <section className="surface stack">
      <h1>{action === 'confirm' ? 'Confirm sales order' : 'Cancel whole sales order'}</h1>
      <Link to={`/app/sales-orders/${salesOrderId}`}>Inspect current order</Link>
      {!row && (
        <p role={order.isError ? 'alert' : 'status'}>
          {order.isError
            ? 'Order unavailable.'
            : order.isPaused
              ? 'Reconnect to load the order.'
              : 'Loading order…'}
        </p>
      )}
      {row && (
        <>
          <SOFacts order={row} />
          {action === 'confirm' && !row.shippingAddress && (
            <Link to={`/app/sales-orders/${row.id}/edit`}>Set the Draft shipping address</Link>
          )}
          {!eligible && (
            <p>This state cannot perform this action here. Inspect the current order.</p>
          )}
        </>
      )}
      {order.isError && row && (
        <p role="alert">The last loaded source is shown; current refresh failed.</p>
      )}
      {review && order.data && BigInt(order.data.data.revision) > BigInt(review.order.revision) && (
        <p role="alert">
          A newer source is available. The reviewed revision remains unchanged; load a fresh review.
        </p>
      )}
      <button
        disabled={busy || pending || accepted || !eligible}
        onClick={() => {
          void loadReview();
        }}
      >
        {review ? 'Reload complete review' : 'Load complete review'}
      </button>
      {action === 'confirm' && (
        <p>
          Preview reserves nothing. Confirming requires the whole order and the exact reviewed bin
          plan.
        </p>
      )}
      {preview && (
        <div className="overflow-auto" role="region" aria-label="Allocation preview" tabIndex={0}>
          <table>
            <caption>Requested stock and current eligible availability</caption>
            <thead>
              <tr>
                <th>SKU / unit</th>
                <th>Requested</th>
                <th>Available</th>
                <th>Shortage</th>
              </tr>
            </thead>
            <tbody>
              {preview.lines.map((l) => (
                <tr key={l.lineId}>
                  <td>
                    {l.product.sku} ({l.product.unit})
                  </td>
                  <td>{l.requested}</td>
                  <td>{l.available}</td>
                  <td>{l.shortage}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {preview.kind === 'shortage' ? (
            <p role="alert">
              The whole order stays Draft. Resolve shortages, then load a fresh review.
            </p>
          ) : (
            <table>
              <caption>Complete proposed bin plan — revision {preview.expectedRevision}</caption>
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Bin</th>
                  <th>Quantity</th>
                  <th>Reviewed bin / balance revision</th>
                </tr>
              </thead>
              <tbody>
                {preview.allocations.map((a) => (
                  <tr key={a.salesOrderLineId + ':' + a.bin.binId}>
                    <td>
                      {preview.lines.find((l) => l.lineId === a.salesOrderLineId)?.product.sku}
                    </td>
                    <td>{a.bin.code}</td>
                    <td>{a.quantity}</td>
                    <td>
                      {a.binRevision} / {a.balanceRevision}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
      {action === 'cancel' && review && (
        <p>
          {review.order.status === 'draft'
            ? 'This ends planned work with no stock effect.'
            : 'This releases only this order’s complete commitments. Physical on-hand and other orders remain unchanged. Restore any unfinished physical preparation to the assigned bins before cancelling.'}{' '}
          No cancellation reason is required.
        </p>
      )}
      {message && <p role="status">{message}</p>}
      {needsReview && (
        <p>
          Inspect the current source and load a new review before another deliberate submission.
          This rejection does not settle any earlier unresolved action.
        </p>
      )}
      {review && (
        <button
          disabled={
            busy ||
            pending ||
            accepted ||
            needsReview ||
            (action === 'confirm' && preview?.kind !== 'ready')
          }
          onClick={(e) => {
            focus.current = e.currentTarget;
            setOpen(true);
          }}
        >
          Review final {action === 'confirm' ? 'confirmation' : 'cancellation'}
        </button>
      )}
      <ReviewDialog
        open={open}
        title={action === 'confirm' ? 'Confirm complete order' : 'Cancel complete order'}
        description="Submit this reviewed revision explicitly. Closing this review does not cancel server work."
        onOpenChange={setOpen}
        returnFocus={() => focus.current}
      >
        <p>
          {review?.order.reference} · revision {review?.order.revision}.{' '}
          {action === 'confirm'
            ? 'Reserve every reviewed line.'
            : 'End the whole order and release its own commitments.'}
        </p>
        <button
          disabled={busy || pending || accepted || needsReview}
          onClick={() => {
            void submit();
          }}
        >
          Submit {action === 'confirm' ? 'confirmation' : 'cancellation'}
        </button>
        <button onClick={() => setOpen(false)}>Close review</button>
      </ReviewDialog>
    </section>
  );
}
