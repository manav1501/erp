import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { MasterFormFeedback } from '../../../components/forms/MasterFormFeedback';
import { formatMoneyInput, parseMoney } from '../../../lib/formatters';
import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ProductCreateSchema, ProductPatchSchema, type Product } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { FormErrorSummary, type FormIssue } from '../../../components/forms/FormErrors';
import { MoneyField, QuantityField, TextField } from '../../../components/forms/TextField';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

type Fields = {
  sku: string;
  name: string;
  category: string;
  unit: string;
  lowStockThreshold: string;
  defaultPurchaseCostMinor: string;
  defaultSalesPriceMinor: string;
};

const empty: Fields = {
  sku: '',
  name: '',
  category: '',
  unit: '',
  lowStockThreshold: '0',
  defaultPurchaseCostMinor: '0',
  defaultSalesPriceMinor: '0',
};

function fieldsFrom(product: Product): Fields {
  return {
    sku: product.sku,
    name: product.name,
    category: product.category ?? '',
    unit: product.unit,
    lowStockThreshold: String(product.lowStockThreshold),
    defaultPurchaseCostMinor: formatMoneyInput(
      product.defaultPurchaseCostMinor,
      product.currency.minorUnit,
    ),
    defaultSalesPriceMinor: formatMoneyInput(
      product.defaultSalesPriceMinor,
      product.currency.minorUnit,
    ),
  };
}

