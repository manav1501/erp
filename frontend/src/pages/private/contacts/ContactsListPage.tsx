import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { ColumnDef, SortingState } from '@tanstack/react-table';
import type { ContactRow, CustomerContactRow } from '@stockroom/contracts';
import { Plus } from 'lucide-react';
import { useAccess } from '../../../app/providers/AccessContext';
import { ServerTable } from '../../../components/tables/ServerTable';
import { useCatalogApi } from '../../../lib/api/useCatalogApi';
import { useReadList } from '../../../lib/query/useReadList';
import { writeReadUrl } from '../../../lib/query/readUrl';
import { Button } from '../../../components/ui/button';
import { SectionCard } from '../../../components/ui/card';
import { StatusBadge } from '../../../components/ui/badge';
import { PageHeader } from '../../../components/ui/page-header';
import { Input } from '../../../components/ui/input';
import { Select } from '../../../components/ui/select';
import { Label } from '../../../components/ui/label';

const policy = {
  defaultSort: 'name',
  sorts: ['name', '-name'] as const,
  filters: {
    state: (value: string) => ['active', 'archived', 'all'].includes(value),
  },
};

type Family = 'suppliers' | 'customers';

function toApiParams(applied: NonNullable<ReturnType<typeof useReadList>['applied']>) {
  const params = writeReadUrl(
    { ...applied, sort: 'name' },
    { defaultSort: 'name', sorts: ['name'], filters: policy.filters },
  );
  if (applied.sort.startsWith('-')) params.set('order', 'desc');
  if (applied.filters.state && applied.filters.state !== 'active')
    params.set('state', applied.filters.state);
  return params;
}

export function ContactsListPage({ family }: { family: Family }) {
  const access = useAccess();
  const api = useCatalogApi();
  const list = useReadList(policy);
  const title = family === 'suppliers' ? 'Suppliers' : 'Customers';
  const query = useQuery({
    queryKey: [family, access.epoch, list.applied],
    enabled: access.phase === 'private' && list.applied !== null,
    queryFn: ({ signal }) =>
      family === 'suppliers'
        ? api.listSuppliers(toApiParams(list.applied!), signal)
        : api.listCustomers(toApiParams(list.applied!), signal),
  });

  const columns = useMemo<ColumnDef<ContactRow | CustomerContactRow>[]>(
    () => [
      {
        accessorKey: 'businessName',
        header: 'Business name',
        cell: ({ row }) => (
          <Link
            className="font-medium no-underline hover:underline"
            to={`/app/${family}/${row.original.id}`}
          >
            {row.original.businessName}
          </Link>
        ),
      },
      {
        accessorKey: 'contactName',
        header: 'Contact',
        cell: ({ getValue }) => (getValue() as string | null) ?? '—',
      },
      {
        accessorKey: 'email',
        header: 'Email',
        cell: ({ getValue }) => (getValue() as string | null) ?? '—',
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => <StatusBadge label={row.original.status} />,
      },
      { accessorKey: 'addressCount', header: 'Addresses' },
    ],
    [family],
  );

  const sorting: SortingState = list.applied
    ? [{ id: 'businessName', desc: list.applied.sort.startsWith('-') }]
    : [];

  return (
    <SectionCard className="sr-enter">
      <PageHeader
        title={title}
        description={`Search and manage ${title.toLowerCase()}.`}
        actions={
          <Button asChild>
            <Link to={`/app/${family}/new`}>
              <Plus className="size-4" aria-hidden />
              New {family === 'suppliers' ? 'supplier' : 'customer'}
            </Link>
          </Button>
        }
      />
      <div className="list-toolbar mb-4">
        <div className="grid gap-1.5 min-w-[12rem] flex-1">
          <Label htmlFor={`${family}-search`}>Search</Label>
          <Input
            id={`${family}-search`}
            aria-label={`Search ${title.toLowerCase()}`}
            {...list.searchInput}
          />
        </div>
        <div className="grid w-44 gap-1.5">
          <Label htmlFor={`${family}-status`}>Status</Label>
          <Select
            id={`${family}-status`}
            value={list.applied?.filters.state ?? 'active'}
            disabled={!list.applied}
            onChange={(event) =>
              list.apply({ filters: { ...list.applied!.filters, state: event.target.value } })
            }
          >
            <option value="active">Active</option>
            <option value="archived">Archived</option>
            <option value="all">All</option>
          </Select>
        </div>
      </div>
      <ServerTable
        caption={title}
        rows={(query.data?.data as (ContactRow | CustomerContactRow)[]) ?? []}
        columns={columns}
        rowId={(row) => row.id}
        state={
          !list.applied
            ? 'gated'
            : query.isPending
              ? 'loading'
              : query.isError
                ? 'failed'
                : query.isFetching
                  ? 'refreshing'
                  : 'ready'
        }
        page={list.applied?.page ?? 1}
        pageSize={list.applied?.pageSize ?? 25}
        totalRows={query.data?.meta.page?.totalRows ?? 0}
        sorting={sorting}
        onPage={(page, pageSize) => list.apply({ page, pageSize: pageSize as 25 | 50 | 100 })}
        onSort={(next) => {
          const sort = next[0];
          if (!sort) return;
          list.apply({ sort: sort.desc ? '-name' : 'name' });
        }}
        retry={() => void query.refetch()}
      />
    </SectionCard>
  );
}
