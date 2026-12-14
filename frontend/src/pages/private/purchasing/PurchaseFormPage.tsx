import { useRef, useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ZodError } from 'zod';
import {
  POCreateSchema,
  PODraftReplaceSchema,
  type PO,
  type PODraftReplace,
  type Contact,
  type Currency,
} from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { MasterFormFeedback } from '../../../components/forms/MasterFormFeedback';
import { MasterPicker } from '../../../components/forms/MasterPicker';
import { DateField, MoneyField, QuantityField } from '../../../components/forms/TextField';
import { FormErrorSummary } from '../../../components/forms/FormErrors';
import { useFormIssues } from '../../../components/forms/useFormIssues';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { RequestProblem } from '../../../lib/api/transport';
import { formatMoney, formatMoneyInput, parseMoney, parseQuantity } from '../../../lib/formatters';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { Label } from '../../../components/ui/label';
import { PageHeader } from '../../../components/ui/page-header';
import { Select } from '../../../components/ui/select';
import { purchaseStatusLabel } from '../../../features/purchasing/POFacts';
import { randomClientId } from '../../../lib/utils';

const linkOutline = 'no-underline hover:no-underline hover:text-[var(--sr-color-foreground)]';

type Line = {
  lineId: string | null;
  clientKey: string | null;
  product: PODraftReplace['lines'][number]['product'] | null;
  snapshot: PO['lines'][number]['product'] | null;
  ordered: string;
  cost: string;
};
type Fields = {
  supplier: PODraftReplace['supplier'] | null;
  supplierSnapshot: PO['supplier'] | null;
  savedAddress: PO['supplierAddress'];
  addresses: Contact['addresses'];
  warehouse: PODraftReplace['warehouse'] | null;
  warehouseLabel: PO['warehouse'] | null;
  expectedDate: string;
  currency: Currency;
  lines: Line[];
};
const newLine = (): Line => ({
  lineId: null,
  clientKey: randomClientId(),
  product: null,
  snapshot: null,
  ordered: '',
  cost: '',
});
function fieldsOf(order: PO): Fields {
  return {
    supplier: { mode: 'retain', partyId: order.supplier.partyId },
    supplierSnapshot: order.supplier,
    savedAddress: order.supplierAddress,
    addresses: [],
    warehouse: { mode: 'retain', warehouseId: order.warehouse.warehouseId },
    warehouseLabel: order.warehouse,
    expectedDate: order.expectedDate,
    currency: order.currency,
    lines: order.lines.map((line) => ({
      lineId: line.lineId,
      clientKey: null,
      product: { mode: 'retain', productId: line.product.productId },
      snapshot: line.product,
      ordered: String(line.ordered),
      cost: formatMoneyInput(line.unitCostMinor, order.currency.minorUnit),
    })),
  };
}
const lineKey = (line: Line) => line.lineId ?? line.clientKey!;
export function PurchaseFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { purchaseOrderId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const navigate = useNavigate();
  const issues = useFormIssues();
  const existing = useQuery({
    queryKey: ['purchase-order', access.epoch, purchaseOrderId],
    enabled: mode === 'edit' && access.phase === 'private',
    queryFn: ({ signal }) => api.getPurchaseOrder(purchaseOrderId!, signal),
  });
  const [empty] = useState<Fields>(() => ({
    supplier: null,
    supplierSnapshot: null,
    savedAddress: null,
    addresses: [],
    warehouse: null,
    warehouseLabel: null,
    expectedDate: '',
    currency: access.me!.workspace.currency,
    lines: [newLine()],
  }));
  const draft = useMasterDraft(existing.data?.data, empty, fieldsOf);
  const fields = draft.fields;
  const [message, setMessage] = useState<string | null>(null);
  const supplierPending = useRef(false);
  const [selectingSupplier, setSelectingSupplier] = useState(false);
  const path = mode === 'edit' ? `/app/purchase-orders/${purchaseOrderId}` : '/app/purchase-orders';
  const capture = (error: unknown) => {
    issues.capture(error);
    setMessage(
      error instanceof RequestProblem
        ? error.problem.detail
        : error instanceof ZodError
          ? 'Check the purchase Draft fields.'
          : error instanceof Error
            ? error.message
            : 'The Draft save could not be confirmed.',
    );
  };
  const save = useMasterMutation({
    key: `purchase-order:${mode}:${purchaseOrderId ?? 'new'}`,
    label: 'Purchase Draft save',
    path,
    mutationFn: async () => {
      throw new Error('Prepare a complete reviewed Draft before saving.');
    },
    invalidateKeys: [
      'purchase-orders',
      'purchase-order',
      'supplier-purchase-orders',
      'master-options',
      'products',
      'product',
      'workspace-settings',
      'supplier-archive-preview',
      'warehouse-archive-preview',
      'product-archive-preview',
    ],
    onSuccess: (response: Awaited<ReturnType<typeof api.createPurchaseOrder>>) => {
      issues.clear();
      setMessage(null);
      draft.reset(response.data);
      draft.accepted();
      if (mode === 'create') navigate(`/app/purchase-orders/${response.data.id}`);
    },
    onError: capture,
  });
  const updateLine = (index: number, update: Partial<Line>) =>
    draft.edit((current) => ({
      ...current,
      lines: current.lines.map((line, number) =>
        number === index ? { ...line, ...update } : line,
      ),
    }));
  function body() {
    const lines = fields.lines.map((line, index) => {
      const cost = parseMoney(line.cost, fields.currency);
      if (cost.kind !== 'value')
        throw new ZodError([
          {
            code: 'custom',
            path: ['lines', index, 'unitCostMinor'],
            message: 'Enter a valid unit cost in the displayed currency.',
          },
        ]);
      return {
        lineId: line.lineId,
        clientKey: line.clientKey,
        product: line.product,
        ordered: line.ordered,
        unitCostMinor: cost.value,
      };
    });
    const values = {
      supplier: fields.supplier,
      warehouse: fields.warehouse,
      expectedDate: fields.expectedDate,
      currency: fields.currency,
      lines,
    };
    return mode === 'create'
      ? POCreateSchema.parse(values)
      : PODraftReplaceSchema.parse({ ...values, expectedRevision: draft.baseline!.revision });
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    if (supplierPending.current) {
      setMessage('Wait for the selected supplier and address choices to finish loading.');
      return;
    }
    issues.clear();
    setMessage(null);
    try {
      const input = structuredClone(body());
      // This command closure freezes the submitted values before CSRF/token work.
      void save.mutate((token) =>
        mode === 'create'
          ? api.createPurchaseOrder(input, token)
          : api.replacePurchaseOrder(purchaseOrderId!, input, token),
      );
    } catch (error) {
      capture(error);
    }
  }
  const target = (path: string) => {
    const parts = path.split('.');
    if (parts[0] !== 'lines') return parts[0];
    const index = Number(parts[1]);
    const line = fields.lines[index];
    return line
      ? `purchase-line-${lineKey(line)}-${parts[2] === 'unitCostMinor' ? 'cost' : (parts[2] ?? 'product')}`
      : 'purchase-lines';
  };
  if (mode === 'edit' && !draft.baseline && existing.isPending)
    return <p role="status">Loading purchase Draft…</p>;
  if (mode === 'edit' && !draft.baseline && existing.isError)
    return (
      <SectionCard className="sr-enter">
        <PageHeader title="Purchase Draft unavailable" />
        <p role="alert">The order could not be loaded.</p>
        <Button
          type="button"
          onClick={() => {
            void existing.refetch();
          }}
        >
          Retry
        </Button>
      </SectionCard>
    );
  const readOnly = mode === 'edit' && draft.baseline?.status !== 'draft';
  let total = 0n;
  let validTotal = true;
  for (const line of fields.lines) {
    const quantity = parseQuantity(line.ordered);
    const cost = parseMoney(line.cost, fields.currency);
    if (quantity.kind !== 'value' || cost.kind !== 'value') validTotal = false;
    else total += BigInt(quantity.value) * BigInt(cost.value);
  }
  return (
    <SectionCard className="sr-enter">
      <div className="stack">
        <PageHeader
          title={
            mode === 'create'
              ? 'New purchase Draft'
              : `Edit ${draft.baseline?.reference ?? 'purchase Draft'}`
          }
          description="Saving planned work creates no incoming supply or physical stock. Selected snapshots and costs stay as reviewed until an explicit reselection."
          actions={
            <Button asChild variant="outline" size="compact" className={linkOutline}>
              <Link to={path}>Back to purchase {mode === 'edit' ? 'order' : 'orders'}</Link>
            </Button>
          }
        />
        {existing.isError && draft.baseline && (
          <InlineNotice tone="warning">
            Refresh failed; your original Draft and edits are retained.
          </InlineNotice>
        )}
        {readOnly && (
          <InlineNotice tone="info" role="status">
            This order is {purchaseStatusLabel(draft.baseline?.status ?? '')}. Only Draft orders can
            be edited.
          </InlineNotice>
        )}
        <FormErrorSummary
          {...(message ? { message } : {})}
          issues={issues.issues.map((issue) => ({
            target: target(issue.path),
            message: issue.message,
          }))}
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
                ? api.getPurchaseOrder(purchaseOrderId!)
                : api.listPurchaseOrders(new URLSearchParams()),
            )
          }
        />
        <form onSubmit={submit}>
          <fieldset disabled={save.isPending || readOnly || save.blocked} className="stack">
            <legend>Purchase Draft</legend>
            <MasterPicker
              family="supplier"
              inputId="supplier"
              label="Supplier — select or deliberately refresh"
              onPendingChange={(pending) => {
                supplierPending.current = pending;
                setSelectingSupplier(pending);
              }}
              disabled={save.isPending || readOnly}
              errors={issues.errors('supplier')}
              selection={
                fields.supplierSnapshot
                  ? {
                      id: fields.supplierSnapshot.partyId,
                      label: fields.supplierSnapshot.businessName,
                    }
                  : null
              }
              onPick={(record) => {
                if (!('businessName' in record)) return;
                draft.edit((current) => ({
                  ...current,
                  supplier: {
                    mode: 'select',
                    partyId: record.id,
                    expectedRevision: record.revision,
                    addressId: null,
                  },
                  supplierSnapshot: {
                    partyId: record.id,
                    businessName: record.businessName,
                    contactName: record.contactName,
                    email: record.email,
                    phone: record.phone,
                  },
                  savedAddress: null,
                  addresses: record.addresses,
                }));
              }}
            />
            <div className="grid max-w-xl gap-1.5">
              <Label htmlFor="supplier-address">Optional supplier address</Label>
              <Select
                id="supplier-address"
                disabled={fields.supplier?.mode !== 'select'}
                value={fields.supplier?.mode === 'select' ? (fields.supplier.addressId ?? '') : ''}
                onChange={(event) => {
                  const addressId = event.target.value || null;
                  draft.edit((current) =>
                    current.supplier?.mode === 'select'
                      ? { ...current, supplier: { ...current.supplier, addressId } }
                      : current,
                  );
                }}
              >
                <option value="">No address</option>
                {fields.addresses.map((address) => (
                  <option key={address.addressId} value={address.addressId}>
                    {address.label} — {address.line1}, {address.city}
                  </option>
                ))}
              </Select>
            </div>
            {fields.supplier?.mode === 'retain' && (
              <p>
                Keeping the saved supplier and{' '}
                {fields.savedAddress
                  ? `address: ${fields.savedAddress.label}, ${fields.savedAddress.line1}`
                  : 'no address'}
                . Reselect the supplier to review current address choices.
              </p>
            )}
            <MasterPicker
              family="warehouse"
              inputId="warehouse"
              label="Receiving warehouse — select or deliberately refresh"
              disabled={save.isPending || readOnly}
              errors={issues.errors('warehouse')}
              selection={
                fields.warehouseLabel
                  ? {
                      id: fields.warehouseLabel.warehouseId,
                      label: `${fields.warehouseLabel.code} — ${fields.warehouseLabel.name}`,
                    }
                  : null
              }
              onPick={(record) => {
                if (!('code' in record) || 'warehouseId' in record) return;
                draft.edit((current) => ({
                  ...current,
                  warehouse: {
                    mode: 'select',
                    warehouseId: record.id,
                    expectedRevision: record.revision,
                  },
                  warehouseLabel: { warehouseId: record.id, code: record.code, name: record.name },
                }));
              }}
            />
            <DateField
              id="expectedDate"
              label="Expected date"
              value={fields.expectedDate}
              onChange={(event) =>
                draft.edit((current) => ({ ...current, expectedDate: event.target.value }))
              }
              errors={issues.errors('expectedDate')}
            />
            <p>
              Reviewed currency: {fields.currency.code}. Later catalog defaults do not reprice saved
              or dirty lines.
            </p>
            <section id="purchase-lines" tabIndex={-1}>
              <h2>Product lines</h2>
              {fields.lines.map((line, index) => (
                <fieldset
                  key={lineKey(line)}
                  className="stack rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] shadow-[var(--sr-shadow-sm)] p-[var(--sr-space-4)]"
                >
                  <legend>Line {index + 1}</legend>
                  <MasterPicker
                    family="product"
                    inputId={`purchase-line-${lineKey(line)}-product`}
                    label="Product — select or deliberately refresh"
                    disabled={save.isPending || readOnly}
                    errors={issues.issues
                      .filter((issue) => issue.path.startsWith(`lines.${index}.product`))
                      .map((issue) => issue.message)}
                    selection={
                      line.snapshot
                        ? {
                            id: line.snapshot.productId,
                            label: `${line.snapshot.sku} — ${line.snapshot.name} (${line.snapshot.unit})`,
                          }
                        : null
                    }
                    onPick={(record) => {
                      if (!('sku' in record)) return;
                      const sameProduct = line.product?.productId === record.id;
                      updateLine(index, {
                        ...(sameProduct
                          ? {}
                          : {
                              lineId: null,
                              clientKey: randomClientId(),
                              cost: formatMoneyInput(
                                record.defaultPurchaseCostMinor,
                                record.currency.minorUnit,
                              ),
                            }),
                        product: {
                          mode: 'select',
                          productId: record.id,
                          expectedRevision: record.revision,
                        },
                        snapshot: {
                          productId: record.id,
                          sku: record.sku,
                          name: record.name,
                          unit: record.unit,
                        },
                      });
                    }}
                  />
                  <QuantityField
                    id={`purchase-line-${lineKey(line)}-ordered`}
                    label={`Ordered whole ${line.snapshot?.unit ?? 'units'}`}
                    value={line.ordered}
                    onChange={(event) => updateLine(index, { ordered: event.target.value })}
                    errors={issues.errors(`lines.${index}.ordered`)}
                  />
                  <MoneyField
                    id={`purchase-line-${lineKey(line)}-cost`}
                    label="Unit cost"
                    currency={fields.currency}
                    value={line.cost}
                    onChange={(event) => updateLine(index, { cost: event.target.value })}
                    errors={issues.errors(`lines.${index}.unitCostMinor`)}
                  />
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="compact"
                      disabled={index === 0}
                      onClick={() =>
                        draft.edit((current) => {
                          const lines = [...current.lines];
                          [lines[index - 1], lines[index]] = [lines[index]!, lines[index - 1]!];
                          return { ...current, lines };
                        })
                      }
                    >
                      <ArrowUp className="size-4" aria-hidden />
                      Move line up
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="compact"
                      disabled={index === fields.lines.length - 1}
                      onClick={() =>
                        draft.edit((current) => {
                          const lines = [...current.lines];
                          [lines[index], lines[index + 1]] = [lines[index + 1]!, lines[index]!];
                          return { ...current, lines };
                        })
                      }
                    >
                      <ArrowDown className="size-4" aria-hidden />
                      Move line down
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="compact"
                      onClick={() =>
                        draft.edit((current) => ({
                          ...current,
                          lines: current.lines.filter((_, number) => number !== index),
                        }))
                      }
                    >
                      <Trash2 className="size-4" aria-hidden />
                      Remove line
                    </Button>
                  </div>
                </fieldset>
              ))}
              <Button
                type="button"
                variant="secondary"
                disabled={fields.lines.length >= 100}
                onClick={() =>
                  draft.edit((current) => ({ ...current, lines: [...current.lines, newLine()] }))
                }
              >
                <Plus className="size-4" aria-hidden />
                Add product line
              </Button>
            </section>
            <p>
              Order amount:{' '}
              {validTotal && total <= 9_000_000_000_000n
                ? formatMoney(Number(total), fields.currency)
                : 'Complete valid quantities and costs within the supported money range.'}
            </p>
            <Button type="submit" disabled={selectingSupplier} busy={save.isPending}>
              {save.isPending ? 'Saving Draft…' : 'Save valid Draft'}
            </Button>
          </fieldset>
        </form>
      </div>
    </SectionCard>
  );
}
