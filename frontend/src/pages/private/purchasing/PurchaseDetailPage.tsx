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
import { POFacts, purchaseStatusLabel } from '../../../features/purchasing/POFacts';
import { usePurchaseRefresh } from '../../../features/purchasing/usePurchaseRefresh';
import { OperationHistoryPanel } from '../../../features/inventory/OperationHistoryPanel';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { StatusBadge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { DetailPageShell } from '../../../components/layout/DetailPageShell';
import { KpiCard } from '../../../components/ui/kpi-card';
import { SimpleDataTable } from '../../../components/tables/SimpleDataTable';
import { formatMoney } from '../../../lib/formatters';
import { Ban, ChevronLeft, ChevronRight, CircleSlash, ListOrdered, PackageCheck, Pencil, Wallet } from 'lucide-react';

const linkOutline = 'no-underline hover:no-underline hover:text-[var(--sr-color-foreground)]';
const linkDefault = 'no-underline hover:no-underline hover:text-[var(--sr-color-on-primary)]';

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
      <DetailPageShell title="Purchase order unavailable">
        <SectionCard>
          <p role="alert">
            {order.error instanceof RequestProblem
              ? order.error.problem.detail
              : 'The order could not be loaded.'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              onClick={() => {
                void order.refetch();
              }}
            >
              Retry
            </Button>
            <Button asChild variant="outline">
              <Link to="/app/purchase-orders">Purchase orders</Link>
            </Button>
          </div>
        </SectionCard>
      </DetailPageShell>
    );
  const open = (action: Action, button: HTMLElement) => {
    focus.current = button;
    setMessage(null);
    setReview({ action, order: structuredClone(row) });
  };
  const staleReview = Boolean(review && row.revision !== review.order.revision);

  const openReceivable = row.lines.reduce((sum, line) => sum + line.openReceivable, 0);

  return (
    <DetailPageShell
      title={row.reference}
      status={<StatusBadge label={purchaseStatusLabel(row.status)} />}
      kpis={
        <>
          <KpiCard label="Product lines" value={String(row.lines.length)} icon={ListOrdered} />
          <KpiCard label="Open receivable" value={String(openReceivable)} icon={PackageCheck} />
          <KpiCard
            label="Order total"
            value={formatMoney(row.totalAmountMinor, row.currency)}
            icon={Wallet}
            footnote={row.currency.code}
          />
          <KpiCard
            label="Posted receipts"
            value={
              history.data?.meta.page?.totalRows != null
                ? String(history.data.meta.page.totalRows)
                : history.isPending
                  ? '…'
                  : '—'
            }
          />
        </>
      }
      actions={
        <>
          <Button asChild variant="outline" size="compact" className={linkOutline}>
            <Link to="/app/purchase-orders">Purchase orders</Link>
          </Button>
          {row.status === 'draft' && (
            <Button asChild variant="outline" size="compact" className={linkOutline}>
              <Link to={`/app/purchase-orders/${row.id}/edit`}>
                <Pencil className="size-4" aria-hidden />
                Edit Draft
              </Link>
            </Button>
          )}
          {row.status === 'draft' && (
            <Button
              type="button"
              disabled={pending}
              onClick={(event) => open('purchase.issue', event.currentTarget)}
            >
              Review issue
            </Button>
          )}
          {(row.status === 'draft' || row.status === 'issued') && (
            <Button
              variant="destructive"
              type="button"
              disabled={pending}
              onClick={(event) => open('purchase.cancel', event.currentTarget)}
            >
              <Ban className="size-4" aria-hidden />
              Review whole cancellation
            </Button>
          )}
          {(row.status === 'issued' || row.status === 'partiallyReceived') && (
            <Button asChild className={linkDefault}>
              <Link to={`/app/purchase-orders/${row.id}/receive`}>
                <PackageCheck className="size-4" aria-hidden />
                Receive arriving stock
              </Link>
            </Button>
          )}
          {row.status === 'partiallyReceived' && (
            <Button
              type="button"
              variant="secondary"
              disabled={pending}
              onClick={(event) => open('purchase.close', event.currentTarget)}
            >
              <CircleSlash className="size-4" aria-hidden />
              Review close remainder
            </Button>
          )}
        </>
      }
    >
      {order.isError && (
        <InlineNotice tone="warning">
          Refresh failed; showing the last source read.{' '}
          <Button
            type="button"
            variant="outline"
            size="compact"
            onClick={() => {
              void order.refetch();
            }}
          >
            Retry source
          </Button>
        </InlineNotice>
      )}

      <SectionCard title="Recorded facts and progress">
        <POFacts order={row} />
      </SectionCard>

      {pending && (
        <InlineNotice tone="info" role="status">
          A posting for this order is pending or unresolved. Use its authoritative inspection
          controls before another submission.
        </InlineNotice>
      )}

      <SectionCard title="Posted receipts">
        <Button asChild variant="link" size="compact" className="mb-3 w-fit">
          <Link
            to={`/app/receipts?${new URLSearchParams({ view: 'history', purchaseOrderId: row.id })}`}
          >
            Browse complete receipt history
          </Link>
        </Button>
        {history.isPending && <InlineNotice tone="info">Loading receipts…</InlineNotice>}
        {history.isError && (
          <InlineNotice tone="danger">
            {history.data
              ? 'History refresh failed; showing the last read page.'
              : 'Receipt history is unavailable.'}{' '}
            <Button
              type="button"
              variant="outline"
              size="compact"
              onClick={() => {
                void history.refetch();
              }}
            >
              Retry receipts
            </Button>
          </InlineNotice>
        )}
        {history.data && (
          <SimpleDataTable
            caption="Posted receipts for this order"
            rows={history.data.data}
            rowId={(receipt) => receipt.id}
            empty="No posted receipts on this page."
            columns={[
              {
                id: 'reference',
                header: 'Reference',
                cell: (receipt) => (
                  <Link
                    className="font-medium no-underline hover:underline"
                    to={`/app/receipts/${receipt.id}`}
                  >
                    {receipt.reference}
                  </Link>
                ),
              },
              { id: 'posted', header: 'Posted', cell: (receipt) => receipt.postedAt },
              {
                id: 'actor',
                header: 'Posted by',
                cell: (receipt) => receipt.postedBy.displayName,
              },
              {
                id: 'received',
                header: 'Received units',
                align: 'right',
                variant: 'numeric',
                cell: (receipt) => receipt.receivedTotal,
              },
            ]}
            footer={
              history.data.meta.page && (history.data.meta.page.totalPages ?? 0) > 1 ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                    Page {receiptPage} · {history.data.meta.page.totalRows} posted receipts
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={!history.data.meta.page.hasPrevious || history.isFetching}
                    onClick={() => setReceiptPage((page) => page - 1)}
                  >
                    <ChevronLeft className="size-4" aria-hidden />
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    disabled={!history.data.meta.page.hasNext || history.isFetching}
                    onClick={() => setReceiptPage((page) => page + 1)}
                  >
                    Next
                    <ChevronRight className="size-4" aria-hidden />
                  </Button>
                </div>
              ) : null
            }
          />
        )}
      </SectionCard>

      {row.issued && <OperationHistoryPanel operationId={row.issued.operationId} />}
      {row.cancelled && <OperationHistoryPanel operationId={row.cancelled.operationId} />}
      {row.closure && <OperationHistoryPanel operationId={row.closure.action.operationId} />}

      <ReviewDialog
        open={review !== null}
        size="lg"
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
        <div className="grid w-full min-w-0 basis-full gap-4 text-left">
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
            <InlineNotice tone="danger">
              The source changed during review. Close and reopen this review to inspect the current
              source.
            </InlineNotice>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setReview(null);
                reason.edit({ reason: '' });
              }}
            >
              Close review{busy || pending ? ' — posting continues' : ''}
            </Button>
            <Button
              type="button"
              variant={
                review?.action === 'purchase.cancel'
                  ? 'destructive'
                  : review?.action === 'purchase.close'
                    ? 'secondary'
                    : 'default'
              }
              busy={busy}
              disabled={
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
            </Button>
          </div>
        </div>
      </ReviewDialog>
    </DetailPageShell>
  );
}