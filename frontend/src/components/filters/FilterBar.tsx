import { Search, X } from 'lucide-react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select } from '../ui/select';
import { cn } from '../../lib/utils';

export type FilterSelect = {
  id: string;
  label: string;
  value: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  onChange: (value: string) => void;
};

type Props = {
  searchId?: string;
  searchLabel?: string;
  searchValue?: string;
  searchPlaceholder?: string;
  onSearchChange?: (value: string) => void;
  /** Prefer this when wiring useReadList().searchInput (composition-aware). */
  searchInputProps?: InputHTMLAttributes<HTMLInputElement>;
  filters?: ReadonlyArray<FilterSelect>;
  onClear?: () => void;
  clearDisabled?: boolean;
  actions?: ReactNode;
  className?: string;
};

export function FilterBar({
  searchId = 'filter-search',
  searchLabel = 'Search',
  searchValue,
  searchPlaceholder = 'Search…',
  onSearchChange,
  searchInputProps,
  filters = [],
  onClear,
  clearDisabled,
  actions,
  className,
}: Props) {
  const showSearch = typeof onSearchChange === 'function' || Boolean(searchInputProps);
  return (
    <div
      className={cn(
        'flex flex-wrap items-end gap-3 rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] p-[var(--sr-space-4)] shadow-[var(--sr-shadow-sm)]',
        className,
      )}
    >
      {showSearch && (
        <div className="grid min-w-[12rem] flex-1 gap-1">
          <Label
            htmlFor={searchId}
            className="text-[length:var(--sr-type-caption-size)] font-medium uppercase tracking-[var(--sr-tracking-caption)] text-[var(--sr-color-foreground-muted)]"
          >
            {searchLabel}
          </Label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-[var(--sr-color-foreground-muted)]"
              aria-hidden
            />
            <Input
              id={searchId}
              placeholder={searchPlaceholder}
              className="pl-8"
              {...(searchInputProps ?? {
                value: searchValue ?? '',
                onChange: (event) => onSearchChange?.(event.target.value),
              })}
            />
          </div>
        </div>
      )}
      {filters.map((filter) => (
        <div key={filter.id} className="grid min-w-[9rem] gap-1">
          <Label
            htmlFor={filter.id}
            className="text-[length:var(--sr-type-caption-size)] font-medium uppercase tracking-[var(--sr-tracking-caption)] text-[var(--sr-color-foreground-muted)]"
          >
            {filter.label}
          </Label>
          <Select
            id={filter.id}
            value={filter.value}
            onChange={(event) => filter.onChange(event.target.value)}
          >
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-2 pb-0.5">
        {onClear && (
          <Button
            type="button"
            variant="ghost"
            size="compact"
            disabled={clearDisabled}
            onClick={onClear}
          >
            <X className="size-3.5" aria-hidden />
            Clear filters
          </Button>
        )}
        {actions}
      </div>
    </div>
  );
}
