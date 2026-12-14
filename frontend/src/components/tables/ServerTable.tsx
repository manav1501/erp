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
import {
  tableCellAlignClass,
  tableCellVariantClass,
  tableThClass,
} from './tableStyles';

export type ServerTableColumnMeta = {
  align?: 'left' | 'right' | 'center';
  variant?: 'text' | 'numeric' | 'mono';
};

type State = 'gated' | 'loading' | 'paused' | 'failed' | 'ready' | 'refreshing' | 'stale';
type Props<Row> = {
  caption: string;
  rows: Row[];
  columns: ColumnDef<Row, unknown>[];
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
  /** When true, empty copy distinguishes “no data” vs “no matches under filters”. */
  filtersActive?: boolean;
};

function metaOf(column: { columnDef: { meta?: unknown } }): ServerTableColumnMeta {
  const meta = column.columnDef.meta;
  if (meta && typeof meta === 'object') return meta as ServerTableColumnMeta;
  return {};
}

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
  filtersActive = false,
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

  const emptyTitle =
    totalRows === 0
      ? filtersActive
        ? 'No matching results.'
        : 'No records yet.'
      : 'This page has no results.';
  const emptyDescription =
    totalRows === 0 && filtersActive
      ? `No ${caption.toLowerCase()} match the applied filters.`
      : `No rows to show for ${caption.toLowerCase()}.`;

  const from = totalRows === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, totalRows);

  return (
    <section aria-labelledby={id} className={cn('grid gap-3', className)}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 id={id} className="text-[length:var(--sr-type-section-size)] font-semibold tracking-[var(--sr-tracking-heading)]">
          {caption}
        </h2>
        <p className="text-[length:var(--sr-type-caption-size)] text-[var(--sr-color-foreground-muted)] font-variant-numeric tabular-nums">
          {totalRows === 0 ? '0 results' : `Showing ${from}–${to} of ${totalRows}`}
        </p>
      </div>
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
                    const meta = metaOf(header.column);
                    return (
                      <th
                        key={header.id}
                        scope="col"
                        className={cn(tableThClass, tableCellAlignClass(meta.align))}
                        aria-sort={
                          sort === 'asc' ? 'ascending' : sort === 'desc' ? 'descending' : undefined
                        }
                      >
                        {header.isPlaceholder ? null : header.column.getCanSort() ? (
                          <button
                            type="button"
                            className={cn(
                              'inline-flex items-center gap-1.5 min-h-[var(--sr-control-compact-min-block)] rounded-[var(--sr-radius-sm)] px-1 -mx-1 hover:bg-[var(--sr-color-selection)] hover:text-[var(--sr-color-foreground)]',
                              meta.align === 'right' && 'ml-auto',
                            )}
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
                  className="group border-b border-[var(--sr-color-border-subtle)] last:border-0 transition-colors hover:bg-[var(--sr-color-selection)]/60 min-h-10"
                >
                  {entry.getVisibleCells().map((cell) => {
                    const meta = metaOf(cell.column);
                    return (
                      <td
                        key={cell.id}
                        className={cn(
                          'px-[var(--sr-table-cell-padding-inline)] py-[var(--sr-table-cell-padding-block)] align-middle',
                          tableCellAlignClass(meta.align),
                          tableCellVariantClass(meta.variant ?? 'text'),
                        )}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState title={emptyTitle} description={emptyDescription} />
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
