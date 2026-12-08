import { useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { ReviewDialog } from '../../../components/ui/ReviewDialog';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';

type Family = 'suppliers' | 'customers';

export function ContactDetailPage({ family }: { family: Family }) {
  const params = useParams();
  const id = family === 'suppliers' ? params.supplierId : params.customerId;
  const access = useAccess();
  const api = useCatalogApi();
  const queryClient = useQueryClient();
  const archiveButton = useRef<HTMLButtonElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const label = family === 'suppliers' ? 'supplier' : 'customer';

  const detail = useQuery({
    queryKey: [label, access.epoch, id],
    enabled: Boolean(id) && access.phase === 'private',
    queryFn: ({ signal }) =>
      family === 'suppliers' ? api.getSupplier(id!, signal) : api.getCustomer(id!, signal),
  });
  const preview = useQuery({
    queryKey: [`${label}-archive-preview`, access.epoch, id],
    enabled: archiveOpen && Boolean(id),
    queryFn: ({ signal }) =>
      family === 'suppliers'
        ? api.supplierArchivePreview(id!, signal)
        : api.customerArchivePreview(id!, signal),
  });

  const archive = useMutation({
    mutationFn: async () => {
      const token = await access.token();
      const body = { expectedRevision: detail.data!.data.revision };
      return family === 'suppliers'
        ? api.archiveSupplier(id!, body, token)
        : api.archiveCustomer(id!, body, token);
    },
    onSuccess: () => {
      setArchiveOpen(false);
      void queryClient.invalidateQueries({ queryKey: [label, access.epoch, id] });
      void queryClient.invalidateQueries({ queryKey: [family] });
    },
    onError: (error) => {
      if (error instanceof RequestProblem) setMessage(error.problem.detail);
      else if (error instanceof DeliveryUnknown)
        setMessage('Archive could not be confirmed. Reload before retrying.');
      else setMessage('Archive failed.');
    },
  });

  if (detail.isPending) return <p role="status">Loading {label}…</p>;
  if (detail.isError || !detail.data) return <p role="alert">{label} could not be loaded.</p>;
  const row = detail.data.data;
  const blocked = preview.data?.data.eligible === false;

  return (
    <section className="surface">
      <header className="page-header">
        <h1>{row.businessName}</h1>
        <div className="actions">
          <Link to={`/app/${family}`}>Back</Link>
          {row.status === 'active' && <Link to={`/app/${family}/${row.id}/edit`}>Edit</Link>}
          {row.status === 'active' && (
            <button ref={archiveButton} type="button" onClick={() => setArchiveOpen(true)}>
              Archive
            </button>
          )}
        </div>
      </header>
      {message && <p role="alert">{message}</p>}
      <dl>
        <dt>Contact</dt>
        <dd>{row.contactName ?? '—'}</dd>
        <dt>Email</dt>
        <dd>{row.email ?? '—'}</dd>
        <dt>Phone</dt>
        <dd>{row.phone ?? '—'}</dd>
        <dt>Status</dt>
        <dd>{row.status}</dd>
        <dt>Addresses</dt>
        <dd>
          {row.addresses.length === 0
            ? 'None'
            : row.addresses.map((address) => (
                <div key={address.addressId}>
                  {address.label}: {address.line1}, {address.country}
                </div>
              ))}
        </dd>
      </dl>
      <ReviewDialog
        open={archiveOpen}
        title={`Archive ${row.businessName}?`}
        description="Archiving retains the address book and history. This cannot be undone here."
        returnFocus={() => archiveButton.current}
        onOpenChange={setArchiveOpen}
      >
        {preview.isPending && <p role="status">Checking archive eligibility…</p>}
        {preview.data && blocked && (
          <div role="alert">
            <p>This {label} cannot be archived yet.</p>
            <ul>
              {preview.data.data.blockers.map((group) => (
                <li key={group.category}>
                  {group.category}: {group.count}
                </li>
              ))}
            </ul>
          </div>
        )}
        <button type="button" onClick={() => setArchiveOpen(false)}>
          Cancel
        </button>
        <button
          type="button"
          disabled={archive.isPending || blocked || preview.isPending}
          onClick={() => archive.mutate()}
        >
          {archive.isPending ? 'Archiving…' : `Archive ${label}`}
        </button>
      </ReviewDialog>
    </section>
  );
}
