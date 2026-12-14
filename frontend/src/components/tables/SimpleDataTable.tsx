import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { tableThClass, tableTdClass, tableCellAlignClass, tableCellVariantClass } from './tableStyles';

export type SimpleColumn<Row> = {
  id: string;
  header: ReactNode;
  cell: (row: Row) => ReactNode;
  align?: 'left' | 'right' | 'center';
  variant?: 'text' | 'numeric' | 'mono';
};

type Props<Row> = {
  caption: string;
  rows: Row[];
  columns: ReadonlyArray<SimpleColumn<Row>>;
  rowId: (row: Row) => string;
  empty?: ReactNode;
  className?: string;
  footer?: ReactNode;
};

/** Nested/detail tables that share ServerTable chrome without server pagination. */
export function SimpleDataTable<Row>({
  caption,
  rows,
  columns,
  rowId,
  empty = 'No rows.',
  className,
  footer,
}: Props<Row>) {
  if (!rows.length) {
    return <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">{empty}</p>;
  }
  return (
    <div className={cn('grid gap-2', className)}>
      <div
        className="overflow-auto rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] shadow-[var(--sr-shadow-sm)]"
        role="region"
        aria-label={`${caption} table`}
        tabIndex={0}
      >
        <table className="sr-table w-full border-collapse text-[length:var(--sr-type-small-size)]">
          <caption className="sr-only">{caption}</caption>
          <thead className="sticky top-0 z-[1] bg-[var(--sr-color-surface-muted)]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.id}
                  scope="col"
                  className={cn(tableThClass, tableCellAlignClass(column.align))}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={rowId(row)}
                className="group border-b border-[var(--sr-color-border-subtle)] last:border-0 hover:bg-[var(--sr-color-selection)]/60"
              >
                {columns.map((column) => (
                  <td
                    key={column.id}
                    className={cn(
                      tableTdClass,
                      tableCellAlignClass(column.align),
                      tableCellVariantClass(column.variant ?? 'text'),
                    )}
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footer}
    </div>
  );
}
