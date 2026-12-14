import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { OperationMarker } from '@stockroom/contracts';
import { usePostingOperations } from '../../app/providers/postingContext';
import { ReviewDialog } from '../ui/ReviewDialog';
import { CountProblem } from '../../features/counts/CountProblem';
import { OperationHistoryPanel } from '../../features/inventory/OperationHistoryPanel';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { InlineNotice } from './InlineNotice';

export function PostingOutcomes() {
  const operations = usePostingOperations();
  const [review, setReview] = useState<OperationMarker | null>(null);
  const focus = useRef<HTMLElement | null>(null);
  return (
    <>
      {operations.storageFailure && (
        <InlineNotice tone="danger" className="mb-4">
          {operations.storageFailure} Existing results can still be inspected.{' '}
          <Button type="button" variant="outline" size="compact" onClick={operations.recheckStorage}>
            Retry recovery storage
          </Button>
        </InlineNotice>
      )}
      {operations.entries.map((entry) => (
        <Card
          key={`${entry.marker.action}:${entry.marker.operationKey}`}
          className="mb-4"
          aria-label={`${entry.marker.action} outcome`}
        >
          <CardHeader>
            <CardTitle className="text-[length:var(--sr-type-body-size)]">{entry.marker.action}</CardTitle>
            <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
              Source {entry.marker.sourceId}
            </p>
          </CardHeader>
          <CardContent className="stack">
            <InlineNotice
              tone={
                entry.state === 'unresolved' ||
                entry.state === 'rejected' ||
                entry.refresh === 'failed'
                  ? 'warning'
                  : entry.state === 'accepted'
                    ? 'success'
                    : 'info'
              }
            >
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
            </InlineNotice>
            {entry.problem?.problem.errors.map((error) => (
              <p key={`${error.path}:${error.lineId}`} className="text-[length:var(--sr-type-small-size)]">
                {error.path}: {error.message}
              </p>
            ))}
            <CountProblem error={entry.problem} />
            {entry.state === 'submitting' && (
              <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                Posting continues if you move to another screen. Avoid another submission.
              </p>
            )}
            {entry.state === 'unresolved' && (
              <>
                <p className="text-[length:var(--sr-type-small-size)]">
                  Reload, sign-out, an absent result, or a later rejected replay cannot establish that
                  the original posting had no effect.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      void operations.inspect(entry.marker);
                    }}
                  >
                    Inspect accepted result
                  </Button>
                  {entry.canReplay ? (
                    <Button
                      type="button"
                      onClick={(event) => {
                        focus.current = event.currentTarget;
                        setReview(entry.marker);
                      }}
                    >
                      Review same-key replay
                    </Button>
                  ) : (
                    <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                      The original input is unavailable in this access context. Replay cannot be
                      reconstructed from this marker.
                    </p>
                  )}
                </div>
              </>
            )}
            {entry.state === 'accepted' && (
              <>
                <p className="text-[length:var(--sr-type-small-size)]">
                  Accepted {entry.accepted?.acceptedAt} · {entry.accepted?.source.reference}
                </p>
                <div className="flex flex-wrap gap-3">
                  {entry.accepted?.source.type === 'transfer' && (
                    <Link to={`/app/transfers/${entry.accepted.source.id}`}>
                      Inspect current transfer
                    </Link>
                  )}
                  {entry.accepted?.source.type === 'stockCount' && (
                    <>
                      <Link to={`/app/counts/${entry.accepted.source.id}`}>Inspect current count</Link>
                      <p className="basis-full text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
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
                </div>
                {entry.refresh === 'reading' && (
                  <InlineNotice tone="info">Refreshing current records…</InlineNotice>
                )}
                {entry.refresh === 'failed' && (
                  <InlineNotice tone="warning">
                    Posted successfully. Current records could not be refreshed.{' '}
                    <Button
                      type="button"
                      variant="outline"
                      size="compact"
                      onClick={() => {
                        void operations.inspect(entry.marker);
                      }}
                    >
                      Refresh accepted result and current records
                    </Button>
                  </InlineNotice>
                )}
                <ul className="list-disc pl-5 text-[length:var(--sr-type-small-size)]">
                  {entry.accepted?.result.movementIds.map((id) => (
                    <li key={id}>
                      <Link to={`/app/movements/${id}`}>View recorded movement</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </CardContent>
        </Card>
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
        <Button type="button" variant="outline" onClick={() => setReview(null)}>
          Keep inspecting
        </Button>
        <Button
          type="button"
          onClick={() => {
            const marker = review;
            setReview(null);
            if (marker) void operations.replay(marker);
          }}
        >
          Replay original command
        </Button>
      </ReviewDialog>
    </>
  );
}
