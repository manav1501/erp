import { useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { StockCount } from '@stockroom/contracts';
import { Link } from 'react-router-dom';
import { Ban, ClipboardCheck, RotateCcw } from 'lucide-react';
import { useAccess } from '../../app/providers/AccessContext';
import { useMasterMutation } from '../../app/providers/useMasterMutation';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
import { MasterFormFeedback } from '../../components/forms/MasterFormFeedback';
import { ReviewDialog } from '../../components/ui/ReviewDialog';
import { Button } from '../../components/ui/button';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { CountProblem } from './CountProblem';
import { usePostingOperations } from '../../app/providers/postingContext';
import { countInvalidations } from './useCountRefresh';
type Command = 'review' | 'recount' | 'cancel';
const labels = {
  review: 'Review saved count',
  recount: 'Recount whole scope',
  cancel: 'Cancel unposted count',
};
export function CountCommands({ record: r, action }: { record: StockCount; action: Command }) {
  const access = useAccess(),
    api = useCatalogApi(),
    cache = useQueryClient(),
    focus = useRef<HTMLElement | null>(null);
  const posting = usePostingOperations();
  const [review, setReview] = useState<StockCount | null>(null),
    [message, setMessage] = useState<string | null>(null),
    [problem, setProblem] = useState<unknown>(null);
  const save = useMasterMutation({
    key: `count:${r.id}`,
    label: labels[action],
    path: `/app/counts/${r.id}`,
    mutationFn: async () => {
      throw new Error('Review the command first.');
    },
    invalidateKeys: countInvalidations,
    onSuccess: (result: Awaited<ReturnType<typeof api.getCount>>) => {
      cache.setQueryData(['count', access.epoch, r.id], result);
      setReview(null);
      setMessage(`${labels[action]} accepted.`);
    },
    onError: (e) => {
      setProblem(e);
      setReview(null);
      setMessage(e instanceof Error ? e.message : 'The command could not be confirmed.');
    },
  });
  const allowed =
    ['draft', 'reviewed'].includes(r.status) && (action !== 'review' || r.status === 'draft');
  const blocked =
    !allowed ||
    save.isPending ||
    save.blocked ||
    posting.entries.some(
      (e) => e.marker.sourceId === r.id && ['submitting', 'unresolved'].includes(e.state),
    ) ||
    (action === 'review' && (!r.eligibility?.complete || !r.eligibility.fresh));
  const variant = action === 'cancel' ? 'destructive' : action === 'recount' ? 'secondary' : 'default';
  const Icon = action === 'cancel' ? Ban : action === 'recount' ? RotateCcw : ClipboardCheck;
  return (
    <div className="grid gap-2">
      <Button
        type="button"
        variant={variant}
        disabled={blocked}
        onClick={(e) => {
          focus.current = e.currentTarget;
          setReview(structuredClone(r));
          setMessage(null);
        }}
      >
        <Icon className="size-4" aria-hidden />
        {labels[action]}
      </Button>
      <MasterFormFeedback
        newer={false}
        reload={() => {}}
        blocked={save.blocked}
        inspect={() => save.inspect(() => api.getCount(r.id))}
        path={`/app/counts/${r.id}`}
      />
      {message && <InlineNotice role="status">{message}</InlineNotice>}
      <CountProblem error={problem} />
      <ReviewDialog
        open={review !== null}
        title={labels[action]}
        description={
          action === 'review'
            ? 'Review the complete saved physical observations. This action changes no stock.'
            : action === 'recount'
              ? 'A whole recount discards every counted quantity and review. Physically count all fixed products again.'
              : 'Abandon this unposted count without changing stock or undoing another operation.'
        }
        onOpenChange={(open) => {
          if (!open) setReview(null);
        }}
        returnFocus={() => focus.current}
        size={action === 'review' ? 'md' : 'sm'}
      >
        {review && (
          <div className="grid w-full basis-full gap-3 text-left text-[length:var(--sr-type-small-size)]">
            <p>
              {review.reference}, original source revision {review.revision}, generation{' '}
              {review.snapshotGeneration}.
            </p>
            {action === 'review' && (
              <>
                <p>
                  Every saved quantity is explicit. Floor blockers and a missing adjustment reason
                  may still prevent posting.
                </p>
                <ul className="grid list-disc gap-1 ps-5">
                  {review.lines.map((l) => (
                    <li key={l.lineId}>
                      {l.product.sku}: expected {l.snapshot.onHand}, reserved {l.snapshot.reserved},
                      counted {l.counted}, signed variance {l.variance} {l.product.unit}.
                    </li>
                  ))}
                </ul>
                <p>Saved reason: {review.reason ?? 'None'}</p>
              </>
            )}
            {action === 'recount' && (
              <p>
                The original capture remains in history. A new snapshot generation clears all
                entries. A retained reason must be deliberately reconsidered.
              </p>
            )}
            {action === 'cancel' && (
              <p>
                Cancellation is terminal. The fixed snapshots and durable zero identities remain.
              </p>
            )}
          </div>
        )}
        <Button
          type="button"
          variant={variant}
          disabled={blocked}
          busy={save.isPending}
          onClick={() => {
            if (!review || blocked) return;
            const frozen = { expectedRevision: review.revision };
            void save.mutate((token) => api.countCommand(r.id, action, frozen, token));
          }}
        >
          <Icon className="size-4" aria-hidden />
          {save.isPending ? 'Saving…' : `Confirm: ${labels[action]}`}
        </Button>
        <Button type="button" variant="outline" onClick={() => setReview(null)}>
          Close review
        </Button>
        {action === 'recount' && (
          <Button variant="link" asChild>
            <Link to={`/app/counts/${r.id}/edit`}>Return to entries</Link>
          </Button>
        )}
      </ReviewDialog>
    </div>
  );
}
