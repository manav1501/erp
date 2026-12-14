import { useMemo } from 'react';
import type { ChangeEvent } from 'react';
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
import { FilterBar } from '../../../components/filters/FilterBar';
import { useFilterDraft } from '../../../components/filters/useFilterDraft';
import { countFilters } from '../../../components/filters/filterCounts';
import { Label } from '../../../components/ui/label';
import { Select } from '../../../components/ui/select';

const policy = {
  defaultSort: 'name',
  sorts: ['name', '-name'] as const,
  filters: {
    state: (value: string) => ['active', 'archived', 'all'].includes(value),
  },
};

type Family = 'suppliers' | 'customers';

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'archived', label: 'Archived' },
  { value: 'all', label: 'All' },
] as const;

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
  const { draft, setDraft, resetFromApplied } = useFilterDraft(list.applied?.filters);
  const appliedFilters = list.applied?.filters;
  const activeFilterCount = countFilters(appliedFilters);
  const filtersActive = activeFilterCount > 0 || Boolean(list.applied?.search);
  const title = family === 'suppliers' ? 'Suppliers' : 'Customers';
  const draftFilters = draft ?? appliedFilters ?? {};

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
      {
        accessorKey: 'addressCount',
        header: 'Addresses',
        meta: { align: 'right', variant: 'numeric' },
      },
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
      <FilterBar
        className="mb-4"
        searchId={`${family}-search`}
        searchLabel="Search"
        searchValue={list.searchInput.value}
        searchPlaceholder={`Search ${title.toLowerCase()}`}
        onSearchChange={(value) =>
          list.searchInput.onChange({
            target: { value },
            nativeEvent: {},
          } as unknown as ChangeEvent<HTMLInputElement>)
        }
        filterContent={
          list.applied ? (
            <div className="grid gap-1.5">
              <Label htmlFor={`${family}-status`}>Status</Label>
              <Select
                id={`${family}-status`}
                value={draftFilters.state ?? 'active'}
                onChange={(event) =>
                  setDraft({ ...draftFilters, state: event.target.value })
                }
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </div>
          ) : null
        }
        activeFilterCount={activeFilterCount}
        onOpenFilters={resetFromApplied}
        onApplyFilters={() => {
          if (draft && list.applied) list.apply({ filters: draft });
        }}
        onClearFilters={list.clear}
        clearDisabled={activeFilterCount === 0}
      />
      <ServerTable
        caption={title}
        rows={(query.data?.data as (ContactRow | CustomerContactRow)[]) ?? []}
        columns={columns}
        rowId={(row) => row.id}
        filtersActive={filtersActive}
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