export function ProductFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { productId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const navigate = useNavigate();
  const existing = useQuery({
    queryKey: ['product', access.epoch, productId],
    enabled: mode === 'edit' && Boolean(productId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getProduct(productId!, signal),
  });
  const draft = useMasterDraft(existing.data?.data, empty, fieldsFrom);
  const { fields, baseline } = draft;
  const setFields = draft.edit;
  const [issues, setIssues] = useState<FormIssue[]>([]);
  const [outcome, setOutcome] = useState<string | null>(null);

  const save = useMasterMutation({
    key: `product:${mode}:${productId ?? 'new'}`,
    label: 'Product save',
    path:
      mode === 'edit'
        ? `/app/products/${productId}`
        : `/app/products?q=${encodeURIComponent(fields.sku || fields.name)}`,
    mutationFn: async (token) => {
      const currency = baseline?.currency ?? access.me!.workspace.currency;
      const purchase = parseMoney(fields.defaultPurchaseCostMinor, currency);
      const sales = parseMoney(fields.defaultSalesPriceMinor, currency);
      if (purchase.kind !== 'value' || sales.kind !== 'value') {
        setIssues([
          ...(purchase.kind !== 'value'
            ? [
                {
                  target: 'defaultPurchaseCostMinor',
                  message: 'Enter a valid amount in the workspace currency.',
                },
              ]
            : []),
          ...(sales.kind !== 'value'
            ? [
                {
                  target: 'defaultSalesPriceMinor',
                  message: 'Enter a valid amount in the workspace currency.',
                },
              ]
            : []),
        ]);
        throw new Error('Check the default prices.');
      }
      if (mode === 'create') {
        const body = ProductCreateSchema.parse({
          sku: fields.sku,
          name: fields.name,
          category: fields.category.trim() ? fields.category : null,
          unit: fields.unit,
          lowStockThreshold: fields.lowStockThreshold,
          defaultPurchaseCostMinor: purchase.value,
          defaultSalesPriceMinor: sales.value,
          currency,
        });
        return api.createProduct(body, token);
      }
      const moneyChanged =
        purchase.value !== String(baseline!.defaultPurchaseCostMinor) ||
        sales.value !== String(baseline!.defaultSalesPriceMinor);
      const body = {
        expectedRevision: baseline!.revision,
        name: fields.name,
        category: fields.category.trim() ? fields.category : null,
        ...(baseline!.unitLocked ? {} : { unit: fields.unit }),
        lowStockThreshold: fields.lowStockThreshold,
        ...(moneyChanged
          ? {
              defaultPurchaseCostMinor: purchase.value,
              defaultSalesPriceMinor: sales.value,
              currency,
            }
          : {}),
      };
      return api.patchProduct(productId!, ProductPatchSchema.parse(body), token);
    },
    onSuccess: (result) => {
      draft.accepted();
      setIssues([]);
      setOutcome(null);
      navigate(`/app/products/${result.data.id}`);
    },
    onError: (error) => {
      if (error && typeof error === 'object' && 'issues' in error && Array.isArray(error.issues)) {
        setIssues(
          error.issues.map((issue: { path: PropertyKey[]; message: string }) => ({
            target: String(issue.path[0] ?? ''),
            message: issue.message,
          })),
        );
      }
      if (error instanceof RequestProblem) {
        setIssues(
          error.problem.errors.map((item) => ({
            target: item.path.split('/')[1],
            message: item.message,
          })),
        );
        setOutcome(error.problem.detail);
        return;
      }
      if (error instanceof DeliveryUnknown) {
        setOutcome(
          'The save could not be confirmed. Inspect the product list by SKU before retrying.',
        );
        return;
      }
      setOutcome(error instanceof Error ? error.message : 'Save failed.');
    },
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    save.mutate();
  }

  if (mode === 'edit' && existing.isPending)
    return <InlineNotice tone="info">Loading product…</InlineNotice>;
  if (mode === 'edit' && existing.isError)
    return <InlineNotice tone="danger">Product could not be loaded.</InlineNotice>;

  return (
    <SectionCard className="sr-enter">
      <PageHeader
        title={mode === 'create' ? 'New product' : `Edit ${baseline?.sku ?? 'product'}`}
        actions={
          <Button asChild variant="outline" size="compact">
            <Link to={mode === 'edit' ? `/app/products/${productId}` : '/app/products'}>
              <ArrowLeft className="size-4" aria-hidden />
              Cancel
            </Link>
          </Button>
        }
      />
      {draft.baseline?.status === 'archived' && (
        <InlineNotice tone="neutral">Archived records are read-only.</InlineNotice>
      )}
      {outcome && <InlineNotice tone="danger">{outcome}</InlineNotice>}
      <FormErrorSummary issues={issues} />
      <MasterFormFeedback
        newer={draft.newer}
        reload={() => {
          if (existing.data) draft.reset(existing.data.data);
        }}
        blocked={save.blocked}
        path={mode === 'edit' ? `/app/products/${productId}` : '/app/products'}
        inspect={() =>
          save.inspect(() =>
            mode === 'edit'
              ? api.getProduct(productId!)
              : api.listProducts(
                  new URLSearchParams({ q: fields.sku || fields.name, state: 'all' }),
                ),
          )
        }
      />
      <form onSubmit={submit}>
        <fieldset
          className="grid min-w-0 gap-[var(--sr-space-4)] border-0 p-0"
          disabled={save.isPending || baseline?.status === 'archived'}
        >
          <TextField
            label="SKU"
            id="sku"
            value={fields.sku}
            disabled={mode === 'edit'}
            description={
              mode === 'create'
                ? 'Canonical uppercase code; permanent after create.'
                : 'SKU is immutable.'
            }
            onChange={(event) => setFields((value) => ({ ...value, sku: event.target.value }))}
            errors={issues.filter((issue) => issue.target === 'sku').map((issue) => issue.message)}
          />
          <TextField
            label="Name"
            id="name"
            value={fields.name}
            onChange={(event) => setFields((value) => ({ ...value, name: event.target.value }))}
            errors={issues.filter((issue) => issue.target === 'name').map((issue) => issue.message)}
          />
          <TextField
            label="Category"
            id="category"
            value={fields.category}
            errors={issues
              .filter((issue) => issue.target === 'category')
              .map((issue) => issue.message)}
            onChange={(event) => setFields((value) => ({ ...value, category: event.target.value }))}
          />
          <TextField
            label="Unit"
            id="unit"
            value={fields.unit}
            errors={issues.filter((issue) => issue.target === 'unit').map((issue) => issue.message)}
            disabled={mode === 'edit' && baseline?.unitLocked === true}
            {...(mode === 'edit' && baseline?.unitLocked
              ? { description: 'Unit is locked after first operational use.' }
              : {})}
            onChange={(event) => setFields((value) => ({ ...value, unit: event.target.value }))}
          />
          <QuantityField
            label="Low-stock threshold"
            id="lowStockThreshold"
            value={fields.lowStockThreshold}
            errors={issues
              .filter((issue) => issue.target === 'lowStockThreshold')
              .map((issue) => issue.message)}
            onChange={(event) =>
              setFields((value) => ({ ...value, lowStockThreshold: event.target.value }))
            }
          />
          <MoneyField
            label="Default purchase cost"
            currency={baseline?.currency ?? access.me!.workspace.currency}
            id="defaultPurchaseCostMinor"
            value={fields.defaultPurchaseCostMinor}
            errors={issues
              .filter((issue) => issue.target === 'defaultPurchaseCostMinor')
              .map((issue) => issue.message)}
            onChange={(event) =>
              setFields((value) => ({ ...value, defaultPurchaseCostMinor: event.target.value }))
            }
          />
          <MoneyField
            label="Default sales price"
            currency={baseline?.currency ?? access.me!.workspace.currency}
            id="defaultSalesPriceMinor"
            value={fields.defaultSalesPriceMinor}
            errors={issues
              .filter((issue) => issue.target === 'defaultSalesPriceMinor')
              .map((issue) => issue.message)}
            onChange={(event) =>
              setFields((value) => ({ ...value, defaultSalesPriceMinor: event.target.value }))
            }
          />
          <Button
            type="submit"
            busy={save.isPending}
            disabled={save.isPending || save.blocked || baseline?.status === 'archived'}
          >
            {save.isPending ? 'Saving…' : 'Save product'}
          </Button>
        </fieldset>
      </form>
    </SectionCard>
  );
}
