import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { MasterFormFeedback } from '../../../components/forms/MasterFormFeedback';
import { useFormIssues } from '../../../components/forms/useFormIssues';
import { BinCreateSchema, BinPatchSchema, type Bin } from '@stockroom/contracts';
import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { TextField } from '../../../components/forms/TextField';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';

export function BinFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { warehouseId, binId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const navigate = useNavigate();
  const [outcome, setOutcome] = useState<string | null>(null);

  const existing = useQuery({
    queryKey: ['bin', access.epoch, warehouseId, binId],
    enabled: mode === 'edit' && Boolean(warehouseId && binId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getBin(warehouseId!, binId!, signal),
  });

  const draft = useMasterDraft(
    existing.data?.data,
    { code: '', name: '', description: '' },
    (row: Bin) => ({ code: row.code, name: row.name ?? '', description: row.description ?? '' }),
  );
  const { code, name, description } = draft.fields;
  const revision = draft.baseline?.revision;
  const issues = useFormIssues();
  const parent = useQuery({
    queryKey: ['warehouse', access.epoch, warehouseId],
    enabled: access.phase === 'private' && Boolean(warehouseId),
    queryFn: ({ signal }) => api.getWarehouse(warehouseId!, signal),
  });
  const save = useMasterMutation({
    key: `bin:${mode}:${binId ?? 'new'}:${warehouseId}`,
    label: 'Bin save',
    path:
      mode === 'edit'
        ? `/app/warehouses/${warehouseId}/bins/${binId}`
        : `/app/warehouses/${warehouseId}?q=${encodeURIComponent(code)}`,
    mutationFn: async (token) => {
      const nullable = (value: string) => (value.trim() ? value : null);
      if (mode === 'create') {
        return api.createBin(
          warehouseId!,
          BinCreateSchema.parse({ code, name: nullable(name), description: nullable(description) }),
          token,
        );
      }
      return api.patchBin(
        warehouseId!,
        binId!,
        BinPatchSchema.parse({
          expectedRevision: revision!,
          name: nullable(name),
          description: nullable(description),
        }),
        token,
      );
    },
    onSuccess: (result) => {
      draft.accepted();
      issues.clear();
      navigate(`/app/warehouses/${warehouseId}/bins/${result.data.id}`);
    },
    onError: (error) => {
      issues.capture(error);
      if (error instanceof RequestProblem) setOutcome(error.problem.detail);
      else if (error instanceof DeliveryUnknown)
        setOutcome('The save could not be confirmed. Inspect bins by code before retrying.');
      else setOutcome('Save failed.');
    },
  });

  if (mode === 'edit' && existing.isPending) return <p role="status">Loading bin…</p>;
  if (mode === 'edit' && existing.isError) return <p role="alert">Bin could not be loaded.</p>;

  return (
    <section className="surface">
      <header className="page-header">
        <h1>{mode === 'create' ? 'New bin' : `Edit ${code}`}</h1>
        <Link
          to={
            mode === 'edit'
              ? `/app/warehouses/${warehouseId}/bins/${binId}`
              : `/app/warehouses/${warehouseId}`
          }
        >
          Cancel
        </Link>
      </header>
      {draft.baseline?.status === 'archived' && (
        <p role="status">Archived records are read-only.</p>
      )}
      {outcome && <p role="alert">{outcome}</p>}
      <MasterFormFeedback
        newer={draft.newer}
        reload={() => {
          if (existing.data) draft.reset(existing.data.data);
        }}
        blocked={save.blocked}
        path={
          mode === 'edit'
            ? `/app/warehouses/${warehouseId}/bins/${binId}`
            : `/app/warehouses/${warehouseId}`
        }
        inspect={() =>
          save.inspect(() =>
            mode === 'edit'
              ? api.getBin(warehouseId!, binId!)
              : api.listBins(warehouseId!, new URLSearchParams({ q: code, state: 'all' })),
          )
        }
      />
      {issues.contextMessage && <p role="alert">{issues.contextMessage}</p>}
      {issues.issues.length > 0 && (
        <div role="alert">
          <ul>
            {issues.issues.map((issue, index) => (
              <li key={index}>
                {issue.path}: {issue.message}
              </li>
            ))}
          </ul>
        </div>
      )}
      {parent.isPending && <p role="status">Checking warehouse�</p>}
      {parent.isError && (
        <p role="alert">
          Warehouse could not be loaded.{' '}
          <button type="button" onClick={() => void parent.refetch()}>
            Retry warehouse
          </button>
        </p>
      )}
      {parent.data?.data.status === 'archived' && (
        <p role="alert">This warehouse is archived. Bins cannot be changed.</p>
      )}

      <form
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          save.mutate();
        }}
      >
        <fieldset disabled={save.isPending || draft.baseline?.status === 'archived'}>
          <TextField
            label="Code"
            value={code}
            errors={issues.errors('code')}
            disabled={mode === 'edit'}
            description={
              mode === 'create'
                ? 'Canonical uppercase code under this warehouse.'
                : 'Code is immutable.'
            }
            onChange={(event) => draft.edit((value) => ({ ...value, code: event.target.value }))}
            required
          />
          <TextField
            label="Name"
            value={name}
            errors={issues.errors('name')}
            onChange={(event) => draft.edit((value) => ({ ...value, name: event.target.value }))}
          />
          <TextField
            label="Description"
            value={description}
            errors={issues.errors('description')}
            onChange={(event) =>
              draft.edit((value) => ({ ...value, description: event.target.value }))
            }
          />
          <button
            type="submit"
            disabled={
              save.isPending ||
              save.blocked ||
              draft.baseline?.status === 'archived' ||
              parent.data?.data.status !== 'active'
            }
          >
            {save.isPending ? 'Saving…' : 'Save bin'}
          </button>
        </fieldset>
      </form>
    </section>
  );
}
