import { useId } from 'react';
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type PaginationState,
  type SortingState,
  type Updater,
} from '@tanstack/react-table';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { Button } from '../ui/button';
import { Skeleton } from '../ui/skeleton';
import { Pagination } from '../ui/pagination';
import { EmptyState } from '../feedback/EmptyState';
import { ErrorPanel } from '../feedback/ErrorPanel';
import { InlineNotice } from '../feedback/InlineNotice';
import { cn } from '../../lib/utils';

type State = 'gated' | 'loading' | 'paused' | 'failed' | 'ready' | 'refreshing' | 'stale';
type Props<Row> = {
  caption: string;
  rows: Row[];
  columns: ColumnDef<Row>[];
  rowId: (row: Row) => string;
  state: State;
  page: number;
  pageSize: number;
  totalRows: number;
  sorting: SortingState;
  onPage: (page: number, size: number) => void;
  onSort: (sorting: SortingState) => void;
  retry?: () => void;
  className?: string;
};

export function ServerTable<Row>({
  caption,
  rows,
  columns,
  rowId,
  state,
  page,
  pageSize,
  totalRows,
  sorting,
  onPage,
  onSort,
  retry,
  className,
}: Props<Row>) {
  const id = useId();
  const pagination = { pageIndex: page - 1, pageSize };
  function changePage(update: Updater<PaginationState>) {
    const next = typeof update === 'function' ? update(pagination) : update;
    onPage(next.pageSize === pagination.pageSize ? next.pageIndex + 1 : 1, next.pageSize);
  }
  // TanStack Table owns the view projection. The server supplies the authorized page.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: rows,
    columns,
    getRowId: rowId,
    getCoreRowModel: getCoreRowModel(),
    rowCount: totalRows,
    state: { pagination, sorting },
    manualSorting: true,
    manualPagination: true,
    onPaginationChange: changePage,
    onSortingChange: (update) => onSort(typeof update === 'function' ? update(sorting) : update),
  });

  if (state === 'gated') {
    return (
      <InlineNotice tone="info">Resolve workspace access to view {caption}.</InlineNotice>
    );
  }
  if (state === 'loading') {
    return (
      <div className="grid gap-2" role="status" aria-label={`Loading ${caption}`}>
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-3/4" />
      </div>
    );
  }
  if (state === 'paused') {
    return <InlineNotice tone="warning">Reconnect to view {caption}.</InlineNotice>;
  }
  if (state === 'failed') {
    return (
      <ErrorPanel
        title={`${caption} could not be loaded.`}
        {...(retry ? { onRetry: retry } : {})}
        retryLabel="Retry"
      />
    );
  }

  return (
    <section aria-labelledby={id} className={cn('grid gap-3', className)}>
      <h2 id={id} className="sr-only">
        {caption}
      </h2>
      {state === 'refreshing' && <InlineNotice tone="info">Refreshing results…</InlineNotice>}
      {state === 'stale' && (
        <InlineNotice tone="warning">
          Showing saved results. Refresh failed.{' '}
          {retry && (
            <Button type="button" variant="outline" size="compact" onClick={retry}>
              Retry
            </Button>
          )}
        </InlineNotice>
      )}
      {rows.length ? (
        <div
          className="overflow-auto rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] shadow-[var(--sr-shadow-sm)]"
          role="region"
          aria-label={caption + ' table'}
          tabIndex={0}
        >
          <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
            <caption className="sr-only">{caption}</caption>
            <thead className="sticky top-0 z-[1] bg-[var(--sr-color-surface-muted)]">
              {table.getHeaderGroups().map((group) => (
                <tr key={group.id}>
                  {group.headers.map((header) => {
                    const sort = header.column.getIsSorted();
                    return (
                      <th
                        key={header.id}
                        scope="col"
                        className="border-b border-[var(--sr-color-border-subtle)] px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] text-left text-[length:var(--sr-type-caption-size)] font-medium uppercase tracking-[var(--sr-tracking-caption)] text-[var(--sr-color-foreground-muted)]"
                        aria-sort={
                          sort === 'asc' ? 'ascending' : sort === 'desc' ? 'descending' : undefined
                        }
                      >
                        {header.isPlaceholder ? null : header.column.getCanSort() ? (
                          <button
                            type="button"
                            className="inline-flex items-center gap-1.5 min-h-[var(--sr-control-compact-min-block)] rounded-[var(--sr-radius-sm)] px-1 -mx-1 hover:bg-[var(--sr-color-selection)] hover:text-[var(--sr-color-foreground)]"
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            {sort === 'asc' ? (
                              <ArrowUp className="size-3.5" aria-hidden />
                            ) : sort === 'desc' ? (
                              <ArrowDown className="size-3.5" aria-hidden />
                            ) : (
                              <ArrowUpDown className="size-3.5 opacity-40" aria-hidden />
                            )}
                          </button>
                        ) : (
                          flexRender(header.column.columnDef.header, header.getContext())
                        )}
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((entry) => (
                <tr
                  key={entry.id}
                  className="border-b border-[var(--sr-color-border-subtle)] last:border-0 transition-colors hover:bg-[var(--sr-color-selection)]/60 min-h-10"
                >
                  {entry.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] align-middle font-variant-numeric tabular-nums"
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          title={totalRows === 0 ? 'No matching results.' : 'This page has no results.'}
          description={`No rows to show for ${caption.toLowerCase()}.`}
        />
      )}
      <Pagination
        page={page}
        pageSize={pageSize}
        totalRows={totalRows}
        onPage={onPage}
        label={caption.toLowerCase()}
      />
    </section>
  );
}
