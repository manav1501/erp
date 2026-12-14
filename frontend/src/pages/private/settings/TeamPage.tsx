import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAccess } from '../../../app/providers/AccessContext';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useTeamApi } from '../../../lib/api/useTeamApi';
import type { TeamMember } from '../../../lib/api/teamApi';
import { RequestProblem } from '../../../lib/api/transport';
import { InlineNotice } from '../../../components/feedback/InlineNotice';
import { Button } from '../../../components/ui/button';
import { Checkbox } from '../../../components/ui/checkbox';
import { Label } from '../../../components/ui/label';
import { PageHeader } from '../../../components/ui/page-header';
import { SectionCard } from '../../../components/ui/card';
import { cn } from '../../../lib/utils';

function WarehouseAssignments({
  member,
  warehouseLabels,
  onSave,
  busy,
}: {
  member: TeamMember;
  warehouseLabels: Map<string, string>;
  onSave: (ids: string[]) => void;
  busy: boolean;
}) {
  const [selected, setSelected] = useState(() => new Set(member.assignedWarehouseIds));
  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const options = [...warehouseLabels.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  return (
    <div className="mt-3 grid gap-2 border-t border-[var(--sr-color-border-subtle)] pt-3">
      <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
        Assigned warehouses (warehouse-scoped roles only)
      </p>
      {options.length === 0 ? (
        <p className="text-[length:var(--sr-type-small-size)]">No warehouses available.</p>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {options.map(([id, label]) => (
            <li key={id} className="flex items-center gap-2">
              <Checkbox
                id={`${member.id}-${id}`}
                checked={selected.has(id)}
                onCheckedChange={() => toggle(id)}
                disabled={busy}
              />
              <Label htmlFor={`${member.id}-${id}`} className="font-normal">
                {label}
              </Label>
            </li>
          ))}
        </ul>
      )}
      <Button
        type="button"
        size="compact"
        className="w-fit"
        busy={busy}
        disabled={busy || options.length === 0}
        onClick={() => onSave([...selected])}
      >
        Save warehouse access
      </Button>
    </div>
  );
}

export function TeamPage() {
  const access = useAccess();
  const teamApi = useTeamApi();
  const catalogApi = useCatalogApi();
  const queryClient = useQueryClient();
  const canManage = access.me?.owner.permissions.capabilities.includes('manageTeam') ?? false;

  const teamQuery = useQuery({
    queryKey: ['team', access.epoch, access.me?.workspace.id],
    enabled: access.phase === 'private' && canManage,
    queryFn: ({ signal }) => teamApi.list(signal),
  });

  const warehousesQuery = useQuery({
    queryKey: ['warehouses', access.epoch, 'team-picker'],
    enabled: access.phase === 'private' && canManage,
    queryFn: ({ signal }) =>
      catalogApi
        .listWarehouses(new URLSearchParams({ status: 'active', pageSize: '100' }), signal)
        .then((r) => r.data),
  });

  const warehouseLabels = useMemo(() => {
    const map = new Map<string, string>();
    for (const row of warehousesQuery.data ?? []) {
      map.set(row.id, `${row.code} — ${row.name}`);
    }
    return map;
  }, [warehousesQuery.data]);

  const saveMutation = useMutation({
    mutationFn: async ({ userId, assignedWarehouseIds }: { userId: string; assignedWarehouseIds: string[] }) => {
      const token = await access.token();
      return teamApi.updateWarehouses(userId, { expectedRevision: '1', assignedWarehouseIds }, token);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['team', access.epoch] });
    },
  });

  const [error, setError] = useState('');

  if (!canManage) {
    return (
      <div className="stack sr-enter">
        <PageHeader title="Team" description="Workspace members and warehouse scope." />
        <InlineNotice tone="warning">
          Only the workspace owner can view and manage team membership.
        </InlineNotice>
      </div>
    );
  }

  return (
    <div className="stack sr-enter">
      <PageHeader
        title="Team"
        description="Portfolio demo members share one workspace. Assign warehouses for warehouse-scoped roles; credentials are not reset between sign-ins."
      />
      {teamQuery.isPending && <InlineNotice tone="info">Loading team…</InlineNotice>}
      {teamQuery.isError && (
        <InlineNotice tone="danger">
          {teamQuery.error instanceof RequestProblem
            ? teamQuery.error.problem.detail
            : 'Team list unavailable.'}
        </InlineNotice>
      )}
      {error && <InlineNotice tone="danger">{error}</InlineNotice>}
      {teamQuery.data && (
        <ul className="grid gap-4">
          {teamQuery.data.map((member) => {
            const scoped =
              member.role === 'warehouseManager' || member.role === 'warehouseOperator';
            return (
              <li key={member.id}>
                <SectionCard
                  title={member.name}
                  description={
                    <span>
                      {member.label} · {member.email}
                    </span>
                  }
                >
                  <p
                    className={cn(
                      'text-[length:var(--sr-type-small-size)]',
                      member.status === 'active'
                        ? 'text-[var(--sr-color-foreground-muted)]'
                        : 'text-[var(--sr-color-danger-foreground)]',
                    )}
                  >
                    Account {member.status}
                    {member.membershipStatus !== 'active' ? ` · membership ${member.membershipStatus}` : ''}
                  </p>
                  {scoped ? (
                    <WarehouseAssignments
                      key={member.id + member.assignedWarehouseIds.join(',')}
                      member={member}
                      warehouseLabels={warehouseLabels}
                      busy={saveMutation.isPending && saveMutation.variables?.userId === member.id}
                      onSave={(assignedWarehouseIds) => {
                        setError('');
                        saveMutation.mutate(
                          { userId: member.id, assignedWarehouseIds },
                          {
                            onError: (problem) => {
                              setError(
                                problem instanceof RequestProblem
                                  ? problem.problem.detail
                                  : 'Could not save warehouse assignments.',
                              );
                            },
                          },
                        );
                      }}
                    />
                  ) : (
                    <p className="mt-2 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
                      Full workspace access (not warehouse-scoped).
                    </p>
                  )}
                </SectionCard>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}