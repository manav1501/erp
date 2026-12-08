import { useEffect, useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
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
  const queryClient = useQueryClient();
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [revision, setRevision] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<string | null>(null);

  const existing = useQuery({
    queryKey: ['warehouse', access.epoch, warehouseId],
    enabled: mode === 'edit' && Boolean(warehouseId) && access.phase === 'private',
    queryFn: ({ signal }) => api.getWarehouse(warehouseId!, signal),
  });

  useEffect(() => {
    if (mode === 'edit' && existing.data?.data) {
      const row = existing.data.data;
      setCode(row.code);
      setName(row.name);
      setDescription(row.description ?? '');
      setRevision(row.revision);
    }
  }, [mode, existing.data]);

  const save = useMutation({
    mutationFn: async () => {
      const token = await access.token();
      if (mode === 'create') {
        return api.createWarehouse(
          {
            code,
            name,
            description: description.trim() ? description : null,
          },
          token,
        );
      }
      return api.patchWarehouse(
        warehouseId!,
        {
          expectedRevision: revision!,
          name,
          description: description.trim() ? description : null,
        },
        token,
      );
    },
    onSuccess: (result) => {
      void queryClient.invalidateQueries({ queryKey: ['warehouses'] });
      navigate(`/app/warehouses/${result.data.id}`);
    },
    onError: (error) => {
      if (error instanceof RequestProblem) setOutcome(error.problem.detail);
      else if (error instanceof DeliveryUnknown)
        setOutcome('The save could not be confirmed. Inspect warehouses by code before retrying.');
      else setOutcome('Save failed.');
    },
  });

  if (mode === 'edit' && existing.isPending) return <p role="status">Loading warehouse…</p>;
  if (mode === 'edit' && existing.isError) return <p role="alert">Warehouse could not be loaded.</p>;

  return (
    <section className="surface">
      <header className="page-header">
        <h1>{mode === 'create' ? 'New warehouse' : `Edit ${code}`}</h1>
        <Link to={mode === 'edit' ? `/app/warehouses/${warehouseId}` : '/app/warehouses'}>
          Cancel
        </Link>
      </header>
      {outcome && <p role="alert">{outcome}</p>}
      <form
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          save.mutate();
        }}
      >
        <TextField
          label="Code"
          value={code}
          disabled={mode === 'edit'}
          description={mode === 'create' ? 'Canonical uppercase code; permanent after create.' : 'Code is immutable.'}
          onChange={(event) => setCode(event.target.value)}
          required
        />
        <TextField
          label="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        <TextField
          label="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <button type="submit" disabled={save.isPending}>
          {save.isPending ? 'Saving…' : 'Save warehouse'}
        </button>
      </form>
    </section>
  );
}
