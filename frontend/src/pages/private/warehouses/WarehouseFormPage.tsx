import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { MasterFormFeedback } from '../../../components/forms/MasterFormFeedback';
import { useFormIssues } from '../../../components/forms/useFormIssues';
import { WarehouseCreateSchema, WarehousePatchSchema, type Warehouse } from '@stockroom/contracts';
import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAccess } from '../../../app/providers/AccessContext';
import { TextField } from '../../../components/forms/TextField';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';

export function WarehouseFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { warehouseId } = useParams();
  const access = useAccess();
  const api = useCatalogApi();
  const navigate = useNavigate();
  const [outcome, setOutcome] = useState<string | null>(null);

  const existing = useQuery({
    queryKey: ['warehouse', access.epoch, warehouseId],
    enabled: mode === 'edit' && Boolean(warehouseId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getWarehouse(warehouseId!, signal),
  });

  const draft = useMasterDraft(
    existing.data?.data,
    { code: '', name: '', description: '' },
    (row: Warehouse) => ({
      code: row.code,
      name: row.name ?? '',
      description: row.description ?? '',
    }),
  );
  const { code, name, description } = draft.fields;
  const revision = draft.baseline?.revision;
  const issues = useFormIssues();
  const save = useMasterMutation({
    key: `warehouse:${mode}:${warehouseId ?? 'new'}`,
    label: 'Warehouse save',
    path:
      mode === 'edit'
        ? `/app/warehouses/${warehouseId}`
        : `/app/warehouses?q=${encodeURIComponent(code)}`,
    mutationFn: async (token) => {
      if (mode === 'create') {
        return api.createWarehouse(
          WarehouseCreateSchema.parse({
            code,
            name,
            description: description.trim() ? description : null,
          }),
          token,
        );
      }
      return api.patchWarehouse(
        warehouseId!,
        WarehousePatchSchema.parse({
          expectedRevision: revision!,
          name,
          description: description.trim() ? description : null,
        }),
        token,
      );
    },
    onSuccess: (result) => {
      draft.accepted();
      issues.clear();
      navigate(`/app/warehouses/${result.data.id}`);
    },
    onError: (error) => {
      issues.capture(error);
      if (error instanceof RequestProblem) setOutcome(error.problem.detail);
      else if (error instanceof DeliveryUnknown)
        setOutcome('The save could not be confirmed. Inspect warehouses by code before retrying.');
      else setOutcome('Save failed.');
    },
  });

  if (mode === 'edit' && existing.isPending) return <p role="status">Loading warehouse…</p>;
  if (mode === 'edit' && existing.isError)
    return <p role="alert">Warehouse could not be loaded.</p>;

  return (
    <section className="surface">
      <header className="page-header">
        <h1>{mode === 'create' ? 'New warehouse' : `Edit ${code}`}</h1>
        <Link to={mode === 'edit' ? `/app/warehouses/${warehouseId}` : '/app/warehouses'}>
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
        path={mode === 'edit' ? `/app/warehouses/${warehouseId}` : '/app/warehouses'}
        inspect={() =>
          save.inspect(() =>
            mode === 'edit'
              ? api.getWarehouse(warehouseId!)
              : api.listWarehouses(new URLSearchParams({ q: code, state: 'all' })),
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
                ? 'Canonical uppercase code; permanent after create.'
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
            required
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
            disabled={save.isPending || save.blocked || draft.baseline?.status === 'archived'}
          >
            {save.isPending ? 'Saving…' : 'Save warehouse'}
          </button>
        </fieldset>
      </form>
    </section>
  );
}
