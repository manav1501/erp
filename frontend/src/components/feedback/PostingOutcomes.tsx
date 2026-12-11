import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { OperationMarker } from '@stockroom/contracts';
import { usePostingOperations } from '../../app/providers/postingContext';
import { ReviewDialog } from '../ui/ReviewDialog';
import { CountProblem } from '../../features/counts/CountProblem';
import { OperationHistoryPanel } from '../../features/inventory/OperationHistoryPanel';

export function PostingOutcomes() {
  const operations = usePostingOperations();
  const [review, setReview] = useState<OperationMarker | null>(null);
  const focus = useRef<HTMLElement | null>(null);
  return (
    <>
      {operations.storageFailure && (
        <p role="alert">
          {operations.storageFailure} Existing results can still be inspected.{' '}
          <button type="button" onClick={operations.recheckStorage}>
            Retry recovery storage
          </button>
        </p>
      )}
      {operations.entries.map((entry) => (
        <section
          key={`${entry.marker.action}:${entry.marker.operationKey}`}
          className="surface stack"
          aria-label={`${entry.marker.action} outcome`}
        >
          <h2>{entry.marker.action}</h2>
          <p>Source {entry.marker.sourceId}</p>
          <p
            role={
              entry.state === 'unresolved' ||
              entry.state === 'rejected' ||
              entry.refresh === 'failed'
                ? 'alert'
                : 'status'
            }
          >
            {entry.message}
          </p>
          {entry.problem?.problem.errors.map((error) => (
            <p key={`${error.path}:${error.lineId}`}>
              {error.path}: {error.message}
            </p>
          ))}
          <CountProblem error={entry.problem} />
          {entry.state === 'submitting' && (
            <p>Posting continues if you move to another screen. Avoid another submission.</p>
          )}
          {entry.state === 'unresolved' && (
            <>
              <p>
                Reload, sign-out, an absent result, or a later rejected replay cannot establish that
                the original posting had no effect.
              </p>
              <button
                type="button"
                onClick={() => {
                  void operations.inspect(entry.marker);
                }}
              >
                Inspect accepted result
              </button>
              {entry.canReplay ? (
                <button
                  type="button"
                  onClick={(event) => {
                    focus.current = event.currentTarget;
                    setReview(entry.marker);
                  }}
                >
                  Review same-key replay
                </button>
              ) : (
                <p>
                  The original input is unavailable in this access context. Replay cannot be
                  reconstructed from this marker.
                </p>
              )}
            </>
          )}
          {entry.state === 'accepted' && (
            <>
              <p>
                Accepted {entry.accepted?.acceptedAt} · {entry.accepted?.source.reference}
              </p>
              {entry.accepted?.source.type === 'transfer' && (
                <Link to={`/app/transfers/${entry.accepted.source.id}`}>
                  Inspect current transfer
                </Link>
              )}
              {entry.accepted?.source.type === 'stockCount' && (
                <>
                  <Link to={`/app/counts/${entry.accepted.source.id}`}>Inspect current count</Link>
                  <p>
                    Recorded result: {entry.accepted.result.sourceStatus}, source revision{' '}
                    {entry.accepted.result.sourceRevision}.{' '}
                    {entry.accepted.result.movementIds.length === 0 &&
                      'This accepted zero-variance count created no physical movement.'}
                  </p>
                  <OperationHistoryPanel operationId={entry.accepted.operationId} />
                </>
              )}
              {entry.accepted?.source.type === 'salesOrder' && (
                <Link to={`/app/sales-orders/${entry.accepted.source.id}`}>
                  Inspect current sales order
                </Link>
              )}
              {entry.accepted?.source.type === 'purchaseOrder' && (
                <Link to={`/app/purchase-orders/${entry.accepted.source.id}`}>
                  Inspect current purchase order
                </Link>
              )}
              {entry.accepted?.result.shipmentId && (
                <Link to={`/app/shipments/${entry.accepted.result.shipmentId}`}>
                  Inspect accepted shipment
                </Link>
              )}
              {entry.accepted?.result.receiptId && (
                <Link to={`/app/receipts/${entry.accepted.result.receiptId}`}>
                  Inspect accepted receipt
                </Link>
              )}
              {entry.refresh === 'reading' && <p role="status">Refreshing current records…</p>}
              {entry.refresh === 'failed' && (
                <p role="alert">
                  Posted successfully. Current records could not be refreshed.{' '}
                  <button
                    type="button"
                    onClick={() => {
                      void operations.inspect(entry.marker);
                    }}
                  >
                    Refresh accepted result and current records
                  </button>
                </p>
              )}
              <ul>
                {entry.accepted?.result.movementIds.map((id) => (
                  <li key={id}>
                    <Link to={`/app/movements/${id}`}>View recorded movement</Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      ))}
      <ReviewDialog
        open={review !== null}
        title="Replay the original posting?"
        description="This resends the exact frozen input with its original key. It does not submit current edits. The server will return recorded acceptance or recheck the original command."
        returnFocus={() => focus.current}
        onOpenChange={(open) => {
          if (!open) setReview(null);
        }}
      >
        <button type="button" onClick={() => setReview(null)}>
          Keep inspecting
        </button>
        <button
          type="button"
          onClick={() => {
            const marker = review;
            setReview(null);
            if (marker) void operations.replay(marker);
          }}
        >
          Replay original command
        </button>
      </ReviewDialog>
    </>
  );
}
