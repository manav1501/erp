import { useEffect, useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ProductCreateSchema, type Product } from '@stockroom/contracts';
import { useAccess } from '../../../app/providers/AccessContext';
import { FormErrorSummary, type FormIssue } from '../../../components/forms/FormErrors';
import { MoneyField, QuantityField, TextField } from '../../../components/forms/TextField';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';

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
    defaultPurchaseCostMinor: String(product.defaultPurchaseCostMinor),
    defaultSalesPriceMinor: String(product.defaultSalesPriceMinor),
  };
}

export function ProductFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { productId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const existing = useQuery({
    queryKey: ['product', access.epoch, productId],
    enabled: mode === 'edit' && Boolean(productId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getProduct(productId!, signal),
  });
  const [fields, setFields] = useState<Fields>(empty);
  const [baseline, setBaseline] = useState<Product | null>(null);
  const [issues, setIssues] = useState<FormIssue[]>([]);
  const [outcome, setOutcome] = useState<string | null>(null);

  useEffect(() => {
    if (mode === 'edit' && existing.data?.data) {
      setBaseline(existing.data.data);
      setFields(fieldsFrom(existing.data.data));
    }
  }, [mode, existing.data]);

  const save = useMutation({
    mutationFn: async () => {
      const token = await access.token();
      const currency = access.me!.workspace.currency;
      if (mode === 'create') {
        const body = ProductCreateSchema.parse({
          sku: fields.sku,
          name: fields.name,
          category: fields.category.trim() ? fields.category : null,
          unit: fields.unit,
          lowStockThreshold: fields.lowStockThreshold,
          defaultPurchaseCostMinor: fields.defaultPurchaseCostMinor,
          defaultSalesPriceMinor: fields.defaultSalesPriceMinor,
          currency,
        });
        return api.createProduct(body, token);
      }
      const moneyChanged =
        fields.defaultPurchaseCostMinor !== String(baseline!.defaultPurchaseCostMinor) ||
        fields.defaultSalesPriceMinor !== String(baseline!.defaultSalesPriceMinor);
      const body = {
        expectedRevision: baseline!.revision,
        name: fields.name,
        category: fields.category.trim() ? fields.category : null,
        ...(baseline!.unitLocked ? {} : { unit: fields.unit }),
        lowStockThreshold: fields.lowStockThreshold,
        ...(moneyChanged
          ? {
              defaultPurchaseCostMinor: fields.defaultPurchaseCostMinor,
              defaultSalesPriceMinor: fields.defaultSalesPriceMinor,
              currency,
            }
          : {}),
      };
      return api.patchProduct(productId!, body, token);
    },
    onSuccess: (result) => {
      setIssues([]);
      setOutcome(null);
      void queryClient.invalidateQueries({ queryKey: ['products'] });
      navigate(`/app/products/${result.data.id}`);
    },
    onError: (error) => {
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
        setOutcome('The save could not be confirmed. Inspect the product list by SKU before retrying.');
        return;
      }
      setOutcome(error instanceof Error ? error.message : 'Save failed.');
    },
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    save.mutate();
  }

  if (mode === 'edit' && existing.isPending) return <p role="status">Loading product…</p>;
  if (mode === 'edit' && existing.isError) return <p role="alert">Product could not be loaded.</p>;

  return (
    <section className="surface">
      <header className="page-header">
        <h1>{mode === 'create' ? 'New product' : `Edit ${baseline?.sku ?? 'product'}`}</h1>
        <Link to={mode === 'edit' ? `/app/products/${productId}` : '/app/products'}>Cancel</Link>
      </header>
      {outcome && <p role="alert">{outcome}</p>}
      <FormErrorSummary issues={issues} />
      <form onSubmit={submit}>
        <TextField
          label="SKU"
          value={fields.sku}
          disabled={mode === 'edit'}
          description={mode === 'create' ? 'Canonical uppercase code; permanent after create.' : 'SKU is immutable.'}
          onChange={(event) => setFields((value) => ({ ...value, sku: event.target.value }))}
          errors={issues.filter((issue) => issue.target === 'sku').map((issue) => issue.message)}
        />
        <TextField
          label="Name"
          value={fields.name}
          onChange={(event) => setFields((value) => ({ ...value, name: event.target.value }))}
          errors={issues.filter((issue) => issue.target === 'name').map((issue) => issue.message)}
        />
        <TextField
          label="Category"
          value={fields.category}
          onChange={(event) => setFields((value) => ({ ...value, category: event.target.value }))}
        />
        <TextField
          label="Unit"
          value={fields.unit}
          disabled={mode === 'edit' && baseline?.unitLocked === true}
          {...(mode === 'edit' && baseline?.unitLocked
            ? { description: 'Unit is locked after first operational use.' }
            : {})}
          onChange={(event) => setFields((value) => ({ ...value, unit: event.target.value }))}
        />
        <QuantityField
          label="Low-stock threshold"
          value={fields.lowStockThreshold}
          onChange={(event) =>
            setFields((value) => ({ ...value, lowStockThreshold: event.target.value }))
          }
        />
        <MoneyField
          label="Default purchase cost"
          currency={access.me!.workspace.currency}
          value={fields.defaultPurchaseCostMinor}
          onChange={(event) =>
            setFields((value) => ({ ...value, defaultPurchaseCostMinor: event.target.value }))
          }
        />
        <MoneyField
          label="Default sales price"
          currency={access.me!.workspace.currency}
          value={fields.defaultSalesPriceMinor}
          onChange={(event) =>
            setFields((value) => ({ ...value, defaultSalesPriceMinor: event.target.value }))
          }
        />
        <button type="submit" disabled={save.isPending}>
          {save.isPending ? 'Saving…' : 'Save product'}
        </button>
      </form>
    </section>
  );
}
