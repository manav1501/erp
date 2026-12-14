import { useRef, useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ZodError } from 'zod';
import { ReceiptInputSchema, type ActionInput, type PO } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { usePostingOperations } from '../../../app/providers/postingContext';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { QuantityField } from '../../../components/forms/TextField';
import { FormErrorSummary, type FormIssue } from '../../../components/forms/FormErrors';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { usePurchaseRefresh } from '../../../features/purchasing/usePurchaseRefresh';
import { Plus, Trash2 } from 'lucide-react';
import { POFacts, purchaseStatusLabel } from '../../../features/purchasing/POFacts';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { StatusBadge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Card, SectionCard } from '../../../components/ui/card';
import { Checkbox } from '../../../components/ui/checkbox';
import { Label } from '../../../components/ui/label';
import { PageHeader } from '../../../components/ui/page-header';
import { randomClientId } from '../../../lib/utils';

const linkOutline = 'no-underline hover:no-underline hover:text-[var(--sr-color-foreground)]';

type Placement = {
  key: string;
  bin: { mode: 'select'; binId: string; expectedRevision: string } | null;
  label: string;
  quantity: string;
};
type Arrival = {
  sourceLineId: string;
  included: boolean;
  quantity: string;
  placements: Placement[];
};
type Fields = { lines: Arrival[] };
const newPlacement = (): Placement => ({
  key: randomClientId(),
  bin: null,
  label: '',
  quantity: '',
});
const fieldsOf = (order: PO): Fields => ({
  lines: order.lines.map((line) => ({
    sourceLineId: line.lineId,
    included: false,
    quantity: '',
    placements: [],
  })),
});
export function ReceivePurchasePage() {
  const { purchaseOrderId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const posting = usePostingOperations();
  const refresh = usePurchaseRefresh();
  const query = useQuery({
    queryKey: ['purchase-order', access.epoch, purchaseOrderId],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getPurchaseOrder(purchaseOrderId!, signal),
  });
  const draft = useMasterDraft(query.data?.data, { lines: [] } as Fields, fieldsOf);
  const baseline = draft.baseline;
  const [review, setReview] = useState<{
    input: ActionInput<'purchase.receive'>;
    fields: Fields;
  } | null>(null);
  const focus = useRef<HTMLElement | null>(null);
  const dispatching = useRef(false);
  const [busy, setBusy] = useState(false);
  const [issues, setIssues] = useState<FormIssue[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [acceptedReceipt, setAcceptedReceipt] = useState<string | null>(null);
  const current = () => access.current(access.epoch) && access.phase === 'private';
  const pending = posting.entries.some(
    (entry) =>
      entry.marker.sourceId === purchaseOrderId &&
      ['submitting', 'unresolved'].includes(entry.state),
  );
  const updateLine = (sourceLineId: string, update: (line: Arrival) => Arrival) =>
    draft.edit((fields) => ({
      lines: fields.lines.map((line) => (line.sourceLineId === sourceLineId ? update(line) : line)),
    }));
  const updatePlacement = (sourceLineId: string, key: string, update: Partial<Placement>) =>
    updateLine(sourceLineId, (line) => ({
      ...line,
      placements: line.placements.map((placement) =>
        placement.key === key ? { ...placement, ...update } : placement,
      ),
    }));
  const totalPlacements = draft.fields.lines
    .filter((line) => line.included)
    .reduce((total, line) => total + line.placements.length, 0);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIssues([]);
    setMessage(null);
    const included = draft.fields.lines.filter((line) => line.included);
    try {
      const input = ReceiptInputSchema.parse({
        expectedRevision: baseline!.revision,
        lines: included.map((line) => ({
          purchaseOrderLineId: line.sourceLineId,
          received: line.quantity,
          placements: line.placements.map((placement) => ({
            bin: placement.bin,
            quantity: placement.quantity,
          })),
        })),
      });
      focus.current = event.currentTarget.querySelector('button[type="submit"]');
      setReview({ input: structuredClone(input), fields: structuredClone(draft.fields) });
    } catch (error) {
      if (error instanceof ZodError)
        setIssues(
          error.issues.map((issue) => {
            const line = included[Number(issue.path[1])];
            const placement =
              issue.path[2] === 'placements' ? line?.placements[Number(issue.path[3])] : undefined;
            return {
              target: placement
                ? `receive-${placement.key}-${issue.path[4] === 'quantity' ? 'quantity' : 'bin'}`
                : line
                  ? `arrival-${line.sourceLineId}`
                  : 'receipt-arrivals',
              message: issue.message,
            };
          }),
        );
      setMessage(
        'Review positive arriving quantities and exact active-bin placements. Blank fields never mean receive all.',
      );
    }
  }
  async function submit() {
    if (!review || dispatching.current || !baseline || pending) return;
    dispatching.current = true;
    setBusy(true);
    setMessage(null);
    try {
      const outcome = await posting.submit('purchase.receive', baseline.id, review.input, refresh);
      if (!current()) return;
      if (outcome?.state === 'accepted') {
        draft.accepted();
        setAcceptedReceipt(outcome.accepted?.result.receiptId ?? null);
        setReview(null);
      } else if (outcome) {
        setMessage(outcome.message);
        setReview(null);
      }
    } catch (error) {
      if (current())
        setMessage(error instanceof Error ? error.message : 'The receipt could not be prepared.');
    } finally {
      dispatching.current = false;
      if (current()) setBusy(false);
    }
  }
  if (!baseline && query.isPending) return <p role="status">Loading receiving source…</p>;
  if (!baseline)
    return (
      <SectionCard className="sr-enter">
        <PageHeader title="Receiving source unavailable" />
        <p role="alert">The purchase order could not be loaded.</p>
        <Button
          type="button"
          onClick={() => {
            void query.refetch();
          }}
        >
          Retry source
        </Button>
      </SectionCard>
    );
  const terminal = !['issued', 'partiallyReceived'].includes(baseline.status);
  const freshSource = query.data?.data;
  const latestAttempt = [...posting.entries]
    .reverse()
    .find(
      (entry) =>
        entry.marker.sourceId === baseline.id && entry.marker.action === 'purchase.receive',
    );
  const receiptContext = latestAttempt?.problem?.problem.context;
  return (
    <SectionCard className="sr-enter stack">
      <PageHeader
        title={
          <span className="inline-flex flex-wrap items-center gap-2">
            Receive against {baseline.reference}
            <StatusBadge label={purchaseStatusLabel(baseline.status)} />
          </span>
        }
        actions={
          <Button asChild variant="outline" size="compact" className={linkOutline}>
            <Link to={`/app/purchase-orders/${baseline.id}`}>Purchase order and progress</Link>
          </Button>
        }
      />
      <POFacts order={baseline} />
      {query.isError && (
        <InlineNotice tone="warning">
          Source refresh failed. The reviewed baseline and input are retained.{' '}
          <Button
            type="button"
            variant="outline"
            size="compact"
            onClick={() => {
              void query.refetch();
            }}
          >
            Retry source
          </Button>
        </InlineNotice>
      )}
      {draft.newer && (
        <InlineNotice tone="info" role="status">
          Newer source progress is available. Your original revision, arrivals and bin choices are
          retained.{' '}
          <Button
            type="button"
            variant="outline"
            size="compact"
            disabled={busy || pending}
            onClick={() => {
              if (freshSource) {
                draft.reset(freshSource);
                setReview(null);
                setIssues([]);
                setMessage(null);
              }
            }}
          >
            Discard arrivals and reload current source
          </Button>
        </InlineNotice>
      )}
      {terminal && (
        <InlineNotice tone="danger">
          This source is {purchaseStatusLabel(baseline.status)} and cannot receive stock.
        </InlineNotice>
      )}
      {acceptedReceipt && (
        <InlineNotice tone="success" role="status">
          Receipt posted.{' '}
          <Link to={`/app/receipts/${acceptedReceipt}`}>Inspect the accepted receipt</Link>.{' '}
          <Link to={`/app/purchase-orders/${baseline.id}`}>
            Review current order progress before another receipt
          </Link>
          .
        </InlineNotice>
      )}
      {pending && (
        <InlineNotice tone="warning">
          The previous posting is pending or unresolved. Keep its original identity and use the
          inspection controls above. Editing or reloading cannot establish a no-effect outcome.
        </InlineNotice>
      )}
      {receiptContext?.kind === 'receipt' && (
        <InlineNotice tone="danger" title="Remaining quantities changed">
          <ul className="grid gap-1">
            {receiptContext.lines.map((line) => (
              <li key={line.purchaseOrderLineId}>
                {
                  baseline.lines.find((source) => source.lineId === line.purchaseOrderLineId)
                    ?.product.sku
                }
                : requested {line.requested}, remaining {line.remaining}.
              </li>
            ))}
          </ul>
        </InlineNotice>
      )}
      <FormErrorSummary {...(message ? { message } : {})} issues={issues} />
      <form onSubmit={prepare}>
        <fieldset
          disabled={terminal || busy || pending || acceptedReceipt !== null}
          className="stack"
          id="receipt-arrivals"
        >
          <legend>Actual arrivals now</legend>
          <p>
            Choose included lines and positive quantities. Nothing is prefilled as received; omitted
            lines do not arrive. All included placements post together.
          </p>
          {draft.fields.lines.map((line) => {
            const source = baseline.lines.find((record) => record.lineId === line.sourceLineId)!;
            return (
              <fieldset
                className="stack rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] shadow-[var(--sr-shadow-sm)] p-[var(--sr-space-4)]"
                key={line.sourceLineId}
              >
                <legend>
                  {source.product.sku} — {source.product.name} ({source.product.unit})
                </legend>
                <p>
                  Ordered {source.ordered}; previously received {source.received}; closed{' '}
                  {source.closedRemainder}; reviewed open {source.openReceivable}.
                </p>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id={`include-${line.sourceLineId}`}
                    checked={line.included}
                    onCheckedChange={(checked) =>
                      updateLine(line.sourceLineId, (old) => ({
                        ...old,
                        included: checked === true,
                        placements:
                          checked === true && old.placements.length === 0
                            ? [newPlacement()]
                            : old.placements,
                      }))
                    }
                  />
                  <Label htmlFor={`include-${line.sourceLineId}`}>
                    Include an arrival for this line
                  </Label>
                </div>
                {line.included && (
                  <>
                    <QuantityField
                      id={`arrival-${line.sourceLineId}`}
                      label={`Arriving now (${source.product.unit})`}
                      value={line.quantity}
                      onChange={(event) =>
                        updateLine(line.sourceLineId, (old) => ({
                          ...old,
                          quantity: event.target.value,
                        }))
                      }
                    />
                    {line.placements.map((placement) => (
                      <Card
                        key={placement.key}
                        className="stack rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] shadow-[var(--sr-shadow-sm)] p-[var(--sr-space-4)]"
                      >
                        <MasterPicker
                          key={baseline.warehouse.warehouseId}
                          family="bin"
                          inputId={`receive-${placement.key}-bin`}
                          label="Active receiving bin"
                          warehouseId={baseline.warehouse.warehouseId}
                          selection={
                            placement.bin
                              ? { id: placement.bin.binId, label: placement.label }
                              : null
                          }
                          disabled={busy || pending || terminal}
                          onPick={(record) => {
                            if (!('warehouseId' in record)) return;
                            updatePlacement(line.sourceLineId, placement.key, {
                              bin: {
                                mode: 'select',
                                binId: record.id,
                                expectedRevision: record.revision,
                              },
                              label: `${record.code}${record.name ? ` — ${record.name}` : ''}`,
                            });
                          }}
                        />
                        <QuantityField
                          id={`receive-${placement.key}-quantity`}
                          label={`Quantity placed (${source.product.unit})`}
                          value={placement.quantity}
                          onChange={(event) =>
                            updatePlacement(line.sourceLineId, placement.key, {
                              quantity: event.target.value,
                            })
                          }
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="compact"
                          onClick={() =>
                            updateLine(line.sourceLineId, (old) => ({
                              ...old,
                              placements: old.placements.filter(
                                (entry) => entry.key !== placement.key,
                              ),
                            }))
                          }
                        >
                          <Trash2 className="size-4" aria-hidden />
                          Remove placement
                        </Button>
                      </Card>
                    ))}
                    <Button
                      type="button"
                      variant="secondary"
                      size="compact"
                      disabled={totalPlacements >= 200}
                      onClick={() =>
                        updateLine(line.sourceLineId, (old) => ({
                          ...old,
                          placements: [...old.placements, newPlacement()],
                        }))
                      }
                    >
                      <Plus className="size-4" aria-hidden />
                      Add bin placement
                    </Button>
                  </>
                )}
              </fieldset>
            );
          })}
          <p>
            {totalPlacements} included bin placements of 200 maximum. Each line’s placements must
            exactly equal its arriving quantity.
          </p>
          <Button type="submit">Review complete receipt</Button>
        </fieldset>
      </form>
      <ReviewDialog
        open={review !== null}
        size="lg"
        title="Post these actual arrivals?"
        description="This posts the complete reviewed receipt atomically. It adds physical stock only in the listed bins and advances this purchase order’s progress."
        returnFocus={() => focus.current}
        onOpenChange={(open) => {
          if (!open) setReview(null);
        }}
      >
        <div className="grid w-full min-w-0 basis-full gap-4 text-left">
          <p>
            Reviewed source revision: {review?.input.expectedRevision}. Warehouse:{' '}
            {baseline.warehouse.code} — {baseline.warehouse.name}.
          </p>
          <ul>
            {review?.input.lines.map((line) => {
              const source = baseline.lines.find(
                (entry) => entry.lineId === line.purchaseOrderLineId,
              )!;
              const fields = review.fields.lines.find(
                (entry) => entry.sourceLineId === line.purchaseOrderLineId,
              )!;
              return (
                <li key={line.purchaseOrderLineId}>
                  {source.product.sku}: ordered {source.ordered}, prior received {source.received},
                  closed {source.closedRemainder}, reviewed open {source.openReceivable}; arriving{' '}
                  {line.received} {source.product.unit}.
                  <ul>
                    {line.placements.map((placement, index) => (
                      <li key={placement.bin.binId}>
                        {fields.placements[index]?.label}: {placement.quantity}{' '}
                        {source.product.unit}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
          {draft.newer && (
            <InlineNotice tone="danger">
              The source changed during review. Close this dialog and deliberately reload/review the
              source.
            </InlineNotice>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setReview(null)}>
              Close review{busy || pending ? ' — posting continues' : ''}
            </Button>
            <Button
              type="button"
              busy={busy}
              disabled={pending || draft.newer || posting.storageFailure !== null}
              onClick={() => {
                void submit();
              }}
            >
              {busy ? 'Posting…' : 'Post reviewed receipt'}
            </Button>
          </div>
        </div>
      </ReviewDialog>
    </SectionCard>
  );
}
