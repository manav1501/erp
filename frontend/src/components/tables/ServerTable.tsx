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
}: Props<Row>) {
  const id = useId();
  const pagination = { pageIndex: page - 1, pageSize };
  const offset = pagination.pageIndex * pageSize;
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

  if (state === 'gated') return <p role="status">Resolve workspace access to view {caption}.</p>;
  if (state === 'loading') return <p role="status">Loading {caption}…</p>;
  if (state === 'paused') return <p role="status">Reconnect to view {caption}.</p>;
  if (state === 'failed')
    return (
      <div role="alert">
        <p>{caption} could not be loaded.</p>
        {retry && (
          <button type="button" onClick={retry}>
            Retry
          </button>
        )}
      </div>
    );

  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{caption}</h2>
      {state === 'refreshing' && <p role="status">Refreshing results…</p>}
      {state === 'stale' && (
        <p role="status">
          Showing saved results. Refresh failed.{' '}
          {retry && (
            <button type="button" onClick={retry}>
              Retry
            </button>
          )}
        </p>
      )}
      {rows.length ? (
        <div className="overflow-auto" role="region" aria-label={caption + ' table'} tabIndex={0}>
          <table>
            <caption className="sr-only">{caption}</caption>
            <thead>
              {table.getHeaderGroups().map((group) => (
                <tr key={group.id}>
                  {group.headers.map((header) => {
                    const sort = header.column.getIsSorted();
                    return (
                      <th
                        key={header.id}
                        scope="col"
                        aria-sort={
                          sort === 'asc' ? 'ascending' : sort === 'desc' ? 'descending' : undefined
                        }
                      >
                        {header.isPlaceholder ? null : header.column.getCanSort() ? (
                          <button type="button" onClick={header.column.getToggleSortingHandler()}>
                            {flexRender(header.column.columnDef.header, header.getContext())}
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
                <tr key={entry.id}>
                  {entry.getVisibleCells().map((cell) => (
                    <td key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p role="status">
          {totalRows === 0 ? 'No matching results.' : 'This page has no results.'}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <p role="status">
          {rows.length
            ? `Showing ${offset + 1}–${offset + rows.length} of ${totalRows}`
            : `Page ${page}`}
        </p>
        <p>{totalRows} matching results</p>
        <label>
          Rows per page{' '}
          <select
            value={pageSize}
            onChange={(event) => table.setPageSize(Number(event.target.value))}
          >
            {[25, 50, 100].map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          disabled={!table.getCanPreviousPage()}
          onClick={() => table.previousPage()}
        >
          Previous page
        </button>
        <button type="button" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>
          Next page
        </button>
      </div>
    </section>
  );
}
