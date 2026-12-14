import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  TransferCreateSchema,
  TransferDraftReplaceSchema,
  type Transfer,
  type TransferDraftReplace,
} from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { MasterFormFeedback } from '../../../components/forms/MasterFormFeedback';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { QuantityField } from '../../../components/forms/TextField';
import { useFormIssues } from '../../../components/forms/useFormIssues';
import { FormErrorSummary } from '../../../components/forms/FormErrors';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { transferInvalidations } from '../../../features/transfers/useTransferRefresh';
import { transferStatusLabel } from '../../../features/transfers/TransferFacts';
import { SectionCard } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { PageHeader } from '../../../components/ui/page-header';
import { StatusBadge } from '../../../components/ui/badge';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { ArrowLeft, Plus } from 'lucide-react';
import { randomClientId } from '../../../lib/utils';
type InputLine = TransferDraftReplace['lines'][number];
type Allocation = {
  allocationId: string | null;
  clientKey: string | null;
  bin: InputLine['sourceAllocations'][number]['bin'] | null;
  snapshot: Transfer['lines'][number]['sourceAllocations'][number]['bin'] | null;
  quantity: string;
};
type Line = {
  lineId: string | null;
  clientKey: string | null;
  product: InputLine['product'] | null;
  snapshot: Transfer['lines'][number]['product'] | null;
  quantity: string;
  allocations: Allocation[];
};
type Fields = {
  source: TransferDraftReplace['sourceWarehouse'] | null;
  sourceLabel: Transfer['sourceWarehouse'] | null;
  destination: TransferDraftReplace['destinationWarehouse'] | null;
  destinationLabel: Transfer['destinationWarehouse'] | null;
  lines: Line[];
};
const allocation = (): Allocation => ({
  allocationId: null,
  clientKey: randomClientId(),
  bin: null,
  snapshot: null,
  quantity: '',
});
const line = (): Line => ({
  lineId: null,
  clientKey: randomClientId(),
  product: null,
  snapshot: null,
  quantity: '',
  allocations: [allocation()],
});
const key = (v: {
  lineId?: string | null;
  allocationId?: string | null;
  clientKey: string | null;
}) => v.lineId ?? v.allocationId ?? v.clientKey!;
function fieldsOf(r: Transfer): Fields {
  return {
    source: { mode: 'retain', warehouseId: r.sourceWarehouse.warehouseId },
    sourceLabel: r.sourceWarehouse,
    destination: { mode: 'retain', warehouseId: r.destinationWarehouse.warehouseId },
    destinationLabel: r.destinationWarehouse,
    lines: r.lines.map((l) => ({
      lineId: l.lineId,
      clientKey: null,
      product: { mode: 'retain', productId: l.product.productId },
      snapshot: l.product,
      quantity: String(l.quantity),
      allocations: l.sourceAllocations.map((a) => ({
        allocationId: a.allocationId,
        clientKey: null,
        bin: { mode: 'retain', binId: a.bin.binId },
        snapshot: a.bin,
        quantity: String(a.quantity),
      })),
    })),
  };
}
export function TransferFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { transferId } = useParams();
  const access = useAccess(),
    api = useCatalogApi(),
    navigate = useNavigate(),
    issues = useFormIssues();
  const existing = useQuery({
    queryKey: ['transfer', access.epoch, transferId],
    enabled: access.phase === 'private' && mode === 'edit',
    queryFn: ({ signal }) => api.getTransfer(transferId!, signal),
  });
  const [empty] = useState<Fields>(() => ({
    source: null,
    sourceLabel: null,
    destination: null,
    destinationLabel: null,
    lines: [line()],
  }));
  const draft = useMasterDraft(existing.data?.data, empty, fieldsOf),
    fields = draft.fields;
  const [message, setMessage] = useState<string | null>(null);
  const path = mode === 'edit' ? `/app/transfers/${transferId}` : '/app/transfers';
  const save = useMasterMutation({
    key: `transfer:${mode}:${transferId ?? 'new'}`,
    label: 'Transfer Draft save',
    path,
    mutationFn: async () => {
      throw new Error('Prepare the complete Draft first.');
    },
    invalidateKeys: transferInvalidations,
    onSuccess: (r: Awaited<ReturnType<typeof api.createTransfer>>) => {
      draft.reset(r.data);
      draft.accepted();
      issues.clear();
      setMessage(null);
      if (mode === 'create') navigate(`/app/transfers/${r.data.id}`);
    },
    onError: (e) => {
      issues.capture(e);
      setMessage(e instanceof Error ? e.message : 'The save could not be confirmed.');
    },
  });
  const blocked =
    save.isPending ||
    save.blocked ||
    access.me?.workspace.plan !== 'pro' ||
    (mode === 'edit' && (!draft.baseline || draft.baseline.status !== 'draft'));
  const errors = (p: string) =>
    issues.issues.filter((i) => i.path === p || i.path.startsWith(p + '.')).map((i) => i.message);
  function editLine(index: number, update: (l: Line) => Line) {
    draft.edit((v) => ({ ...v, lines: v.lines.map((l, i) => (i === index ? update(l) : l)) }));
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    issues.clear();
    setMessage(null);
    try {
      const values = {
        sourceWarehouse: fields.source,
        destinationWarehouse: fields.destination,
        lines: fields.lines.map((l) => ({
          lineId: l.lineId,
          clientKey: l.clientKey,
          product: l.product,
          quantity: l.quantity,
          sourceAllocations: l.allocations.map((a) => ({
            allocationId: a.allocationId,
            clientKey: a.clientKey,
            bin: a.bin,
            quantity: a.quantity,
          })),
        })),
      };
      const body = structuredClone(
        mode === 'create'
          ? TransferCreateSchema.parse(values)
          : TransferDraftReplaceSchema.parse({
              ...values,
              expectedRevision: draft.baseline!.revision,
            }),
      );
      void save.mutate((token) =>
        mode === 'create'
          ? api.createTransfer(body, token)
          : api.replaceTransfer(transferId!, body, token),
      );
    } catch (error) {
      issues.capture(error);
      setMessage('Review the complete warehouses, product quantities and source-bin allocations.');
    }
  }
  function target(path: string) {
    const parts = path.split('.');
    if (parts[0] !== 'lines') return parts[0];
    const l = fields.lines[Number(parts[1])];
    if (!l) return 'transfer-lines';
    if (parts[2] === 'sourceAllocations') {
      const a = l.allocations[Number(parts[3])];
      return a
        ? `allocation-${key(a)}-${parts[4] === 'quantity' ? 'quantity' : 'bin'}`
        : `allocations-${key(l)}`;
    }
    return `transfer-line-${key(l)}-${parts[2] === 'quantity' ? 'quantity' : 'product'}`;
  }
  return (
    <SectionCard className="sr-enter">
      <div className="stack">
        <PageHeader
          title={
            mode === 'create'
              ? 'New transfer Draft'
              : `Edit ${draft.baseline?.reference ?? 'transfer Draft'}`
          }
          description="Saving this explicit plan holds no stock. Source allocations may exceed current availability; dispatch rechecks the complete saved plan. Product units remain locked after use."
          actions={
            <Button asChild variant="outline" size="compact">
              <Link to={path}>
                <ArrowLeft className="size-4" aria-hidden />
                Back to transfers
              </Link>
            </Button>
          }
        />
        {access.me?.workspace.plan !== 'pro' && (
          <InlineNotice tone="danger">
            Transfers require Pro for every new mutation. Existing history remains readable.{' '}
            <Link to="/app/settings">Review workspace plan</Link>
          </InlineNotice>
        )}
        {mode === 'edit' && existing.isPending && (
          <InlineNotice role="status">Loading Draft…</InlineNotice>
        )}
        {existing.isError && (
          <InlineNotice tone="danger">
            {draft.baseline
              ? 'Refresh failed; original values and edits are retained.'
              : 'The transfer is unavailable.'}{' '}
            <Button
              type="button"
              variant="outline"
              size="compact"
              onClick={() => {
                void existing.refetch();
              }}
            >
              Retry
            </Button>
          </InlineNotice>
        )}
        {draft.baseline && draft.baseline.status !== 'draft' && (
          <InlineNotice role="status">
            This transfer is <StatusBadge label={transferStatusLabel(draft.baseline.status)} />;
            only Drafts can be edited.
          </InlineNotice>
        )}
        <FormErrorSummary
          {...(message ? { message } : {})}
          issues={issues.issues.map((i) => ({ message: i.message, target: target(i.path) }))}
        />
        <MasterFormFeedback
          newer={draft.newer}
          reload={() => {
            if (existing.data) {
              draft.reset(existing.data.data);
              issues.clear();
              setMessage(null);
            }
          }}
          blocked={save.blocked}
          path={path}
          inspect={() =>
            save.inspect(() =>
              mode === 'edit'
                ? api.getTransfer(transferId!)
                : api.listTransfers(new URLSearchParams()),
            )
          }
        />
        <form onSubmit={submit}>
          <fieldset className="stack" disabled={blocked}>
            <legend>Complete transfer Draft</legend>
            {(['source', 'destination'] as const).map((side) => (
              <MasterPicker
                key={side}
                family="warehouse"
                label={`${side === 'source' ? 'Source' : 'Destination'} warehouse — select or deliberately refresh`}
                inputId={side === 'source' ? 'sourceWarehouse' : 'destinationWarehouse'}
                disabled={blocked}
                errors={errors(side === 'source' ? 'sourceWarehouse' : 'destinationWarehouse')}
                selection={
                  fields[(side + 'Label') as 'sourceLabel' | 'destinationLabel']
                    ? {
                        id: fields[(side + 'Label') as 'sourceLabel' | 'destinationLabel']!
                          .warehouseId,
                        label: fields[(side + 'Label') as 'sourceLabel' | 'destinationLabel']!.code,
                      }
                    : null
                }
                onPick={(r) => {
                  if (!('code' in r) || 'warehouseId' in r) return;
                  draft.edit((v) => ({
                    ...v,
                    [side]: { mode: 'select', warehouseId: r.id, expectedRevision: r.revision },
                    [side + 'Label']: { warehouseId: r.id, code: r.code, name: r.name },
                    lines:
                      side === 'source' && v.source?.warehouseId !== r.id
                        ? v.lines.map((l) => ({ ...l, allocations: [allocation()] }))
                        : v.lines,
                  }));
                }}
              />
            ))}
            <p>
              Changing source warehouse clears incompatible bin allocations. Choose every
              replacement explicitly.
            </p>
            <section id="transfer-lines" className="stack" tabIndex={-1}>
              <h2>Products and manual source allocations</h2>
              {fields.lines.map((l, index) => (
                <fieldset
                  key={key(l)}
                  className="grid gap-3 rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] p-4"
                >
                  <legend className="px-1 font-semibold">Product line {index + 1}</legend>
                  <MasterPicker
                    family="product"
                    label="Product — select or deliberately refresh"
                    inputId={`transfer-line-${key(l)}-product`}
                    disabled={blocked}
                    errors={errors(`lines.${index}.product`)}
                    selection={
                      l.snapshot
                        ? {
                            id: l.snapshot.productId,
                            label: `${l.snapshot.sku} — ${l.snapshot.name} (${l.snapshot.unit})`,
                          }
                        : null
                    }
                    onPick={(r) => {
                      if (!('sku' in r)) return;
                      editLine(index, (current) => ({
                        ...current,
                        ...(current.product?.productId === r.id
                          ? {}
                          : {
                              lineId: null,
                              clientKey: randomClientId(),
                              allocations: [allocation()],
                            }),
                        product: { mode: 'select', productId: r.id, expectedRevision: r.revision },
                        snapshot: { productId: r.id, sku: r.sku, name: r.name, unit: r.unit },
                      }));
                    }}
                  />
                  <QuantityField
                    id={`transfer-line-${key(l)}-quantity`}
                    label={`Full line quantity (${l.snapshot?.unit ?? 'whole units'})`}
                    value={l.quantity}
                    errors={errors(`lines.${index}.quantity`)}
                    onChange={(e) => editLine(index, (l) => ({ ...l, quantity: e.target.value }))}
                  />
                  <div id={`allocations-${key(l)}`} tabIndex={-1} className="stack">
                    {l.allocations.map((a, ai) => (
                      <div
                        key={key(a)}
                        className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] md:items-end"
                      >
                        <MasterPicker
                          family="bin"
                          label={`Source bin ${ai + 1}`}
                          inputId={`allocation-${key(a)}-bin`}
                          {...(fields.source ? { warehouseId: fields.source.warehouseId } : {})}
                          disabled={blocked || !fields.source}
                          errors={errors(`lines.${index}.sourceAllocations.${ai}.bin`)}
                          selection={
                            a.snapshot ? { id: a.snapshot.binId, label: a.snapshot.code } : null
                          }
                          onPick={(r) => {
                            if (!('warehouseId' in r)) return;
                            editLine(index, (l) => ({
                              ...l,
                              allocations: l.allocations.map((old, i) =>
                                i === ai
                                  ? {
                                      ...old,
                                      ...(old.bin?.binId === r.id
                                        ? {}
                                        : { allocationId: null, clientKey: randomClientId() }),
                                      bin: {
                                        mode: 'select',
                                        binId: r.id,
                                        expectedRevision: r.revision,
                                      },
                                      snapshot: {
                                        binId: r.id,
                                        warehouseId: r.warehouseId,
                                        code: r.code,
                                        name: r.name,
                                      },
                                    }
                                  : old,
                              ),
                            }));
                          }}
                        />
                        <QuantityField
                          id={`allocation-${key(a)}-quantity`}
                          label="Allocated quantity"
                          value={a.quantity}
                          errors={errors(`lines.${index}.sourceAllocations.${ai}.quantity`)}
                          onChange={(e) =>
                            editLine(index, (l) => ({
                              ...l,
                              allocations: l.allocations.map((a, i) =>
                                i === ai ? { ...a, quantity: e.target.value } : a,
                              ),
                            }))
                          }
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="compact"
                          disabled={l.allocations.length === 1}
                          onClick={() =>
                            editLine(index, (l) => ({
                              ...l,
                              allocations: l.allocations.filter((_, i) => i !== ai),
                            }))
                          }
                        >
                          Remove source allocation {ai + 1}
                        </Button>
                      </div>
                    ))}
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={fields.lines.flatMap((l) => l.allocations).length >= 200}
                    onClick={() =>
                      editLine(index, (l) => ({
                        ...l,
                        allocations: [...l.allocations, allocation()],
                      }))
                    }
                  >
                    <Plus className="size-4" aria-hidden />
                    Add source bin
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={fields.lines.length === 1}
                    onClick={() =>
                      draft.edit((v) => ({ ...v, lines: v.lines.filter((_, i) => i !== index) }))
                    }
                  >
                    Remove product line {index + 1}
                  </Button>
                </fieldset>
              ))}
            </section>
            <Button
              type="button"
              variant="secondary"
              disabled={
                fields.lines.length >= 100 ||
                fields.lines.flatMap((l) => l.allocations).length >= 200
              }
              onClick={() => draft.edit((v) => ({ ...v, lines: [...v.lines, line()] }))}
            >
              <Plus className="size-4" aria-hidden />
              Add product line
            </Button>
            <Button type="submit" busy={save.isPending}>
              {save.isPending ? 'Saving Draft…' : 'Save complete Draft'}
            </Button>
          </fieldset>
        </form>
      </div>
    </SectionCard>
  );
}
