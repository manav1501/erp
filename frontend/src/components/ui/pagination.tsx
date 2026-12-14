import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { Button } from './button';
import { Select } from './select';
import { cn } from '../../lib/utils';

type Props = {
  page: number;
  pageSize: number;
  totalRows: number;
  onPage: (page: number, pageSize: number) => void;
  pageSizeOptions?: number[];
  className?: string;
  label?: string;
};

function pageItems(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const items: Array<number | 'ellipsis'> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) items.push('ellipsis');
  for (let p = start; p <= end; p += 1) items.push(p);
  if (end < total - 1) items.push('ellipsis');
  items.push(total);
  return items;
}

export function Pagination({
  page,
  pageSize,
  totalRows,
  onPage,
  pageSizeOptions = [25, 50, 100],
  className,
  label = 'results',
}: Props) {
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize) || 1);
  const safePage = Math.min(Math.max(1, page), totalPages);
  const offset = (safePage - 1) * pageSize;
  const showingEnd = Math.min(offset + pageSize, totalRows);
  const items = pageItems(safePage, totalPages);

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-3 text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]',
        className,
      )}
    >
      <p role="status">
        {totalRows
          ? `Showing ${offset + 1}–${showingEnd} of ${totalRows} ${label}`
          : `No ${label}`}
      </p>
      <label className="inline-flex items-center gap-2">
        Rows
        <Select
          className="w-auto min-w-16 h-8 min-h-8 py-0 text-[length:var(--sr-type-small-size)]"
          value={pageSize}
          onChange={(event) => onPage(1, Number(event.target.value))}
          aria-label="Rows per page"
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </Select>
      </label>
      <div className="ml-auto flex flex-wrap items-center gap-1">
        <Button
          type="button"
          variant="outline"
          size="compact"
          disabled={safePage <= 1}
          aria-label="Previous page"
          onClick={() => onPage(safePage - 1, pageSize)}
        >
          <ChevronLeft className="size-3.5" aria-hidden />
        </Button>
        {items.map((item, index) =>
          item === 'ellipsis' ? (
            <span
              key={`e-${index}`}
              className="inline-flex size-8 items-center justify-center text-[var(--sr-color-foreground-muted)]"
              aria-hidden
            >
              <MoreHorizontal className="size-3.5" />
            </span>
          ) : (
            <Button
              key={item}
              type="button"
              variant={item === safePage ? 'default' : 'outline'}
              size="compact"
              className="min-w-8 px-2"
              aria-label={`Page ${item}`}
              aria-current={item === safePage ? 'page' : undefined}
              onClick={() => onPage(item, pageSize)}
            >
              {item}
            </Button>
          ),
        )}
        <Button
          type="button"
          variant="outline"
          size="compact"
          disabled={safePage >= totalPages}
          aria-label="Next page"
          onClick={() => onPage(safePage + 1, pageSize)}
        >
          <ChevronRight className="size-3.5" aria-hidden />
        </Button>
      </div>
    </div>
  );
}
