import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import {
  ActionInputSchemas,
  type SO,
  type ConfirmationPreview,
  type PickList,
} from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { usePostingOperations } from '../../../app/providers/postingContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { RequestProblem } from '../../../lib/api/transport';
import { RecordedPickListPanel } from '../../../features/sales/RecordedPickListPanel';
import { SOFacts } from '../../../features/sales/SOFacts';
import { useSalesRefresh } from '../../../features/sales/useSalesRefresh';
import { useFormIssues } from '../../../components/forms/useFormIssues';
import { FormErrorSummary, FieldError } from '../../../components/forms/FormErrors';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { Ban, CheckCircle2, ClipboardCheck, RefreshCw, Truck } from 'lucide-react';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

const th =
  'border-b border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface-muted)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] text-left font-medium text-[var(--sr-color-foreground-muted)]';
const td =
  'border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] align-top';
const note =
  'rounded-[var(--sr-radius-md)] border border-[var(--sr-color-info-border)] bg-[var(--sr-color-info-surface)] p-3 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-info-foreground)]';
type Review = { order: SO; preview: ConfirmationPreview | null; pickList: PickList | null };
export function SalesActionPage({ action }: { action: 'confirm' | 'cancel' | 'pick' | 'ship' }) {
  const { salesOrderId } = useParams();
  const access = useAccess(),
    api = useCatalogApi(),
    posting = usePostingOperations(),
    refresh = useSalesRefresh();
  const [review, setReview] = useState<Review | null>(null),
    [message, setMessage] = useState<string | null>(null),
    [busy, setBusy] = useState(false),
    [acceptedHere, setAccepted] = useState(false),
    [open, setOpen] = useState(false);
  const issues = useFormIssues();
  const fields = useMasterDraft<SO, { checked: string[]; tracking: string }>(
    review?.order,
    { checked: [], tracking: '' },
    () => ({ checked: [], tracking: '' }),
  );
  const [submittedKey, setSubmittedKey] = useState<string | null>(null);
  const liveOutcome = posting.entries.find((e) => e.marker.operationKey === submittedKey);
  const accepted = acceptedHere || liveOutcome?.state === 'accepted';
  useEffect(() => {
    if (liveOutcome?.state === 'accepted') fields.accepted();
  }, [liveOutcome?.state, fields]);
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
        (action === 'cancel' && !['draft', 'confirmed', 'picked'].includes(row.status)) ||
        (action === 'pick' && (!row.confirmed || row.status === 'draft')) ||
        (action === 'ship' && row.status !== 'picked')
      )
        throw new Error('The current order cannot perform this action. Inspect its current state.');
      const preview = action === 'confirm' ? (await api.getConfirmationPreview(row.id)).data : null;
      if (preview && preview.expectedRevision !== row.revision)
        throw new Error('The source changed while loading the preview. Load a fresh review.');
      const pickList =
        action === 'pick' || action === 'ship' || (action === 'cancel' && row.status === 'picked')
          ? (await api.getPickList(row.id)).data
          : null;
      if (pickList && pickList.revision !== row.revision)
        throw new Error(
          'The source changed while loading its committed plan. Reload the complete review.',
        );
      if (current()) {
        setReview({ order: structuredClone(row), preview, pickList });
        fields.reset(row);
        setNeedsReview(false);
        setSubmittedKey(null);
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
    if (
      !review ||
      inFlight.current ||
      pending ||
      accepted ||
      needsReview ||
      liveOutcome?.state === 'rejected'
    )
      return;
    if (
      (action === 'pick' || (action === 'cancel' && review.order.status === 'picked')) &&
      fields.fields.checked.length !== review.pickList!.allocations.length
    ) {
      setMessage('Acknowledge each full allocation after performing the physical handling.');
      return;
    }
    const saved = review;
    issues.clear();
    inFlight.current = true;
    setBusy(true);
    setMessage(null);
    try {
      const acknowledgements =
        saved.pickList?.allocations
          .filter((a) => fields.fields.checked.includes(a.allocationId))
          .map((a) => ({ allocationId: a.allocationId, quantity: String(a.quantity) })) ?? [];
      const result =
        action === 'pick'
          ? await posting.submit(
              'sales.pick',
              saved.order.id,
              ActionInputSchemas['sales.pick'].parse({
                expectedRevision: saved.order.revision,
                acknowledgements,
              }),
              refresh,
            )
          : action === 'ship'
            ? await posting.submit(
                'sales.ship',
                saved.order.id,
                ActionInputSchemas['sales.ship'].parse({
                  expectedRevision: saved.order.revision,
                  trackingReference: fields.fields.tracking.trim() ? fields.fields.tracking : null,
                }),
                refresh,
              )
            : action === 'confirm'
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
                  {
                    expectedRevision: saved.order.revision,
                    returnAcknowledgements: saved.order.status === 'picked' ? acknowledgements : [],
                  },
                  refresh,
                );
      if (!current()) return;
      if (result) setSubmittedKey(result.marker.operationKey);
      if (result?.state === 'accepted') {
        fields.accepted();
        setAccepted(true);
        setOpen(false);
        setMessage(
          'Accepted. Current records refresh separately; the accepted outcome is retained above.',
        );
      } else if (result) {
        setOpen(false);
        if (result.problem) issues.capture(result.problem);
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
      if (current()) {
        issues.capture(error);
        setOpen(false);
      }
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
    (action === 'confirm'
      ? row.status === 'draft'
      : action === 'pick'
        ? row.status === 'confirmed'
        : action === 'ship'
          ? row.status === 'picked'
          : ['draft', 'confirmed', 'picked'].includes(row.status));
  const actionVariant =
    action === 'cancel' ? 'destructive' : action === 'pick' ? 'secondary' : 'default';
  const ActionIcon =
    action === 'cancel' ? Ban : action === 'pick' ? ClipboardCheck : action === 'ship' ? Truck : CheckCircle2;
  return (
    <div className="stack sr-enter">
      <PageHeader
        title={
          <span className="inline-flex flex-wrap items-center gap-2">
            {action === 'pick'
              ? 'Recorded pick list and preparation'
              : action === 'ship'
                ? 'Ship the complete order'
                : action === 'confirm'
                  ? 'Confirm sales order'
                  : 'Cancel whole sales order'}
            {row && <StatusBadge label={row.status} className="capitalize" />}
          </span>
        }
        actions={
          <Button asChild variant="outline" size="compact">
            <Link to={`/app/sales-orders/${salesOrderId}`}>Inspect current order</Link>
          </Button>
        }
      />
      {!row && (
        <InlineNotice
          tone={order.isError ? 'danger' : order.isPaused ? 'warning' : 'info'}
          role={order.isError ? 'alert' : 'status'}
        >
          {order.isError
            ? 'Order unavailable.'
            : order.isPaused
              ? 'Reconnect to load the order.'
              : 'Loading order…'}
        </InlineNotice>
      )}
      {row && (
        <SectionCard title="Recorded order">
          <SOFacts order={row} />
          {action === 'confirm' && !row.shippingAddress && (
            <div className="mt-3">
              <Button asChild variant="outline" size="compact">
                <Link to={`/app/sales-orders/${row.id}/edit`}>Set the Draft shipping address</Link>
              </Button>
            </div>
          )}
          {!eligible && (
            <p className="mt-3 rounded-[var(--sr-radius-md)] border border-[var(--sr-color-warning-border)] bg-[var(--sr-color-warning-surface)] p-3 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-warning-foreground)]">
              This state cannot perform this action here. Inspect the current order.
            </p>
          )}
        </SectionCard>
      )}
      {action === 'pick' && !review && <RecordedPickListPanel id={salesOrderId!} />}
      {pending && (
        <InlineNotice tone="warning" role="status">
          An original posting outcome remains unresolved. Inspect the operation above and current
          records; do not repeat physical handling or start another posting.
        </InlineNotice>
      )}
      {order.isError && row && (
        <InlineNotice tone="danger">The last loaded source is shown; current refresh failed.</InlineNotice>
      )}
      {review && order.data && BigInt(order.data.data.revision) > BigInt(review.order.revision) && (
        <InlineNotice tone="danger">
          A newer source is available. The reviewed revision remains unchanged; load a fresh review.
        </InlineNotice>
      )}
      <Button
        type="button"
        variant="outline"
        className="w-fit"
        disabled={busy || pending || accepted || (action === 'pick' ? !row?.confirmed : !eligible)}
        onClick={() => {
          void loadReview();
        }}
      >
        <RefreshCw className="size-4" aria-hidden />
        {review ? 'Discard checklist/input and reload complete review' : 'Load complete review'}
      </Button>
      {action === 'confirm' && (
        <p className={note}>
          Preview reserves nothing. Confirming requires the whole order and the exact reviewed bin
          plan.
        </p>
      )}
      {preview && (
        <div
          className="grid gap-3 overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)]"
          role="region"
          aria-label="Allocation preview"
          tabIndex={0}
        >
          <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
            <caption className="border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-2 text-left font-medium">
              Requested stock and current eligible availability
            </caption>
            <thead>
              <tr>
                <th className={th}>SKU / unit</th>
                <th className={th}>Requested</th>
                <th className={th}>Available</th>
                <th className={th}>Shortage</th>
              </tr>
            </thead>
            <tbody>
              {preview.lines.map((l) => (
                <tr key={l.lineId} className="last:[&_td]:border-b-0">
                  <td className={td}>
                    {l.product.sku} ({l.product.unit})
                  </td>
                  <td className={`${td} tabular-nums`}>{l.requested}</td>
                  <td className={`${td} tabular-nums`}>{l.available}</td>
                  <td className={`${td} tabular-nums`}>{l.shortage}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {preview.kind === 'shortage' ? (
            <InlineNotice tone="danger">
              The whole order stays Draft. Resolve shortages, then load a fresh review.
            </InlineNotice>
          ) : (
            <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
              <caption className="border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-2 text-left font-medium">
                Complete proposed bin plan — revision {preview.expectedRevision}
              </caption>
              <thead>
                <tr>
                  <th className={th}>SKU</th>
                  <th className={th}>Bin</th>
                  <th className={th}>Quantity</th>
                  <th className={th}>Reviewed bin / balance revision</th>
                </tr>
              </thead>
              <tbody>
                {preview.allocations.map((a) => (
                  <tr key={a.salesOrderLineId + ':' + a.bin.binId} className="last:[&_td]:border-b-0">
                    <td className={td}>
                      {preview.lines.find((l) => l.lineId === a.salesOrderLineId)?.product.sku}
                    </td>
                    <td className={td}>{a.bin.code}</td>
                    <td className={`${td} tabular-nums`}>{a.quantity}</td>
                    <td className={`${td} tabular-nums`}>
                      {a.binRevision} / {a.balanceRevision}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
      {review?.pickList && (
        <div
          className="overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)]"
          role="region"
          aria-label="Recorded walking list"
          tabIndex={0}
        >
          <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
            <caption className="border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-2 text-left font-medium">
              Recorded allocations in bin/SKU order — {review.pickList.status}
            </caption>
            <thead>
              <tr>
                <th className={th}>SKU / unit</th>
                <th className={th}>Original warehouse / bin</th>
                <th className={th}>Full quantity</th>
                {action !== 'ship' &&
                  !(action === 'pick' && review.order.status !== 'confirmed') && (
                    <th className={th}>Owner acknowledgement</th>
                  )}
              </tr>
            </thead>
            <tbody>
              {review.pickList.allocations.map((a) => (
                <tr key={a.allocationId} className="last:[&_td]:border-b-0">
                  <td className={td}>
                    {a.product.sku} — {a.product.name} ({a.product.unit})
                  </td>
                  <td className={td}>
                    {review.pickList!.warehouse.code} / {a.bin.code}
                  </td>
                  <td className={`${td} tabular-nums`}>{a.quantity}</td>
                  {action !== 'ship' &&
                    !(action === 'pick' && review.order.status !== 'confirmed') && (
                      <td className={td}>
                        <label className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            className="mt-1 size-4 shrink-0 p-0 accent-[var(--sr-color-primary)]"
                            disabled={busy || pending || accepted}
                            checked={fields.fields.checked.includes(a.allocationId)}
                            onChange={(e) =>
                              fields.edit((v) => ({
                                ...v,
                                checked: e.target.checked
                                  ? [...v.checked, a.allocationId]
                                  : v.checked.filter((id) => id !== a.allocationId),
                              }))
                            }
                          />
                          {action === 'cancel' ? 'I returned' : 'I prepared'} all {a.quantity}{' '}
                          {a.product.unit} of {a.product.sku} {action === 'cancel' ? 'to' : 'from'}{' '}
                          {a.bin.code}
                        </label>
                      </td>
                    )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {action === 'pick' && row?.status === 'confirmed' && (
        <p className={note}>
          Prepare every allocation from its assigned bin before acknowledging it. These checkboxes
          record your attestation; they do not move or verify goods. If preparation is incomplete,
          keep the order Confirmed and return handled goods to the assigned bins before abandoning
          preparation or cancelling.
        </p>
      )}
      {action === 'cancel' && review?.order.status === 'picked' && (
        <p className={note}>
          Physically return all goods to the original assigned bins before checking every row.
          Software records your attestation and releases commitments; it creates no positive return
          movement. Coordinate physical handling across tabs. An uncertain result requires
          inspecting the original operation, not repeating returns or releasing again.
        </p>
      )}
      {action === 'ship' && (
        <p className={note}>
          Review the full recorded shipment before dispatch. If the response is uncertain, inspect
          the original operation and source; do not send goods again, return them or create a
          replacement posting to guess the outcome.
        </p>
      )}
      {action === 'ship' && review && (
        <div className="grid max-w-lg gap-1.5">
          <Label htmlFor="trackingReference">
            Optional tracking reference (plain text, up to 120 characters)
          </Label>
          <Input
            id="trackingReference"
            aria-invalid={issues.errors('trackingReference').length > 0}
            aria-describedby="tracking-error"
            disabled={busy || pending || accepted}
            value={fields.fields.tracking}
            onChange={(e) => fields.edit((v) => ({ ...v, tracking: e.target.value }))}
          />
        </div>
      )}
      {action === 'cancel' && review && (
        <p className={note}>
          {review.order.status === 'draft'
            ? 'This ends planned work with no stock effect.'
            : 'This releases only this order’s complete commitments. Physical on-hand and other orders remain unchanged. Restore any unfinished physical preparation to the assigned bins before cancelling.'}{' '}
          No cancellation reason is required.
        </p>
      )}
      <FormErrorSummary
        issues={issues.issues.map((i) => ({
          message: i.message,
          target: i.path === 'trackingReference' ? 'trackingReference' : undefined,
        }))}
      />
      <FieldError id="tracking-error" messages={issues.errors('trackingReference')} />
      {message && (
        <InlineNotice
          tone={message.startsWith('Accepted') ? 'success' : 'info'}
          role="status"
        >
          {message}
        </InlineNotice>
      )}
      {(needsReview || liveOutcome?.state === 'rejected') && (
        <p className="rounded-[var(--sr-radius-md)] border border-[var(--sr-color-warning-border)] bg-[var(--sr-color-warning-surface)] p-3 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-warning-foreground)]">
          Inspect the current source and load a new review before another deliberate submission.
          This rejection does not settle any earlier unresolved action.
        </p>
      )}
      {review && eligible && (
        <Button
          type="button"
          variant={actionVariant}
          className="w-fit"
          disabled={
            busy ||
            pending ||
            accepted ||
            needsReview ||
            liveOutcome?.state === 'rejected' ||
            (action === 'confirm' && preview?.kind !== 'ready') ||
            ((action === 'pick' || (action === 'cancel' && review.order.status === 'picked')) &&
              fields.fields.checked.length !== review.pickList?.allocations.length)
          }
          onClick={(e) => {
            focus.current = e.currentTarget;
            setOpen(true);
          }}
        >
          <ActionIcon className="size-4" aria-hidden />
          Review final{' '}
          {action === 'pick'
            ? 'Mark picked'
            : action === 'ship'
              ? 'shipment'
              : action === 'confirm'
                ? 'confirmation'
                : 'cancellation'}
        </Button>
      )}
      <ReviewDialog
        open={open}
        title={
          action === 'pick'
            ? 'Mark the complete order Picked'
            : action === 'ship'
              ? 'Post full shipment'
              : action === 'confirm'
                ? 'Confirm complete order'
                : 'Cancel complete order'
        }
        description="Submit this reviewed revision explicitly. Closing this review does not cancel server work."
        onOpenChange={setOpen}
        returnFocus={() => focus.current}
      >
        <p className="basis-full text-left text-[length:var(--sr-type-small-size)]">
          {review?.order.reference} · revision {review?.order.revision}.{' '}
          {action === 'pick'
            ? 'Record completion of every acknowledged allocation without changing stock.'
            : action === 'ship'
              ? `Consume this order’s full commitments and physical stock. Tracking: ${fields.fields.tracking.trim() || 'None'}.`
              : action === 'confirm'
                ? 'Reserve every reviewed line.'
                : 'End the whole order and release its own commitments.'}
        </p>
        <Button
          type="button"
          variant={actionVariant}
          disabled={busy || pending || accepted || needsReview || liveOutcome?.state === 'rejected'}
          onClick={() => {
            void submit();
          }}
        >
          <ActionIcon className="size-4" aria-hidden />
          Submit{' '}
          {action === 'pick'
            ? 'Mark picked'
            : action === 'ship'
              ? 'shipment'
              : action === 'confirm'
                ? 'confirmation'
                : 'cancellation'}
        </Button>
        <Button type="button" variant="outline" onClick={() => setOpen(false)}>
          Close review
        </Button>
      </ReviewDialog>
    </div>
  );
}
