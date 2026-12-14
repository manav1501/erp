import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { MasterFormFeedback } from '../../../components/forms/MasterFormFeedback';
import { useFormIssues } from '../../../components/forms/useFormIssues';
import { WarehouseCreateSchema, WarehousePatchSchema, type Warehouse } from '@stockroom/contracts';
import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { TextField } from '../../../components/forms/TextField';
import { DeliveryUnknown, RequestProblem } from '../../../lib/api/catalogApi';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { PageHeader } from '../../../components/ui/page-header';
import { InlineNotice } from '../../../components/feedback/InlineNotice';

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

  if (mode === 'edit' && existing.isPending)
    return <InlineNotice tone="info">Loading warehouse…</InlineNotice>;
  if (mode === 'edit' && existing.isError)
    return <InlineNotice tone="danger">Warehouse could not be loaded.</InlineNotice>;

  return (
    <SectionCard>
      <div className="grid gap-4">
      <PageHeader
        title={mode === 'create' ? 'New warehouse' : `Edit ${code}`}
        actions={
          <Button
            asChild
            variant="outline"
            size="compact"
            className="no-underline hover:text-[var(--sr-color-foreground)]"
          >
            <Link to={mode === 'edit' ? `/app/warehouses/${warehouseId}` : '/app/warehouses'}>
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
      {issues.contextMessage && <InlineNotice tone="danger">{issues.contextMessage}</InlineNotice>}
      {issues.issues.length > 0 && (
        <InlineNotice tone="danger" role="alert">
          <ul className="list-disc ps-4">
            {issues.issues.map((issue, index) => (
              <li key={index}>
                {issue.path}: {issue.message}
              </li>
            ))}
          </ul>
        </InlineNotice>
      )}

      <form
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          save.mutate();
        }}
      >
        <fieldset
          className="m-0 grid min-w-0 gap-4 border-0 p-0"
          disabled={save.isPending || draft.baseline?.status === 'archived'}
        >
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
          <Button
            type="submit"
            busy={save.isPending}
            disabled={save.isPending || save.blocked || draft.baseline?.status === 'archived'}
          >
            {save.isPending ? 'Saving…' : 'Save warehouse'}
          </Button>
        </fieldset>
      </form>
      </div>
    </SectionCard>
  );
}
