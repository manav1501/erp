import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CountCreateSchema,
  CountPatchSchema,
  type CountCreate,
  type StockCount,
} from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { usePostingOperations } from '../../../app/providers/postingContext';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { MasterFormFeedback } from '../../../components/forms/MasterFormFeedback';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { QuantityField, TextField } from '../../../components/forms/TextField';
import { FormErrorSummary } from '../../../components/forms/FormErrors';
import { useFormIssues } from '../../../components/forms/useFormIssues';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { countInvalidations } from '../../../features/counts/useCountRefresh';
import { countStatusLabel } from '../../../features/counts/CountFacts';
import { SectionCard } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { PageHeader } from '../../../components/ui/page-header';
import { StatusBadge } from '../../../components/ui/badge';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { ArrowLeft, Plus } from 'lucide-react';
import { randomClientId } from '../../../lib/utils';
type Fields = {
  warehouse: CountCreate['warehouse'] | null;
  warehouseLabel: string;
  bin: CountCreate['bin'] | null;
  binLabel: string;
  products: { key: string; select: CountCreate['products'][number] | null; label: string }[];
  entries: { lineId: string; counted: string }[];
  reason: string;
};
const newProduct = () => ({ key: randomClientId(), select: null, label: '' });
function fieldsOf(r: StockCount): Fields {
  return {
    warehouse: null,
    warehouseLabel: r.warehouse.code,
    bin: null,
    binLabel: r.bin.code,
    products: [],
    entries: r.lines.map((l) => ({
      lineId: l.lineId,
      counted: l.counted === null ? '' : String(l.counted),
    })),
    reason: r.reason ?? '',
  };
}
export function CountFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const posting = usePostingOperations();
  const { countId } = useParams(),
    access = useAccess(),
    api = useCatalogApi(),
    navigate = useNavigate(),
    issues = useFormIssues();
  const existing = useQuery({
    queryKey: ['count', access.epoch, countId],
    enabled: access.phase === 'private' && mode === 'edit',
    queryFn: ({ signal }) => api.getCount(countId!, signal),
  });
  const [empty] = useState<Fields>(() => ({
    warehouse: null,
    warehouseLabel: '',
    bin: null,
    binLabel: '',
    products: [newProduct()],
    entries: [],
    reason: '',
  }));
  const draft = useMasterDraft(existing.data?.data, empty, fieldsOf),
    fields = draft.fields,
    row = draft.baseline;
  const [message, setMessage] = useState<string | null>(null);
  const path = mode === 'create' ? '/app/counts' : `/app/counts/${countId}`;
  const save = useMasterMutation({
    key: mode === 'create' ? 'count:create:new' : `count:${countId}`,
    label: mode === 'create' ? 'Fixed count capture' : 'Count entry save',
    path,
    mutationFn: async () => {
      throw new Error('Prepare the count input first.');
    },
    invalidateKeys: countInvalidations,
    onSuccess: (r: Awaited<ReturnType<typeof api.createCount>>) => {
      draft.reset(r.data);
      draft.accepted();
      issues.clear();
      setMessage(null);
      if (mode === 'create') navigate(`/app/counts/${r.data.id}/edit`);
    },
    onError: (e) => {
      issues.capture(e);
      setMessage(e instanceof Error ? e.message : 'The save could not be confirmed.');
    },
  });
  const blocked =
    save.isPending ||
    save.blocked ||
    posting.entries.some(
      (e) => e.marker.sourceId === countId && ['submitting', 'unresolved'].includes(e.state),
    ) ||
    (mode === 'edit' && (!row || !['draft', 'reviewed'].includes(row.status)));
  const errors = (p: string) =>
    issues.issues.filter((i) => i.path === p || i.path.startsWith(p + '.')).map((i) => i.message);
  function submit(e: FormEvent) {
    e.preventDefault();
    if (blocked) return;
    issues.clear();
    setMessage(null);
    try {
      if (mode === 'create') {
        const body = structuredClone(
          CountCreateSchema.parse({
            warehouse: fields.warehouse,
            bin: fields.bin,
            products: fields.products.map((p) => p.select),
          }),
        );
        void save.mutate((token) => api.createCount(body, token));
      } else {
        const body = structuredClone(
          CountPatchSchema.parse({
            expectedRevision: row!.revision,
            entries: fields.entries.map((l) => ({
              lineId: l.lineId,
              counted: l.counted === '' ? null : l.counted,
            })),
            reason: fields.reason.trim() === '' ? null : fields.reason,
          }),
        );
        void save.mutate((token) => api.saveCount(countId!, body, token));
      }
    } catch (e) {
      issues.capture(e);
      setMessage('Check the selected scope, counted quantities and reason.');
    }
  }
  function target(path: string) {
    const parts = path.split('.');
    if (parts[0] === 'entries') return `counted-${fields.entries[Number(parts[1])]?.lineId}`;
    if (parts[0] === 'products') return `product-${fields.products[Number(parts[1])]?.key}`;
    return parts[0];
  }
  return (
    <SectionCard className="sr-enter">
      <div className="stack">
        <PageHeader
          title={
            <span className="inline-flex flex-wrap items-center gap-3">
              {mode === 'create'
                ? 'Capture a fixed bin count'
                : `Enter count ${row?.reference ?? ''}`}
              {row && <StatusBadge label={countStatusLabel(row.status)} />}
            </span>
          }
          description="Physically count every selected product. Prepared, unshipped goods remain assigned to their original bins: coordinate or restore handled goods before counting."
          actions={
            <Button asChild variant="outline" size="compact">
              <Link to={path}>
                <ArrowLeft className="size-4" aria-hidden />
                Back to {mode === 'create' ? 'counts' : 'count detail'}
              </Link>
            </Button>
          }
        />
        {mode === 'edit' && existing.isPending && (
          <InlineNotice role="status">Loading count…</InlineNotice>
        )}
        {existing.isError && (
          <InlineNotice tone="danger">
            {row ? 'Refresh failed; original values and edits are retained.' : 'Count unavailable.'}{' '}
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
        <MasterFormFeedback
          newer={draft.newer}
          reload={() => {
            if (existing.data) draft.reset(existing.data.data);
          }}
          blocked={save.blocked}
          inspect={() =>
            save.inspect(async () =>
              mode === 'edit'
                ? await api.getCount(countId!)
                : await api.listCounts(new URLSearchParams()),
            )
          }
          path={path}
        />
        {row && !['draft', 'reviewed'].includes(row.status) && (
          <InlineNotice tone="danger">
            This count is terminal and read only. <Link to={path}>View recorded history</Link>
          </InlineNotice>
        )}
        <form className="stack" onSubmit={submit}>
          <FormErrorSummary
            issues={issues.issues.map((i) => ({ message: i.message, target: target(i.path) }))}
          />
          {message && <InlineNotice tone="danger">{message}</InlineNotice>}
          {mode === 'create' ? (
            <>
              <p>
                Choose one active bin and 1–100 distinct products. Omitted products are outside this
                count. The scope cannot be changed after capture; cancel and create a new count if
                it is wrong.
              </p>
              <MasterPicker
                family="warehouse"
                label="Warehouse"
                inputId="warehouse"
                disabled={blocked}
                selection={
                  fields.warehouse
                    ? { id: fields.warehouse.warehouseId, label: fields.warehouseLabel }
                    : null
                }
                errors={errors('warehouse')}
                onPick={(r) =>
                  draft.edit((v) => ({
                    ...v,
                    warehouse: { mode: 'select', warehouseId: r.id, expectedRevision: r.revision },
                    warehouseLabel: 'code' in r ? r.code : r.id,
                    bin: null,
                    binLabel: '',
                  }))
                }
              />
              <MasterPicker
                key={fields.warehouse?.warehouseId ?? 'none'}
                family="bin"
                {...(fields.warehouse ? { warehouseId: fields.warehouse.warehouseId } : {})}
                label="Bin"
                inputId="bin"
                disabled={blocked || !fields.warehouse}
                selection={fields.bin ? { id: fields.bin.binId, label: fields.binLabel } : null}
                errors={errors('bin')}
                onPick={(r) =>
                  draft.edit((v) => ({
                    ...v,
                    bin: { mode: 'select', binId: r.id, expectedRevision: r.revision },
                    binLabel: 'code' in r ? r.code : r.id,
                  }))
                }
              />
              <fieldset id="products" disabled={blocked}>
                <legend>Fixed products</legend>
                {fields.products.map((p, i) => (
                  <div className="stack" key={p.key}>
                    <MasterPicker
                      family="product"
                      label={`Product ${i + 1}`}
                      inputId={`product-${p.key}`}
                      disabled={blocked}
                      selection={p.select ? { id: p.select.productId, label: p.label } : null}
                      errors={errors(`products.${i}`)}
                      onPick={(r) =>
                        draft.edit((v) => ({
                          ...v,
                          products: v.products.map((l, index) =>
                            index === i
                              ? {
                                  ...l,
                                  select: {
                                    mode: 'select',
                                    productId: r.id,
                                    expectedRevision: r.revision,
                                  },
                                  label: 'sku' in r ? `${r.sku} — ${r.name} (${r.unit})` : r.id,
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
                      disabled={fields.products.length === 1}
                      onClick={() =>
                        draft.edit((v) => ({
                          ...v,
                          products: v.products.filter((_, index) => index !== i),
                        }))
                      }
                    >
                      Remove product {i + 1}
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="secondary"
                  disabled={fields.products.length >= 100}
                  onClick={() =>
                    draft.edit((v) => ({ ...v, products: [...v.products, newProduct()] }))
                  }
                >
                  <Plus className="size-4" aria-hidden />
                  Add product
                </Button>
              </fieldset>
            </>
          ) : (
            row && (
              <>
                <p>
                  Recorded scope: {row.warehouse.code} / {row.bin.code}. Generation{' '}
                  {row.snapshotGeneration}, captured {row.capturedAt}. Blank is unentered; enter 0
                  only when physically observed.
                </p>
                {row.eligibility && !row.eligibility.fresh && (
                  <InlineNotice tone="danger">
                    Stock changed since capture. Your entries are retained. Use explicit whole
                    recount from detail, then physically count again.
                  </InlineNotice>
                )}
                {row.lines.map((l, i) => (
                  <div key={l.lineId}>
                    <p>
                      {l.product.sku} — {l.product.name}. Expected physical {l.snapshot.onHand};
                      captured reserved {l.snapshot.reserved} {l.product.unit}.
                    </p>
                    <QuantityField
                      id={`counted-${l.lineId}`}
                      label={`Counted ${l.product.sku} (${l.product.unit})`}
                      value={fields.entries[i]?.counted ?? ''}
                      disabled={blocked}
                      errors={errors(`entries.${i}.counted`)}
                      onChange={(e) =>
                        draft.edit((v) => ({
                          ...v,
                          entries: v.entries.map((entry, index) =>
                            index === i ? { ...entry, counted: e.target.value } : entry,
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
                <TextField
                  id="reason"
                  label="Adjustment reason"
                  description="Required for posting if any line changes, including mixed variances with a zero total."
                  value={fields.reason}
                  disabled={blocked}
                  errors={errors('reason')}
                  onChange={(e) => draft.edit((v) => ({ ...v, reason: e.target.value }))}
                />
                {row.status === 'reviewed' && (
                  <InlineNotice role="status">
                    Changing a quantity or reason clears review. Save and deliberately review the
                    saved values again.
                  </InlineNotice>
                )}
              </>
            )
          )}
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={blocked} busy={save.isPending}>
              {save.isPending
                ? 'Saving…'
                : mode === 'create'
                  ? 'Capture fixed scope'
                  : 'Save entries'}
            </Button>
            {mode === 'edit' && row && (
              <Button asChild variant="secondary">
                <Link to={`/app/counts/${row.id}/review`}>Review saved entries</Link>
              </Button>
            )}
          </div>
        </form>
      </div>
    </SectionCard>
  );
}
