import { useRef, useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ZodError } from 'zod';
import {
  SOCreateSchema,
  SODraftReplaceSchema,
  type SO,
  type SODraftReplace,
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
import { ArrowDown, ArrowUp, Plus, RefreshCw } from 'lucide-react';
import { formatMoney, formatMoneyInput, parseMoney, parseQuantity } from '../../../lib/formatters';
import { Button } from '../../../components/ui/button';
import { PageHeader } from '../../../components/ui/page-header';
import { Select } from '../../../components/ui/select';
import { Label } from '../../../components/ui/label';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { StatusBadge } from '../../../components/ui/badge';
import { randomClientId } from '../../../lib/utils';

type Line = {
  lineId: string | null;
  clientKey: string | null;
  product: SODraftReplace['lines'][number]['product'] | null;
  snapshot: SO['lines'][number]['product'] | null;
  quantity: string;
  cost: string;
};
type Fields = {
  customer: SODraftReplace['customer'] | null;
  customerSnapshot: SO['customer'] | null;
  savedAddress: SO['shippingAddress'];
  addresses: Contact['addresses'];
  warehouse: SODraftReplace['warehouse'] | null;
  warehouseLabel: SO['warehouse'] | null;
  shipDate: string;
  currency: Currency;
  lines: Line[];
};
const newLine = (): Line => ({
  lineId: null,
  clientKey: randomClientId(),
  product: null,
  snapshot: null,
  quantity: '',
  cost: '',
});
function fieldsOf(order: SO): Fields {
  return {
    customer: { mode: 'retain', partyId: order.customer.partyId },
    customerSnapshot: order.customer,
    savedAddress: order.shippingAddress,
    addresses: [],
    warehouse: { mode: 'retain', warehouseId: order.warehouse.warehouseId },
    warehouseLabel: order.warehouse,
    shipDate: order.shipDate,
    currency: order.currency,
    lines: order.lines.map((line) => ({
      lineId: line.lineId,
      clientKey: null,
      product: { mode: 'retain', productId: line.product.productId },
      snapshot: line.product,
      quantity: String(line.quantity),
      cost: formatMoneyInput(line.unitPriceMinor, order.currency.minorUnit),
    })),
  };
}
const lineKey = (line: Line) => line.lineId ?? line.clientKey!;
export function SalesFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { salesOrderId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const navigate = useNavigate();
  const issues = useFormIssues();
  const existing = useQuery({
    queryKey: ['sales-order', access.epoch, salesOrderId],
    enabled: mode === 'edit' && access.phase === 'private',
    queryFn: ({ signal }) => api.getSalesOrder(salesOrderId!, signal),
  });
  const [empty] = useState<Fields>(() => ({
    customer: null,
    customerSnapshot: null,
    savedAddress: null,
    addresses: [],
    warehouse: null,
    warehouseLabel: null,
    shipDate: '',
    currency: access.me!.workspace.currency,
    lines: [newLine()],
  }));
  const draft = useMasterDraft(existing.data?.data, empty, fieldsOf);
  const fields = draft.fields;
  const selectedAddressId = fields.customer?.mode === 'select' ? fields.customer.addressId : null;
  const shipping =
    fields.customer?.mode === 'select'
      ? fields.addresses.find((a) => a.addressId === selectedAddressId)
      : fields.savedAddress;

  const [message, setMessage] = useState<string | null>(null);
  const customerPending = useRef(false);
  const [selectingCustomer, setSelectingCustomer] = useState(false);
  const path = mode === 'edit' ? `/app/sales-orders/${salesOrderId}` : '/app/sales-orders';
  const capture = (error: unknown) => {
    issues.capture(error);
    setMessage(
      error instanceof RequestProblem
        ? error.problem.detail
        : error instanceof ZodError
          ? 'Check the sales Draft fields.'
          : error instanceof Error
            ? error.message
            : 'The Draft save could not be confirmed.',
    );
  };
  const save = useMasterMutation({
    key: `sales-order:${mode}:${salesOrderId ?? 'new'}`,
    label: 'Sales Draft save',
    path,
    mutationFn: async () => {
      throw new Error('Prepare a complete reviewed Draft before saving.');
    },
    invalidateKeys: [
      'sales-orders',
      'sales-events',
      'sales-preview',
      'sales-order',
      'customer-sales-orders',
      'master-options',
      'products',
      'product',
      'workspace-settings',
      'customer-archive-preview',
      'warehouse-archive-preview',
      'product-archive-preview',
    ],
    onSuccess: (response: Awaited<ReturnType<typeof api.createSalesOrder>>) => {
      issues.clear();
      setMessage(null);
      draft.reset(response.data);
      draft.accepted();
      if (mode === 'create') navigate(`/app/sales-orders/${response.data.id}`);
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
            path: ['lines', index, 'unitPriceMinor'],
            message: 'Enter a valid unit price in the displayed currency.',
          },
        ]);
      return {
        lineId: line.lineId,
        clientKey: line.clientKey,
        product: line.product,
        quantity: line.quantity,
        unitPriceMinor: cost.value,
      };
    });
    const values = {
      customer: fields.customer,
      warehouse: fields.warehouse,
      shipDate: fields.shipDate,
      currency: fields.currency,
      lines,
    };
    return mode === 'create'
      ? SOCreateSchema.parse(values)
      : SODraftReplaceSchema.parse({ ...values, expectedRevision: draft.baseline!.revision });
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    if (customerPending.current) {
      setMessage('Wait for the selected customer and address choices to finish loading.');
      return;
    }
    issues.clear();
    setMessage(null);
    try {
      const input = structuredClone(body());
      // This command closure freezes the submitted values before CSRF/token work.
      void save.mutate((token) =>
        mode === 'create'
          ? api.createSalesOrder(input, token)
          : api.replaceSalesOrder(salesOrderId!, input, token),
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
      ? `sales-line-${lineKey(line)}-${parts[2] === 'unitPriceMinor' ? 'cost' : (parts[2] ?? 'product')}`
      : 'sales-lines';
  };
  if (mode === 'edit' && !draft.baseline && existing.isPending)
    return (
      <div className="stack sr-enter">
        <PageHeader title="Edit sales Draft" />
        <InlineNotice tone="info">Loading sales Draft…</InlineNotice>
      </div>
    );
  if (mode === 'edit' && !draft.baseline && existing.isError)
    return (
      <div className="stack sr-enter">
        <PageHeader title="Sales Draft unavailable" />
        <InlineNotice tone="danger">The order could not be loaded.</InlineNotice>
        <Button
          type="button"
          variant="outline"
          className="w-fit"
          onClick={() => {
            void existing.refetch();
          }}
        >
          <RefreshCw className="size-4" aria-hidden />
          Retry
        </Button>
      </div>
    );
  const readOnly = mode === 'edit' && draft.baseline?.status !== 'draft';
  let total = 0n;
  let validTotal = true;
  for (const line of fields.lines) {
    const quantity = parseQuantity(line.quantity);
    const cost = parseMoney(line.cost, fields.currency);
    if (quantity.kind !== 'value' || cost.kind !== 'value') validTotal = false;
    else total += BigInt(quantity.value) * BigInt(cost.value);
  }
  return (
    <div className="stack sr-enter">
      <PageHeader
        title={
          mode === 'create' ? (
            'New sales Draft'
          ) : (
            <span className="inline-flex flex-wrap items-center gap-2">
              Edit {draft.baseline?.reference ?? 'sales Draft'}
              {draft.baseline?.status && (
                <StatusBadge label={draft.baseline.status} className="capitalize" />
              )}
            </span>
          )
        }
        description="Saving planned work creates no reservations or physical stock. Selected snapshots and prices stay as reviewed until an explicit reselection."
        actions={
          <Button asChild variant="outline" size="compact">
            <Link to={path}>Back to sales {mode === 'edit' ? 'order' : 'orders'}</Link>
          </Button>
        }
      />
      {existing.isError && draft.baseline && (
        <InlineNotice tone="danger">
          Refresh failed; your original Draft and edits are retained.
        </InlineNotice>
      )}
      {readOnly && (
        <InlineNotice tone="warning" role="status">
          This order is {draft.baseline?.status}. Only Draft orders can be edited.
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
              ? api.getSalesOrder(salesOrderId!)
              : api.listSalesOrders(new URLSearchParams()),
          )
        }
      />
      <form onSubmit={submit}>
        <fieldset
          disabled={save.isPending || readOnly || save.blocked}
          className="m-0 grid min-w-0 gap-[var(--sr-space-4)] border-0 p-0"
        >
          <legend className="text-[length:var(--sr-type-section-size)] font-semibold">
            Sales Draft
          </legend>
          <MasterPicker
            family="customer"
            inputId="customer"
            label="Customer — select or deliberately refresh"
            onPendingChange={(pending) => {
              customerPending.current = pending;
              setSelectingCustomer(pending);
            }}
            disabled={save.isPending || readOnly}
            errors={issues.errors('customer')}
            selection={
              fields.customerSnapshot
                ? {
                    id: fields.customerSnapshot.partyId,
                    label: fields.customerSnapshot.businessName,
                  }
                : null
            }
            onPick={(record) => {
              if (!('businessName' in record)) return;
              draft.edit((current) => ({
                ...current,
                customer: {
                  mode: 'select',
                  partyId: record.id,
                  expectedRevision: record.revision,
                  addressId: null,
                },
                customerSnapshot: {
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
            <Label htmlFor="shipping-address">Shipping address (optional for Draft)</Label>
            <Select
              id="shipping-address"
              disabled={fields.customer?.mode !== 'select'}
              value={fields.customer?.mode === 'select' ? (fields.customer.addressId ?? '') : ''}
              onChange={(event) => {
                const addressId = event.target.value || null;
                draft.edit((current) =>
                  current.customer?.mode === 'select'
                    ? { ...current, customer: { ...current.customer, addressId } }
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
          <p>
            Reviewed shipping destination:{' '}
            {shipping
              ? [
                  shipping.recipient,
                  shipping.line1,
                  shipping.line2,
                  shipping.city,
                  shipping.region,
                  shipping.postalCode,
                  shipping.country,
                ]
                  .filter(Boolean)
                  .join(', ')
              : 'No destination selected. A complete saved destination is required before confirmation.'}
          </p>
          {fields.customer?.mode === 'retain' && (
            <p>
              Keeping the saved customer and{' '}
              {fields.savedAddress
                ? `address: ${fields.savedAddress.label}, ${fields.savedAddress.line1}`
                : 'no address'}
              . Reselect the customer to review current address choices.
            </p>
          )}
          <MasterPicker
            family="warehouse"
            inputId="warehouse"
            label="Fulfillment warehouse — select or deliberately refresh"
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
            id="shipDate"
            label="Ship date"
            value={fields.shipDate}
            onChange={(event) =>
              draft.edit((current) => ({ ...current, shipDate: event.target.value }))
            }
            errors={issues.errors('shipDate')}
          />
          <p>
            Reviewed currency: {fields.currency.code}. Later catalog defaults do not reprice saved
            or dirty lines.
          </p>
          <section id="sales-lines" tabIndex={-1} className="grid gap-3">
            <h2>Product lines</h2>
            {fields.lines.map((line, index) => (
              <fieldset
                key={lineKey(line)}
                className="grid gap-3 rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] p-4"
              >
                <legend className="px-1 font-semibold">Line {index + 1}</legend>
                <MasterPicker
                  family="product"
                  inputId={`sales-line-${lineKey(line)}-product`}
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
                              record.defaultSalesPriceMinor,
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
                  id={`sales-line-${lineKey(line)}-quantity`}
                  label={`Ordered whole ${line.snapshot?.unit ?? 'units'}`}
                  value={line.quantity}
                  onChange={(event) => updateLine(index, { quantity: event.target.value })}
                  errors={issues.errors(`lines.${index}.quantity`)}
                />
                <MoneyField
                  id={`sales-line-${lineKey(line)}-cost`}
                  label="Unit price"
                  currency={fields.currency}
                  value={line.cost}
                  onChange={(event) => updateLine(index, { cost: event.target.value })}
                  errors={issues.errors(`lines.${index}.unitPriceMinor`)}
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
                    variant="destructive"
                    size="compact"
                    onClick={() =>
                      draft.edit((current) => ({
                        ...current,
                        lines: current.lines.filter((_, number) => number !== index),
                      }))
                    }
                  >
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
          <p className="rounded-[var(--sr-radius-md)] bg-[var(--sr-color-surface-muted)] px-4 py-3 font-medium">
            Order amount:{' '}
            {validTotal && total <= 9_000_000_000_000n
              ? formatMoney(Number(total), fields.currency)
              : 'Complete valid quantities and prices within the supported money range.'}
          </p>
          <Button
            type="submit"
            disabled={selectingCustomer}
            busy={save.isPending}
            className="w-fit"
          >
            {save.isPending ? 'Saving Draft…' : 'Save valid Draft'}
          </Button>
        </fieldset>
      </form>
    </div>
  );
}
