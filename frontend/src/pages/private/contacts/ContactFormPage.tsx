import { useEffect, useState, type FormEvent } from 'react';
import { CountryCodeSchema, type CountryCode } from '@stockroom/contracts';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { TextField } from '../../../components/forms/TextField';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';

type Family = 'suppliers' | 'customers';
const COUNTRY_CODES = CountryCodeSchema.options;
type Country = CountryCode;

type AddressDraft = {
  localId: string;
  addressId: string | null;
  clientKey: string | null;
  label: string;
  recipient: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  postalCode: string;
  country: Country;
};

type Fields = {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  addresses: AddressDraft[];
  primaryKey: string;
  shippingKey: string;
};

const empty: Fields = {
  businessName: '',
  contactName: '',
  email: '',
  phone: '',
  addresses: [],
  primaryKey: '',
  shippingKey: '',
};

function newClientKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().toLowerCase();
  }
  return '00000000-0000-4000-8000-000000000000'.replace(/0/g, () =>
    Math.floor(Math.random() * 16).toString(16),
  );
}

function refForKey(addresses: AddressDraft[], selectedKey: string) {
  if (!selectedKey) return null;
  const row = addresses.find((a) => a.localId === selectedKey);
  if (!row) return null;
  if (row.addressId) return { kind: 'existing' as const, addressId: row.addressId };
  return { kind: 'new' as const, clientKey: row.clientKey! };
}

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
      const addresses: AddressDraft[] = row.addresses.map((addr) => ({
        localId: addr.addressId,
        addressId: addr.addressId,
        clientKey: null,
        label: addr.label,
        recipient: addr.recipient ?? '',
        line1: addr.line1,
        line2: addr.line2 ?? '',
        city: addr.city ?? '',
        region: addr.region ?? '',
        postalCode: addr.postalCode ?? '',
        country: addr.country,
      }));
      setFields({
        businessName: row.businessName,
        contactName: row.contactName ?? '',
        email: row.email ?? '',
        phone: row.phone ?? '',
        addresses,
        primaryKey: row.primaryAddressId ?? '',
        shippingKey:
          'defaultShippingAddressId' in row && typeof row.defaultShippingAddressId === 'string'
            ? row.defaultShippingAddressId
            : '',
      });
    }
  }, [mode, existing.data]);

  const addAddress = () => {
    if (fields.addresses.length >= 10) return;
    const key = newClientKey();
    setFields((prev) => ({
      ...prev,
      addresses: [
        ...prev.addresses,
        {
          localId: key,
          addressId: null,
          clientKey: key,
          label: '',
          recipient: '',
          line1: '',
          line2: '',
          city: '',
          region: '',
          postalCode: '',
          country: 'IN',
        },
      ],
    }));
  };

  const removeAddress = (localId: string) => {
    setFields((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((a) => a.localId !== localId),
      primaryKey: prev.primaryKey === localId ? '' : prev.primaryKey,
      shippingKey: prev.shippingKey === localId ? '' : prev.shippingKey,
    }));
  };

  const updateAddress = (localId: string, patch: Partial<AddressDraft>) => {
    setFields((prev) => ({
      ...prev,
      addresses: prev.addresses.map((a) => (a.localId === localId ? { ...a, ...patch } : a)),
    }));
  };

  const save = useMutation({
    mutationFn: async () => {
      const token = await access.token();
      const nullable = (value: string) => (value.trim() ? value : null);
      const addresses = fields.addresses.map((addr) => ({
        ...(addr.addressId ? { addressId: addr.addressId } : { clientKey: addr.clientKey! }),
        label: addr.label,
        recipient: nullable(addr.recipient),
        line1: addr.line1,
        line2: nullable(addr.line2),
        city: nullable(addr.city),
        region: nullable(addr.region),
        postalCode: nullable(addr.postalCode),
        country: addr.country,
      }));
      const primaryAddressRef = refForKey(fields.addresses, fields.primaryKey);
      const defaultShippingAddressRef = refForKey(fields.addresses, fields.shippingKey);

      if (mode === 'create') {
        const body =
          family === 'suppliers'
            ? {
                businessName: fields.businessName,
                contactName: nullable(fields.contactName),
                email: nullable(fields.email),
                phone: nullable(fields.phone),
                addresses,
                primaryAddressRef,
              }
            : {
                businessName: fields.businessName,
                contactName: nullable(fields.contactName),
                email: nullable(fields.email),
                phone: nullable(fields.phone),
                addresses,
                primaryAddressRef,
                defaultShippingAddressRef,
              };
        return family === 'suppliers'
          ? api.createSupplier(body, token)
          : api.createCustomer(body, token);
      }
      const body =
        family === 'suppliers'
          ? {
              expectedRevision: revision!,
              businessName: fields.businessName,
              contactName: nullable(fields.contactName),
              email: nullable(fields.email),
              phone: nullable(fields.phone),
              addresses,
              primaryAddressRef,
            }
          : {
              expectedRevision: revision!,
              businessName: fields.businessName,
              contactName: nullable(fields.contactName),
              email: nullable(fields.email),
              phone: nullable(fields.phone),
              addresses,
              primaryAddressRef,
              defaultShippingAddressRef,
            };
      return family === 'suppliers'
        ? api.patchSupplier(id!, body, token)
        : api.patchCustomer(id!, body, token);
    },
    onSuccess: (result) => {
      void queryClient.invalidateQueries({ queryKey: [family] });
      void queryClient.invalidateQueries({ queryKey: [family.slice(0, -1), access.epoch, result.data.id] });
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

        <fieldset>
          <legend>Addresses ({fields.addresses.length} / 10)</legend>
          {fields.addresses.map((addr, index) => (
            <div key={addr.localId} className="surface" style={{ marginBottom: '1rem' }}>
              <div className="page-header">
                <strong>Address #{index + 1}</strong>
                <button type="button" onClick={() => removeAddress(addr.localId)}>
                  Remove address
                </button>
              </div>
              <TextField
                label="Address label"
                value={addr.label}
                required
                onChange={(e) => updateAddress(addr.localId, { label: e.target.value })}
              />
              <TextField
                label="Recipient"
                value={addr.recipient}
                onChange={(e) => updateAddress(addr.localId, { recipient: e.target.value })}
              />
              <TextField
                label="Address line 1"
                value={addr.line1}
                required
                onChange={(e) => updateAddress(addr.localId, { line1: e.target.value })}
              />
              <TextField
                label="Address line 2"
                value={addr.line2}
                onChange={(e) => updateAddress(addr.localId, { line2: e.target.value })}
              />
              <TextField
                label="City"
                value={addr.city}
                onChange={(e) => updateAddress(addr.localId, { city: e.target.value })}
              />
              <TextField
                label="Region / State"
                value={addr.region}
                onChange={(e) => updateAddress(addr.localId, { region: e.target.value })}
              />
              <TextField
                label="Postal code"
                value={addr.postalCode}
                onChange={(e) => updateAddress(addr.localId, { postalCode: e.target.value })}
              />
              <label>
                Country
                <select
                  value={addr.country}
                  onChange={(e) =>
                    updateAddress(addr.localId, { country: e.target.value as Country })
                  }
                >
                  {COUNTRY_CODES.map((code) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          ))}
          <button type="button" disabled={fields.addresses.length >= 10} onClick={addAddress}>
            Add address
          </button>

          {fields.addresses.length > 0 && (
            <div className="stack" style={{ marginTop: '0.75rem' }}>
              <label>
                Primary address
                <select
                  value={fields.primaryKey}
                  onChange={(e) => setFields((prev) => ({ ...prev, primaryKey: e.target.value }))}
                >
                  <option value="">None</option>
                  {fields.addresses.map((addr, i) => (
                    <option key={addr.localId} value={addr.localId}>
                      {addr.label || `Address #${i + 1}`}
                    </option>
                  ))}
                </select>
              </label>
              {family === 'customers' && (
                <label>
                  Default shipping address
                  <select
                    value={fields.shippingKey}
                    onChange={(e) =>
                      setFields((prev) => ({ ...prev, shippingKey: e.target.value }))
                    }
                  >
                    <option value="">None</option>
                    {fields.addresses.map((addr, i) => (
                      <option key={addr.localId} value={addr.localId}>
                        {addr.label || `Address #${i + 1}`}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          )}
        </fieldset>

        <button type="submit" disabled={save.isPending}>
          {save.isPending ? 'Saving…' : `Save ${label}`}
        </button>
      </form>
    </section>
  );
}
