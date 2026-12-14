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
import { SectionCard } from '../../../components/ui/card';
type Fields = {
  warehouse: CountCreate['warehouse'] | null;
  warehouseLabel: string;
  bin: CountCreate['bin'] | null;
  binLabel: string;
  products: { key: string; select: CountCreate['products'][number] | null; label: string }[];
  entries: { lineId: string; counted: string }[];
  reason: string;
};
const newProduct = () => ({ key: crypto.randomUUID(), select: null, label: '' });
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
    <SectionCard className="sr-enter stack">
      <h1>
        {mode === 'create' ? 'Capture a fixed bin count' : `Enter count ${row?.reference ?? ''}`}
      </h1>
      <p>
        Physically count every selected product. Prepared, unshipped goods remain assigned to their
        original bins: coordinate or restore handled goods before counting.
      </p>
      {mode === 'edit' && existing.isPending && <p role="status">Loading count…</p>}
      {existing.isError && (
        <p role="alert">
          {row ? 'Refresh failed; original values and edits are retained.' : 'Count unavailable.'}
          <button
            onClick={() => {
              void existing.refetch();
            }}
          >
            Retry
          </button>
        </p>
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
        <p role="alert">
          This count is terminal and read only. <Link to={path}>View recorded history</Link>
        </p>
      )}
      <form className="stack" onSubmit={submit}>
        <FormErrorSummary
          issues={issues.issues.map((i) => ({ message: i.message, target: target(i.path) }))}
        />
        {message && <p role="alert">{message}</p>}
        {mode === 'create' ? (
          <>
            <p>
              Choose one active bin and 1–100 distinct products. Omitted products are outside this
              count. The scope cannot be changed after capture; cancel and create a new count if it
              is wrong.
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
                  <button
                    type="button"
                    disabled={fields.products.length === 1}
                    onClick={() =>
                      draft.edit((v) => ({
                        ...v,
                        products: v.products.filter((_, index) => index !== i),
                      }))
                    }
                  >
                    Remove product {i + 1}
                  </button>
                </div>
              ))}
              <button
                type="button"
                disabled={fields.products.length >= 100}
                onClick={() =>
                  draft.edit((v) => ({ ...v, products: [...v.products, newProduct()] }))
                }
              >
                Add product
              </button>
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
                <p role="alert">
                  Stock changed since capture. Your entries are retained. Use explicit whole recount
                  from detail, then physically count again.
                </p>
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
                <p>
                  Changing a quantity or reason clears review. Save and deliberately review the
                  saved values again.
                </p>
              )}
            </>
          )
        )}
        <button type="submit" disabled={blocked}>
          {save.isPending ? 'Saving…' : mode === 'create' ? 'Capture fixed scope' : 'Save entries'}
        </button>
        <Link to={path}>Back to {mode === 'create' ? 'counts' : 'count detail'}</Link>
        {mode === 'edit' && row && (
          <Link to={`/app/counts/${row.id}/review`}>Review saved entries</Link>
        )}
      </form>
    </SectionCard>
  );
}
