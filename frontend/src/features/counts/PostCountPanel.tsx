import { useContext, useEffect, useRef, useState } from 'react';
import { ActionInputSchemas, type StockCount } from '@stockroom/contracts';
import { useAccess } from '../../app/providers/AccessContext';
import { usePostingOperations } from '../../app/providers/postingContext';
import { MasterOperationsContext } from '../../app/providers/masterOperationsContext';
import { ReviewDialog } from '../../components/ui/ReviewDialog';
import { CountFacts } from './CountFacts';
import { CountProblem } from './CountProblem';
import { useCountRefresh } from './useCountRefresh';
export function PostCountPanel({ record: r }: { record: StockCount }) {
  const access = useAccess(),
    posting = usePostingOperations(),
    masters = useContext(MasterOperationsContext),
    refresh = useCountRefresh();
  const [review, setReview] = useState<StockCount | null>(null),
    [message, setMessage] = useState<string | null>(null),
    [busy, setBusy] = useState(false),
    [submitted, setSubmitted] = useState<string | null>(null),
    [acceptedHere, setAccepted] = useState(false);
  const focus = useRef<HTMLElement | null>(null),
    mounted = useRef(true),
    flight = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const outcome = posting.entries.find((e) => e.marker.operationKey === submitted);
  const pending = posting.entries.some(
    (e) => e.marker.sourceId === r.id && ['submitting', 'unresolved'].includes(e.state),
  );
  const ordinary = masters?.attempts.get(`count:${r.id}`);
  const ordinaryBlocked =
    ordinary?.kind === 'submitting' || (ordinary?.kind === 'unknown' && !ordinary.reviewed);
  const accepted =
    acceptedHere ||
    outcome?.state === 'accepted' ||
    posting.entries.some(
      (e) =>
        e.marker.sourceId === r.id && e.marker.action === 'count.post' && e.state === 'accepted',
    );
  const blocked =
    busy ||
    pending ||
    accepted ||
    ordinaryBlocked ||
    r.status !== 'reviewed' ||
    !r.eligibility?.postable;
  async function submit() {
    if (!review || blocked || flight.current) return;
    const saved = structuredClone(review),
      body = ActionInputSchemas['count.post'].parse({
        expectedRevision: saved.revision,
        snapshotGeneration: saved.snapshotGeneration,
      });
    flight.current = true;
    setBusy(true);
    setMessage(null);
    try {
      const result = await posting.submit('count.post', saved.id, body, refresh);
      if (!mounted.current || !access.current(access.epoch)) return;
      if (result) setSubmitted(result.marker.operationKey);
      setReview(null);
      if (result?.state === 'accepted') {
        setAccepted(true);
        setMessage(
          result.refresh === 'failed'
            ? 'Count accepted. Current records could not be refreshed.'
            : 'Count accepted. Inspect its recorded operation and history.',
        );
      } else
        setMessage(result?.message ?? 'Inspect the existing operation before another submission.');
    } catch (e) {
      if (mounted.current && access.current(access.epoch)) {
        setReview(null);
        setMessage(
          e instanceof Error
            ? e.message
            : 'Posting could not be prepared. Inspect recovery before another submission.',
        );
      }
    } finally {
      flight.current = false;
      if (mounted.current && access.current(access.epoch)) setBusy(false);
    }
  }
  return (
    <div className="stack">
      <button
        type="button"
        disabled={blocked}
        onClick={(e) => {
          focus.current = e.currentTarget;
          setReview(structuredClone(r));
          setMessage(null);
        }}
      >
        Review Post count
      </button>
      {ordinaryBlocked && (
        <p role="alert">
          An ordinary count command is unresolved or pending. Inspect that command’s current source
          before posting.
        </p>
      )}
      {pending && (
        <p role="alert">
          A count posting is pending or unresolved. Use its accepted-result recovery controls before
          another dispatch.
        </p>
      )}
      {message && <p role="status">{message}</p>}
      <CountProblem error={outcome?.problem} />
      <ReviewDialog
        open={review !== null}
        title="Post the entire saved count"
        description="This accepts every fixed line atomically, sets physical on hand to the saved counted values and retains reservations. Zero variance still completes the count."
        onOpenChange={(open) => {
          if (!open) setReview(null);
        }}
        returnFocus={() => focus.current}
      >
        {review && (
          <div className="stack">
            <CountFacts record={review} />
            <p>
              The post submits only original revision {review.revision} and snapshot generation{' '}
              {review.snapshotGeneration}. It cannot silently save edits, replace a reason or adopt
              new stock.
            </p>
            <button
              type="button"
              disabled={blocked}
              onClick={() => {
                void submit();
              }}
            >
              {busy ? 'Posting…' : 'Confirm Post count'}
            </button>
            <button type="button" onClick={() => setReview(null)}>
              Close review
            </button>
          </div>
        )}
      </ReviewDialog>
    </div>
  );
}
