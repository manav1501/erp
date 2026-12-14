import { useMasterMutation } from '../../../app/providers/useMasterMutation';
import { useMasterDraft } from '../../../components/forms/useMasterDraft';
import { MasterFormFeedback } from '../../../components/forms/MasterFormFeedback';
import { useFormIssues } from '../../../components/forms/useFormIssues';
import { BinCreateSchema, BinPatchSchema, type Bin } from '@stockroom/contracts';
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

  if (mode === 'edit' && existing.isPending)
    return <InlineNotice tone="info">Loading bin…</InlineNotice>;
  if (mode === 'edit' && existing.isError)
    return <InlineNotice tone="danger">Bin could not be loaded.</InlineNotice>;

  return (
    <SectionCard>
      <div className="grid gap-4">
      <PageHeader
        title={mode === 'create' ? 'New bin' : `Edit ${code}`}
        actions={
          <Button
            asChild
            variant="outline"
            size="compact"
            className="no-underline hover:text-[var(--sr-color-foreground)]"
          >
            <Link
              to={
                mode === 'edit'
                  ? `/app/warehouses/${warehouseId}/bins/${binId}`
                  : `/app/warehouses/${warehouseId}`
              }
            >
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
      {parent.isPending && <InlineNotice tone="info">Checking warehouse…</InlineNotice>}
      {parent.isError && (
        <InlineNotice tone="danger">
          Warehouse could not be loaded.{' '}
          <Button type="button" variant="outline" size="compact" onClick={() => void parent.refetch()}>
            Retry warehouse
          </Button>
        </InlineNotice>
      )}
      {parent.data?.data.status === 'archived' && (
        <InlineNotice tone="danger">This warehouse is archived. Bins cannot be changed.</InlineNotice>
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
          <Button
            type="submit"
            busy={save.isPending}
            disabled={
              save.isPending ||
              save.blocked ||
              draft.baseline?.status === 'archived' ||
              parent.data?.data.status !== 'active'
            }
          >
            {save.isPending ? 'Saving…' : 'Save bin'}
          </Button>
        </fieldset>
      </form>
      </div>
    </SectionCard>
  );
}
