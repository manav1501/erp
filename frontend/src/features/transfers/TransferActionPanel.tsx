import { useEffect, useRef, useState } from 'react';
import { ActionInputSchemas, type Transfer, type ActionInput } from '@stockroom/contracts';
import { Link } from 'react-router-dom';
import { Ban, PackageCheck, Plus, Truck } from 'lucide-react';
import { ZodError } from 'zod';
import { useAccess } from '../../app/providers/AccessContext';
import { usePostingOperations } from '../../app/providers/postingContext';
import { useMasterDraft } from '../../components/forms/useMasterDraft';
import { MasterPicker } from '../../components/forms/MasterPicker';
import { QuantityField } from '../../components/forms/TextField';
import { FormErrorSummary } from '../../components/forms/FormErrors';
import { useFormIssues } from '../../components/forms/useFormIssues';
import { ReviewDialog } from '../../components/ui/ReviewDialog';
import { Button } from '../../components/ui/button';
import { SectionCard } from '../../components/ui/card';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { SourceStockReview } from './SourceStockReview';
import { TransferFacts } from './TransferFacts';
import { useTransferRefresh } from './useTransferRefresh';
import { randomClientId } from '../../lib/utils';
type BinSelect = ActionInput<'transfer.receive'>['lines'][number]['placements'][number]['bin'];
type Placement = { key: string; bin: BinSelect | null; label: string | null; quantity: string };
type Fields = { lines: { lineId: string; placements: Placement[] }[] };
const placement = (): Placement => ({
  key: randomClientId(),
  bin: null,
  label: null,
  quantity: '',
});
const fieldsOf = (r: Transfer): Fields => ({
  lines: r.lines.map((l) => ({ lineId: l.lineId, placements: [placement()] })),
});
type Action = 'transfer.dispatch' | 'transfer.receive' | 'transfer.cancel';
export function TransferActionPanel({ record, action }: { record: Transfer; action: Action }) {
  const access = useAccess(),
    posting = usePostingOperations(),
    refresh = useTransferRefresh(),
    issues = useFormIssues();
  const draft = useMasterDraft<Transfer, Fields>(record, { lines: [] }, fieldsOf);
  const row = draft.baseline ?? record;
  const [review, setReview] = useState<{
      record: Transfer;
      body: unknown;
      labels: Record<string, string>;
    } | null>(null),
    [message, setMessage] = useState<string | null>(null),
    [busy, setBusy] = useState(false),
    [acceptedHere, setAccepted] = useState(false),
    [submittedKey, setSubmittedKey] = useState<string | null>(null),
    [needsReview, setNeedsReview] = useState(false),
    [stockReady, setStockReady] = useState(false);
  const mounted = useRef(true),
    inFlight = useRef(false),
    focus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const current = () => mounted.current && access.current(access.epoch);
  const outcome = posting.entries.find((e) => e.marker.operationKey === submittedKey);
  const accepted = acceptedHere || outcome?.state === 'accepted';
  useEffect(() => {
    if (outcome?.state === 'accepted') draft.accepted();
  }, [outcome?.state, draft]);
  const pending = posting.entries.some(
    (e) => e.marker.sourceId === row.id && ['submitting', 'unresolved'].includes(e.state),
  );
  const stateAllowed =
    action === 'transfer.receive' ? record.status === 'inTransit' : record.status === 'draft';
  const pro = access.me?.workspace.plan === 'pro';
  const blocked = busy || pending || accepted || !stateAllowed || !pro;
  const rejected = needsReview || outcome?.state === 'rejected';
  const title =
    action === 'transfer.receive'
      ? 'Receive full transfer'
      : action === 'transfer.dispatch'
        ? 'Dispatch full saved plan'
        : 'Cancel transfer Draft';
  function prepare(button: HTMLElement) {
    issues.clear();
    setMessage(null);
    try {
      const values = {
        expectedRevision: row.revision,
        ...(action === 'transfer.receive'
          ? {
              lines: draft.fields.lines.map((l) => ({
                transferLineId: l.lineId,
                placements: l.placements.map((p) => ({ bin: p.bin, quantity: p.quantity })),
              })),
            }
          : {}),
      };
      let body: unknown;
      if (action === 'transfer.receive') {
        const received = ActionInputSchemas['transfer.receive'].parse(values);
        const errors = received.lines.flatMap((l, index) => {
          const saved = row.lines.find((s) => s.lineId === l.transferLineId);
          return !saved ||
            l.placements.reduce((n, p) => n + BigInt(p.quantity), 0n) !== BigInt(saved.quantity)
            ? [
                {
                  code: 'custom' as const,
                  path: ['lines', index, 'placements'],
                  message: `Place exactly the full ${saved?.quantity ?? 'recorded'} ${saved?.product.unit ?? 'units'} for this line.`,
                },
              ]
            : [];
        });
        if (errors.length) throw new ZodError(errors);
        body = received;
      } else body = ActionInputSchemas[action].parse(values);
      const labels = Object.fromEntries(
        draft.fields.lines.flatMap((l) =>
          l.placements
            .filter((p) => p.bin)
            .map((p) => [`${l.lineId}:${p.bin!.binId}`, p.label ?? p.bin!.binId]),
        ),
      );
      setReview({ record: structuredClone(row), body: structuredClone(body), labels });
      focus.current = button;
    } catch (error) {
      issues.capture(error);
      setMessage('Check the full reviewed quantities and destination bin selections.');
    }
  }
  async function submit() {
    if (
      !review ||
      inFlight.current ||
      blocked ||
      rejected ||
      (action === 'transfer.dispatch' && !stockReady)
    )
      return;
    const saved = review;
    inFlight.current = true;
    setBusy(true);
    setMessage(null);
    try {
      const result =
        action === 'transfer.dispatch'
          ? await posting.submit(
              action,
              saved.record.id,
              ActionInputSchemas['transfer.dispatch'].parse(saved.body),
              refresh,
            )
          : action === 'transfer.receive'
            ? await posting.submit(
                action,
                saved.record.id,
                ActionInputSchemas['transfer.receive'].parse(saved.body),
                refresh,
              )
            : await posting.submit(
                action,
                saved.record.id,
                ActionInputSchemas['transfer.cancel'].parse(saved.body),
                refresh,
              );
      if (!current()) return;
      if (result) setSubmittedKey(result.marker.operationKey);
      setReview(null);
      if (result?.state === 'accepted') {
        draft.accepted();
        setAccepted(true);
        setMessage(
          'Accepted. Current records refresh separately; the accepted outcome remains above.',
        );
      } else if (result) {
        if (result.problem) issues.capture(result.problem);
        if (result.state === 'rejected') setNeedsReview(true);
        setMessage(
          result.message +
            (result.problem?.problem.context?.kind === 'shortages'
              ? ' ' +
                result.problem.problem.context.lines
                  .map(
                    (l) =>
                      `${l.product.sku}: requested ${l.requested}, usable selected-bin stock ${l.available}, short ${l.shortage}`,
                  )
                  .join('; ')
              : ''),
        );
      }
    } catch (error) {
      if (current()) {
        issues.capture(error);
        setReview(null);
        setMessage(error instanceof Error ? error.message : 'The operation could not be prepared.');
      }
    } finally {
      inFlight.current = false;
      if (current()) setBusy(false);
    }
  }
  const errors = (path: string) =>
    issues.issues
      .filter((i) => i.path === path || i.path.startsWith(path + '.'))
      .map((i) => i.message);
  function target(path: string) {
    const p = path.split('.');
    const line = draft.fields.lines[Number(p[1])];
    if (!line) return 'transfer-operation';
    const row = line.placements[Number(p[3])];
    return row
      ? `placement-${row.key}-${p[4] === 'quantity' ? 'quantity' : 'bin'}`
      : `placements-${line.lineId}`;
  }
  const actionVariant = action === 'transfer.cancel' ? 'destructive' : 'default';
  const ActionIcon =
    action === 'transfer.cancel' ? Ban : action === 'transfer.receive' ? PackageCheck : Truck;
  return (
    <SectionCard
      id="transfer-operation"
      tabIndex={-1}
      title={title}
      description={
        <>
          Reviewed {row.reference} · revision {row.revision}.{' '}
          <Link
            className="font-medium no-underline hover:underline"
            to={`/app/transfers/${row.id}`}
          >
            Inspect current transfer
          </Link>
        </>
      }
    >
      <div className="stack">
        {!pro && (
          <InlineNotice tone="danger">
            New transfer actions require Pro. <Link to="/app/settings">Review plan</Link>. Accepted
            original-key recovery remains available above.
          </InlineNotice>
        )}
        {!stateAllowed && (
          <InlineNotice role="status">
            The current transfer cannot perform this action. Its history remains readable.
          </InlineNotice>
        )}
        {(draft.newer || rejected) && (
          <InlineNotice tone="warning">
            The original revision and input remain retained. Inspect current records, then
            explicitly discard/reload before another submission.
          </InlineNotice>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={busy || pending || accepted}
            onClick={() => {
              draft.reset(record);
              issues.clear();
              setMessage(null);
              setNeedsReview(false);
              setSubmittedKey(null);
            }}
          >
            Discard input and load current transfer
          </Button>
          {rejected && !draft.newer && stateAllowed && (
            <Button
              type="button"
              variant="secondary"
              disabled={busy || pending || accepted}
              onClick={() => {
                setNeedsReview(false);
                setSubmittedKey(null);
                issues.clear();
                setMessage(
                  'Retained input is available for another deliberate review under the original source revision. Recheck changed master selections; earlier unresolved actions are never settled by this review.',
                );
              }}
            >
              Re-review retained input after inspecting current records
            </Button>
          )}
        </div>
        {pending && (
          <InlineNotice tone="warning" role="status">
            An original posting remains unresolved. Do not repeat physical dispatch/receiving or
            create a replacement key to guess its outcome.
          </InlineNotice>
        )}
        {action === 'transfer.dispatch' && !accepted && (
          <SourceStockReview transfer={row} onReady={setStockReady} />
        )}
        <TransferFacts transfer={row} />
        {action === 'transfer.dispatch' && (
          <InlineNotice tone="info" role="status">
            Dispatch all saved quantities from exactly these source bins. Review current stock
            above; observations create no hold. The transaction rechecks current balances under the
            original transfer revision and never substitutes bins.
          </InlineNotice>
        )}
        {action === 'transfer.cancel' && (
          <InlineNotice tone="warning" role="status">
            This ends only the saved Draft plan. It moves no stock and resets no currency/unit
            history. A dispatched transfer cannot be cancelled.
          </InlineNotice>
        )}
        {action === 'transfer.receive' && (
          <>
            <InlineNotice tone="info" role="status">
              Enter only a complete actual arrival. Blank fields never mean receive all. Incomplete
              or damaged arrival stays In Transit for investigation; there is no partial receipt,
              reroute, write-off or after-dispatch cancellation here.
            </InlineNotice>
            <fieldset
              disabled={blocked}
              className="grid gap-4 rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] p-4"
            >
              <legend className="px-1 font-semibold">
                Full destination placements in {row.destinationWarehouse.code}
              </legend>
              {draft.fields.lines.map((l, li) => {
                const saved = row.lines.find((s) => s.lineId === l.lineId)!;
                return (
                  <fieldset
                    className="grid gap-3 rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] p-3"
                    key={l.lineId}
                    id={`placements-${l.lineId}`}
                    tabIndex={-1}
                  >
                    <legend>
                      {saved.product.sku} — full {saved.quantity} {saved.product.unit}
                    </legend>
                    {l.placements.map((p, pi) => (
                      <div
                        key={p.key}
                        className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] md:items-end"
                      >
                        <MasterPicker
                          family="bin"
                          label={`Destination bin ${pi + 1}`}
                          inputId={`placement-${p.key}-bin`}
                          warehouseId={row.destinationWarehouse.warehouseId}
                          disabled={blocked}
                          errors={errors(`lines.${li}.placements.${pi}.bin`)}
                          selection={
                            p.bin ? { id: p.bin.binId, label: p.label ?? p.bin.binId } : null
                          }
                          onPick={(r) => {
                            if (!('warehouseId' in r)) return;
                            draft.edit((v) => ({
                              ...v,
                              lines: v.lines.map((l, i) =>
                                i === li
                                  ? {
                                      ...l,
                                      placements: l.placements.map((p, j) =>
                                        j === pi
                                          ? {
                                              ...p,
                                              bin: {
                                                mode: 'select',
                                                binId: r.id,
                                                expectedRevision: r.revision,
                                              },
                                              label: r.code,
                                            }
                                          : p,
                                      ),
                                    }
                                  : l,
                              ),
                            }));
                          }}
                        />
                        <QuantityField
                          id={`placement-${p.key}-quantity`}
                          label="Arrived placement quantity"
                          value={p.quantity}
                          errors={errors(`lines.${li}.placements.${pi}.quantity`)}
                          onChange={(e) =>
                            draft.edit((v) => ({
                              ...v,
                              lines: v.lines.map((l, i) =>
                                i === li
                                  ? {
                                      ...l,
                                      placements: l.placements.map((p, j) =>
                                        j === pi ? { ...p, quantity: e.target.value } : p,
                                      ),
                                    }
                                  : l,
                              ),
                            }))
                          }
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="compact"
                          disabled={l.placements.length === 1}
                          onClick={() =>
                            draft.edit((v) => ({
                              ...v,
                              lines: v.lines.map((l, i) =>
                                i === li
                                  ? { ...l, placements: l.placements.filter((_, j) => j !== pi) }
                                  : l,
                              ),
                            }))
                          }
                        >
                          Remove placement {pi + 1}
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="secondary"
                      disabled={draft.fields.lines.flatMap((l) => l.placements).length >= 200}
                      onClick={() =>
                        draft.edit((v) => ({
                          ...v,
                          lines: v.lines.map((l, i) =>
                            i === li ? { ...l, placements: [...l.placements, placement()] } : l,
                          ),
                        }))
                      }
                    >
                      <Plus className="size-4" aria-hidden />
                      Add destination bin
                    </Button>
                  </fieldset>
                );
              })}
            </fieldset>
          </>
        )}
        <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
          A lost response does not justify repeating physical handling. Inspect the original
          operation and current transfer; closing this view never cancels or rolls back server work.
        </p>
        <FormErrorSummary
          issues={issues.issues.map((i) => ({ message: i.message, target: target(i.path) }))}
        />
        {message && (
          <InlineNotice tone={accepted ? 'success' : rejected ? 'warning' : 'info'} role="status">
            {message}
          </InlineNotice>
        )}
        <Button
          type="button"
          variant={actionVariant}
          disabled={blocked || rejected || (action === 'transfer.dispatch' && !stockReady)}
          onClick={(e) => prepare(e.currentTarget)}
        >
          <ActionIcon className="size-4" aria-hidden />
          Review {title.toLowerCase()}
        </Button>
        <ReviewDialog
          open={review !== null}
          size={action === 'transfer.receive' ? 'md' : 'sm'}
          title={title}
          description="Submit the entire frozen reviewed intent explicitly. Close review performs no business action."
          onOpenChange={(open) => {
            if (!open) setReview(null);
          }}
          returnFocus={() => focus.current}
        >
          <div className="grid w-full basis-full gap-3 text-left text-[length:var(--sr-type-small-size)]">
            <p>
              {review?.record.reference} · original revision {review?.record.revision}
            </p>
            {action === 'transfer.receive' && review && (
              <ul className="grid list-disc gap-1 ps-5">
                {ActionInputSchemas['transfer.receive'].parse(review.body).lines.map((l) => (
                  <li key={l.transferLineId}>
                    {review.record.lines.find((s) => s.lineId === l.transferLineId)?.product.sku}:{' '}
                    {l.placements
                      .map(
                        (p) =>
                          `${review.labels[`${l.transferLineId}:${p.bin.binId}`] ?? p.bin.binId} = ${p.quantity}`,
                      )
                      .join('; ')}
                  </li>
                ))}
              </ul>
            )}
            {action === 'transfer.dispatch' && !stockReady && (
              <InlineNotice tone="danger">
                Source stock observations are unavailable or insufficient. Close review and refresh
                or edit the Draft.
              </InlineNotice>
            )}
            <p>
              {action === 'transfer.receive'
                ? 'Receive every full line into the reviewed destination bins without deducting the source again.'
                : action === 'transfer.dispatch'
                  ? 'Decrease source on-hand, preserve reservations and establish unavailable transit.'
                  : 'Cancel the Draft without changing physical stock.'}
            </p>
          </div>
          <Button
            type="button"
            variant={actionVariant}
            disabled={blocked || rejected || (action === 'transfer.dispatch' && !stockReady)}
            busy={busy}
            onClick={() => {
              void submit();
            }}
          >
            <ActionIcon className="size-4" aria-hidden />
            Submit {title.toLowerCase()}
          </Button>
          <Button type="button" variant="outline" onClick={() => setReview(null)}>
            Close review
          </Button>
        </ReviewDialog>
      </div>
    </SectionCard>
  );
}
