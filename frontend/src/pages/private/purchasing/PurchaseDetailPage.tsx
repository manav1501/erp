import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ActionInputSchemas, type PO } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { usePostingOperations } from '../../../app/providers/postingContext';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { TextField } from '../../../components/forms/TextField';
import { FormErrorSummary } from '../../../components/forms/FormErrors';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { RequestProblem } from '../../../lib/api/transport';
import { POFacts } from '../../../features/purchasing/POFacts';
import { usePurchaseRefresh } from '../../../features/purchasing/usePurchaseRefresh';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';

type Action = 'purchase.issue' | 'purchase.cancel' | 'purchase.close';
export function PurchaseDetailPage() {
  const { purchaseOrderId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const posting = usePostingOperations();
  const refresh = usePurchaseRefresh();
  const order = useQuery({
    queryKey: ['purchase-order', access.epoch, purchaseOrderId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getPurchaseOrder(purchaseOrderId!, signal),
  });
  const [receiptPage, setReceiptPage] = useState(1);
  const history = useQuery({
    queryKey: ['receipt-history', access.epoch, purchaseOrderId, receiptPage],
    enabled: access.phase === 'private' && order.isSuccess,
    queryFn: ({ signal }) =>
      api.listReceipts(
        new URLSearchParams({
          view: 'history',
          purchaseOrderId: purchaseOrderId!,
          page: String(receiptPage),
        }),
        signal,
      ),
  });
  const [review, setReview] = useState<{ action: Action; order: PO } | null>(null);
  const focus = useRef<HTMLElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const reason = useMasterDraft<PO, { reason: string }>(undefined, { reason: '' }, () => ({
    reason: '',
  }));
  const current = () => access.current(access.epoch) && access.phase === 'private';
  const pending = posting.entries.some(
    (entry) =>
      entry.marker.sourceId === purchaseOrderId &&
      ['submitting', 'unresolved'].includes(entry.state),
  );
  async function submit() {
    if (!review || busy || pending) return;
    const saved = review;
    setMessage(null);
    setBusy(true);
    try {
      const input = ActionInputSchemas[saved.action].parse({
        expectedRevision: saved.order.revision,
        ...(saved.action === 'purchase.close' ? { reason: reason.fields.reason } : {}),
      });
      const outcome = await posting.submit(saved.action, saved.order.id, input, refresh);
      if (!current()) return;
      if (outcome?.state === 'accepted') {
        reason.accepted();
        reason.edit({ reason: '' });
        setReview(null);
      } else if (outcome) setMessage(outcome.message);
    } catch (error) {
      if (current())
        setMessage(error instanceof Error ? error.message : 'The action could not be prepared.');
    } finally {
      if (current()) setBusy(false);
    }
  }
  const row = order.data?.data;
  if (!row && order.isPending) return <p role="status">Loading purchase order…</p>;
  if (!row)
    return (
      <section className="surface">
        <h1>Purchase order unavailable</h1>
        <p role="alert">
          {order.error instanceof RequestProblem
            ? order.error.problem.detail
            : 'The order could not be loaded.'}
        </p>
        <button
          type="button"
          onClick={() => {
            void order.refetch();
          }}
        >
          Retry
        </button>
        <Link to="/app/purchase-orders">Purchase orders</Link>
      </section>
    );
  const open = (action: Action, button: HTMLElement) => {
    focus.current = button;
    setMessage(null);
    setReview({ action, order: structuredClone(row) });
  };
  const staleReview = Boolean(review && row.revision !== review.order.revision);
  return (
    <section className="surface stack">
      <h1>{row.reference}</h1>
      <Link to="/app/purchase-orders">Purchase orders</Link>
      {order.isError && (
        <p role="alert">
          Refresh failed; showing the last source read.{' '}
          <button
            type="button"
            onClick={() => {
              void order.refetch();
            }}
          >
            Retry source
          </button>
        </p>
      )}
      <h2>Recorded facts and progress</h2>
      <POFacts order={row} />
      <div className="actions">
        {row.status === 'draft' && (
          <>
            <Link to={`/app/purchase-orders/${row.id}/edit`}>Edit Draft</Link>
            <button
              type="button"
              disabled={pending}
              onClick={(event) => open('purchase.issue', event.currentTarget)}
            >
              Review issue
            </button>
          </>
        )}
        {(row.status === 'draft' || row.status === 'issued') && (
          <button
            type="button"
            disabled={pending}
            onClick={(event) => open('purchase.cancel', event.currentTarget)}
          >
            Review whole cancellation
          </button>
        )}
        {(row.status === 'issued' || row.status === 'partiallyReceived') && (
          <Link to={`/app/purchase-orders/${row.id}/receive`}>Receive arriving stock</Link>
        )}
        {row.status === 'partiallyReceived' && (
          <button
            type="button"
            disabled={pending}
            onClick={(event) => open('purchase.close', event.currentTarget)}
          >
            Review close remainder
          </button>
        )}
      </div>
      {pending && (
        <p role="status">
          A posting for this order is pending or unresolved. Use its authoritative inspection
          controls before another submission.
        </p>
      )}
      <section>
        <h2>Posted receipts</h2>
        <Link
          to={`/app/receipts?${new URLSearchParams({ view: 'history', purchaseOrderId: row.id })}`}
        >
          Browse this order’s complete receipt history
        </Link>
        {history.isPending && <p role="status">Loading receipts…</p>}
        {history.isError && (
          <p role="alert">
            {history.data
              ? 'History refresh failed; showing the last read page.'
              : 'Receipt history is unavailable.'}{' '}
            <button
              type="button"
              onClick={() => {
                void history.refetch();
              }}
            >
              Retry receipts
            </button>
          </p>
        )}
        {history.data &&
          (history.data.data.length ? (
            <ul>
              {history.data.data.map((receipt) => (
                <li key={receipt.id}>
                  <Link to={`/app/receipts/${receipt.id}`}>{receipt.reference}</Link> ·{' '}
                  {receipt.postedAt} · {receipt.postedBy.displayName}
                </li>
              ))}
            </ul>
          ) : (
            <p>No posted receipts on this page.</p>
          ))}
        {history.data?.meta.page && (
          <div className="actions">
            <p>
              Page {receiptPage} · {history.data.meta.page.totalRows} posted receipts
            </p>
            <button
              type="button"
              disabled={!history.data.meta.page.hasPrevious || history.isFetching}
              onClick={() => setReceiptPage((page) => page - 1)}
            >
              Previous receipts
            </button>
            <button
              type="button"
              disabled={!history.data.meta.page.hasNext || history.isFetching}
              onClick={() => setReceiptPage((page) => page + 1)}
            >
              Next receipts
            </button>
          </div>
        )}
      </section>
      {row.issued && <OperationHistoryPanel operationId={row.issued.operationId} />}
      {row.cancelled && <OperationHistoryPanel operationId={row.cancelled.operationId} />}
      {row.closure && <OperationHistoryPanel operationId={row.closure.action.operationId} />}
      <ReviewDialog
        open={review !== null}
        title={
          review?.action === 'purchase.issue'
            ? 'Issue purchase order?'
            : review?.action === 'purchase.cancel'
              ? 'Cancel the whole unreceived order?'
              : 'Close the complete remaining order?'
        }
        description={
          review?.action === 'purchase.issue'
            ? 'Issue records expected supply and freezes these saved facts. It does not receive physical stock.'
            : review?.action === 'purchase.cancel'
              ? 'Cancellation ends a wholly unreceived Draft or issued order without changing physical stock.'
              : 'Close every remaining quantity with a reason. Previously received stock and original ordered amounts remain unchanged.'
        }
        returnFocus={() => focus.current}
        onOpenChange={(open) => {
          if (!open) {
            setReview(null);
            reason.edit({ reason: '' });
          }
        }}
      >
        {review && <POFacts order={review.order} links={false} />}
        {review?.action === 'purchase.close' && (
          <TextField
            id="close-reason"
            label="Required reason for closing all remaining quantities"
            maxLength={500}
            value={reason.fields.reason}
            disabled={busy || pending}
            onChange={(event) => reason.edit({ reason: event.target.value })}
          />
        )}
        <FormErrorSummary {...(message ? { message } : {})} />
        {staleReview && (
          <p role="alert">
            The source changed during review. Close and reopen this review to inspect the current
            source.
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            setReview(null);
            reason.edit({ reason: '' });
          }}
        >
          Close review{busy || pending ? ' — posting continues' : ''}
        </button>
        <button
          type="button"
          disabled={
            busy ||
            pending ||
            staleReview ||
            posting.storageFailure !== null ||
            (review?.action === 'purchase.close' && !reason.fields.reason.trim())
          }
          onClick={() => {
            void submit();
          }}
        >
          {busy ? 'Submitting…' : 'Confirm reviewed action'}
        </button>
      </ReviewDialog>
    </section>
  );
}
