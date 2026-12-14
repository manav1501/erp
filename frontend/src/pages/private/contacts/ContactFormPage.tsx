import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { MasterFormFeedback } from '../../../components/forms/MasterFormFeedback';
import { useFormIssues } from '../../../components/forms/useFormIssues';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { useState, type FormEvent } from 'react';
import {
  CountryCodeSchema,
  SupplierCreateSchema,
  SupplierPatchSchema,
  CustomerCreateSchema,
  CustomerPatchSchema,
  type Contact,
  type CustomerContact,
  type CountryCode,
} from '@stockroom/contracts';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { TextField } from '../../../components/forms/TextField';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, SectionCard } from '../../../components/ui/card';
import { Label } from '../../../components/ui/label';
import { PageHeader } from '../../../components/ui/page-header';
import { Select } from '../../../components/ui/select';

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
  const [outcome, setOutcome] = useState<string | null>(null);
  const label = family === 'suppliers' ? 'supplier' : 'customer';

  const existing = useQuery({
    queryKey: [family.slice(0, -1), access.epoch, id],
    enabled: mode === 'edit' && Boolean(id) && access.phase === 'private',
    queryFn: ({ signal }) =>
      family === 'suppliers' ? api.getSupplier(id!, signal) : api.getCustomer(id!, signal),
  });

  const draft = useMasterDraft(
    existing.data?.data,
    empty,
    (row: Contact | CustomerContact): Fields => {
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
      return {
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
      };
    },
  );
  const { fields } = draft;
  const setFields = draft.edit;
  const revision = draft.baseline?.revision;
  const issues = useFormIssues();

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

  const save = useMasterMutation({
    key: `${family}:${mode}:${id ?? 'new'}`,
    label: `${label} save`,
    path:
      mode === 'edit'
        ? `/app/${family}/${id}`
        : `/app/${family}?q=${encodeURIComponent(fields.businessName)}`,
    mutationFn: async (token) => {
      const nullable = (value: string) => (value.trim() ? value : null);
      const addresses = fields.addresses.map((addr) => ({
        addressId: addr.addressId,
        clientKey: addr.addressId ? null : addr.clientKey!,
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
          ? api.createSupplier(SupplierCreateSchema.parse(body), token)
          : api.createCustomer(CustomerCreateSchema.parse(body), token);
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
        ? api.patchSupplier(id!, SupplierPatchSchema.parse(body), token)
        : api.patchCustomer(id!, CustomerPatchSchema.parse(body), token);
    },
    onSuccess: (result) => {
      draft.accepted();
      issues.clear();
      navigate(`/app/${family}/${result.data.id}`);
    },
    onError: (error) => {
      issues.capture(error);
      if (error instanceof RequestProblem) setOutcome(error.problem.detail);
      else if (error instanceof DeliveryUnknown)
        setOutcome(
          'The save could not be confirmed. Inspect matching contacts before creating again.',
        );
      else setOutcome('Save failed.');
    },
  });

  if (mode === 'edit' && existing.isPending)
    return <InlineNotice tone="info">Loading {label}…</InlineNotice>;
  if (mode === 'edit' && existing.isError)
    return <InlineNotice tone="danger">{label} could not be loaded.</InlineNotice>;

  return (
    <div className="grid max-w-[var(--sr-layout-form-max)] gap-[var(--sr-space-4)]">
      <PageHeader
        title={mode === 'create' ? `New ${label}` : `Edit ${fields.businessName || label}`}
        actions={
          <Button variant="outline" size="compact" asChild>
            <Link to={mode === 'edit' ? `/app/${family}/${id}` : `/app/${family}`}>Cancel</Link>
          </Button>
        }
      />
      {draft.baseline?.status === 'archived' && (
        <InlineNotice tone="neutral">Archived records are read-only.</InlineNotice>
      )}
      {outcome && <InlineNotice tone="danger">{outcome}</InlineNotice>}
      <MasterFormFeedback
        newer={draft.newer}
        reload={() => {
          if (existing.data) draft.reset(existing.data.data);
        }}
        blocked={save.blocked}
        path={mode === 'edit' ? `/app/${family}/${id}` : `/app/${family}`}
        inspect={() =>
          save.inspect(() =>
            mode === 'edit'
              ? family === 'suppliers'
                ? api.getSupplier(id!)
                : api.getCustomer(id!)
              : family === 'suppliers'
                ? api.listSuppliers(new URLSearchParams({ q: fields.businessName, state: 'all' }))
                : api.listCustomers(new URLSearchParams({ q: fields.businessName, state: 'all' })),
          )
        }
      />
      {issues.contextMessage && (
        <InlineNotice tone="danger">{issues.contextMessage}</InlineNotice>
      )}
      {issues.issues.length > 0 && (
        <InlineNotice tone="danger">
          <ul className="list-disc pl-5">
            {issues.issues.map((issue, index) => (
              <li key={index}>
                {issue.path}: {issue.message}
              </li>
            ))}
          </ul>
        </InlineNotice>
      )}

      <SectionCard className="sr-enter" title={mode === 'create' ? 'Details' : 'Edit details'}>
        <form
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            save.mutate();
          }}
        >
          <fieldset
            className="grid min-w-0 gap-[var(--sr-space-4)] border-0 p-0"
            disabled={save.isPending || draft.baseline?.status === 'archived'}
          >
            <TextField
              label="Business name"
              value={fields.businessName}
              errors={issues.errors('businessName')}
              required
              onChange={(event) =>
                setFields((value) => ({ ...value, businessName: event.target.value }))
              }
            />
            <TextField
              label="Contact name"
              value={fields.contactName}
              errors={issues.errors('contactName')}
              onChange={(event) =>
                setFields((value) => ({ ...value, contactName: event.target.value }))
              }
            />
            <TextField
              label="Email"
              value={fields.email}
              errors={issues.errors('email')}
              onChange={(event) => setFields((value) => ({ ...value, email: event.target.value }))}
            />
            <TextField
              label="Phone"
              value={fields.phone}
              errors={issues.errors('phone')}
              onChange={(event) => setFields((value) => ({ ...value, phone: event.target.value }))}
            />

            <fieldset className="grid gap-[var(--sr-space-4)] border-0 p-0">
              <legend className="text-[length:var(--sr-type-section-size)] font-semibold tracking-[var(--sr-tracking-heading)]">
                Addresses ({fields.addresses.length} / 10)
              </legend>
              {fields.addresses.map((addr, index) => (
                <Card key={addr.localId} className="sr-enter">
                  <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-[length:var(--sr-type-body-size)]">
                      Address #{index + 1}
                    </CardTitle>
                    <Button
                      type="button"
                      variant="destructive"
                      size="compact"
                      onClick={() => removeAddress(addr.localId)}
                    >
                      Remove address
                    </Button>
                  </CardHeader>
                  <CardContent className="grid gap-[var(--sr-space-4)]">
                    <TextField
                      label="Address label"
                      value={addr.label}
                      errors={issues.errors(`addresses.${index}.label`)}
                      required
                      onChange={(e) => updateAddress(addr.localId, { label: e.target.value })}
                    />
                    <TextField
                      label="Recipient"
                      value={addr.recipient}
                      errors={issues.errors(`addresses.${index}.recipient`)}
                      onChange={(e) => updateAddress(addr.localId, { recipient: e.target.value })}
                    />
                    <TextField
                      label="Address line 1"
                      value={addr.line1}
                      errors={issues.errors(`addresses.${index}.line1`)}
                      required
                      onChange={(e) => updateAddress(addr.localId, { line1: e.target.value })}
                    />
                    <TextField
                      label="Address line 2"
                      value={addr.line2}
                      errors={issues.errors(`addresses.${index}.line2`)}
                      onChange={(e) => updateAddress(addr.localId, { line2: e.target.value })}
                    />
                    <TextField
                      label="City"
                      value={addr.city}
                      errors={issues.errors(`addresses.${index}.city`)}
                      onChange={(e) => updateAddress(addr.localId, { city: e.target.value })}
                    />
                    <TextField
                      label="Region / State"
                      value={addr.region}
                      errors={issues.errors(`addresses.${index}.region`)}
                      onChange={(e) => updateAddress(addr.localId, { region: e.target.value })}
                    />
                    <TextField
                      label="Postal code"
                      value={addr.postalCode}
                      errors={issues.errors(`addresses.${index}.postalCode`)}
                      onChange={(e) => updateAddress(addr.localId, { postalCode: e.target.value })}
                    />
                    <div className="grid gap-1.5">
                      <Label htmlFor={`country-${addr.localId}`}>Country</Label>
                      <Select
                        id={`country-${addr.localId}`}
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
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              ))}
              <div>
                <Button
                  type="button"
                  variant="outline"
                  disabled={fields.addresses.length >= 10}
                  onClick={addAddress}
                >
                  <Plus className="size-[var(--sr-icon-sm)]" aria-hidden />
                  Add address
                </Button>
              </div>

              {fields.addresses.length > 0 && (
                <div className="grid gap-[var(--sr-space-4)] sm:grid-cols-2">
                  <div className="grid gap-1.5">
                    <Label htmlFor="primary-address">Primary address</Label>
                    <Select
                      id="primary-address"
                      value={fields.primaryKey}
                      onChange={(e) =>
                        setFields((prev) => ({ ...prev, primaryKey: e.target.value }))
                      }
                    >
                      <option value="">None</option>
                      {fields.addresses.map((addr, i) => (
                        <option key={addr.localId} value={addr.localId}>
                          {addr.label || `Address #${i + 1}`}
                        </option>
                      ))}
                    </Select>
                  </div>
                  {family === 'customers' && (
                    <div className="grid gap-1.5">
                      <Label htmlFor="default-shipping">Default shipping address</Label>
                      <Select
                        id="default-shipping"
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
                      </Select>
                    </div>
                  )}
                </div>
              )}
            </fieldset>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="submit"
                busy={save.isPending}
                disabled={save.isPending || save.blocked || draft.baseline?.status === 'archived'}
              >
                {save.isPending ? 'Saving…' : `Save ${label}`}
              </Button>
            </div>
          </fieldset>
        </form>
      </SectionCard>
    </div>
  );
}
