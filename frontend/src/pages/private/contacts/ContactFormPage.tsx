import { useEffect, useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { TextField } from '../../../components/forms/TextField';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';

type Family = 'suppliers' | 'customers';
type Fields = {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
};

const empty: Fields = { businessName: '', contactName: '', email: '', phone: '' };

export function ContactFormPage({ family, mode }: { family: Family; mode: 'create' | 'edit' }) {
  const params = useParams();
  const id = family === 'suppliers' ? params.supplierId : params.customerId;
  const access = useAccess();
  const api = useCatalogApi();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [fields, setFields] = useState<Fields>(empty);
  const [revision, setRevision] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<string | null>(null);
  const label = family === 'suppliers' ? 'supplier' : 'customer';

  const existing = useQuery({
    queryKey: [family.slice(0, -1), access.epoch, id],
    enabled: mode === 'edit' && Boolean(id) && access.phase === 'private',
    queryFn: ({ signal }) =>
      family === 'suppliers' ? api.getSupplier(id!, signal) : api.getCustomer(id!, signal),
  });

  useEffect(() => {
    if (mode === 'edit' && existing.data?.data) {
      const row = existing.data.data;
      setRevision(row.revision);
      setFields({
        businessName: row.businessName,
        contactName: row.contactName ?? '',
        email: row.email ?? '',
        phone: row.phone ?? '',
      });
    }
  }, [mode, existing.data]);

  const save = useMutation({
    mutationFn: async () => {
      const token = await access.token();
      const nullable = (value: string) => (value.trim() ? value : null);
      if (mode === 'create') {
        const body =
          family === 'suppliers'
            ? {
                businessName: fields.businessName,
                contactName: nullable(fields.contactName),
                email: nullable(fields.email),
                phone: nullable(fields.phone),
                addresses: [],
                primaryAddressRef: null,
              }
            : {
                businessName: fields.businessName,
                contactName: nullable(fields.contactName),
                email: nullable(fields.email),
                phone: nullable(fields.phone),
                addresses: [],
                primaryAddressRef: null,
                defaultShippingAddressRef: null,
              };
        return family === 'suppliers'
          ? api.createSupplier(body, token)
          : api.createCustomer(body, token);
      }
      const body = {
        expectedRevision: revision!,
        businessName: fields.businessName,
        contactName: nullable(fields.contactName),
        email: nullable(fields.email),
        phone: nullable(fields.phone),
      };
      return family === 'suppliers'
        ? api.patchSupplier(id!, body, token)
        : api.patchCustomer(id!, body, token);
    },
    onSuccess: (result) => {
      void queryClient.invalidateQueries({ queryKey: [family] });
      navigate(`/app/${family}/${result.data.id}`);
    },
    onError: (error) => {
      if (error instanceof RequestProblem) setOutcome(error.problem.detail);
      else if (error instanceof DeliveryUnknown)
        setOutcome(
          'The save could not be confirmed. Inspect matching contacts before creating again.',
        );
      else setOutcome('Save failed.');
    },
  });

  if (mode === 'edit' && existing.isPending) return <p role="status">Loading {label}…</p>;
  if (mode === 'edit' && existing.isError) return <p role="alert">{label} could not be loaded.</p>;

  return (
    <section className="surface">
      <header className="page-header">
        <h1>
          {mode === 'create' ? `New ${label}` : `Edit ${fields.businessName || label}`}
        </h1>
        <Link to={mode === 'edit' ? `/app/${family}/${id}` : `/app/${family}`}>Cancel</Link>
      </header>
      {outcome && <p role="alert">{outcome}</p>}
      <form
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          save.mutate();
        }}
      >
        <TextField
          label="Business name"
          value={fields.businessName}
          required
          onChange={(event) => setFields((value) => ({ ...value, businessName: event.target.value }))}
        />
        <TextField
          label="Contact name"
          value={fields.contactName}
          onChange={(event) => setFields((value) => ({ ...value, contactName: event.target.value }))}
        />
        <TextField
          label="Email"
          value={fields.email}
          onChange={(event) => setFields((value) => ({ ...value, email: event.target.value }))}
        />
        <TextField
          label="Phone"
          value={fields.phone}
          onChange={(event) => setFields((value) => ({ ...value, phone: event.target.value }))}
        />
        <p>Addresses can be added after create from the detail/edit workflow.</p>
        <button type="submit" disabled={save.isPending}>
          {save.isPending ? 'Saving…' : `Save ${label}`}
        </button>
      </form>
    </section>
  );
}
