import { Filter, Search, X } from 'lucide-react';
import { useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { PopoverTrigger } from '../ui/popover';
import { cn } from '../../lib/utils';
import { FilterModal } from './FilterModal';

export type FilterChip = {
  id: string;
  label: string;
  onRemove?: () => void;
};

type Props = {
  searchId?: string;
  searchLabel?: string;
  searchValue?: string;
  searchPlaceholder?: string;
  onSearchChange?: (value: string) => void;
  /** Prefer this when wiring useReadList().searchInput (composition-aware). */
  searchInputProps?: InputHTMLAttributes<HTMLInputElement>;
  /** Non-search filter controls rendered inside the draft popup. */
  filterContent?: ReactNode;
  /** Count of applied non-search filters for the badge. */
  activeFilterCount?: number;
  /** Removable / display chips for currently applied filters. */
  chips?: ReadonlyArray<FilterChip>;
  filterTitle?: string;
  filterDescription?: string;
  filterModalSize?: 'sm' | 'md' | 'lg';
  onApplyFilters?: () => void;
  onClearFilters?: () => void;
  onOpenFilters?: () => void;
  clearDisabled?: boolean;
  actions?: ReactNode;
  className?: string;
  /** Hide the filter trigger when the page has no non-search filters. */
  showFilterButton?: boolean;
};

/**
 * List toolbar: search on the left (URL-live), filter icon opening a draft popup on the right.
 */
export function FilterBar({
  searchId = 'filter-search',
  searchLabel = 'Search',
  searchValue,
  searchPlaceholder = 'Search…',
  onSearchChange,
  searchInputProps,
  filterContent,
  activeFilterCount = 0,
  chips = [],
  filterTitle,
  filterDescription,
  filterModalSize = 'md',
  onApplyFilters,
  onClearFilters,
  onOpenFilters,
  clearDisabled,
  actions,
  className,
  showFilterButton = true,
}: Props) {
  const generatedId = useId();
  const [open, setOpen] = useState(false);
  const showSearch = typeof onSearchChange === 'function' || Boolean(searchInputProps);
  const canOpenFilters =
    showFilterButton && Boolean(filterContent) && typeof onApplyFilters === 'function';

  return (
    <div className={cn('grid gap-2', className)}>
      <div
        className={cn(
          'flex flex-wrap items-end gap-3 rounded-[var(--sr-radius-lg)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] p-[var(--sr-space-4)] shadow-[var(--sr-shadow-sm)]',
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
        <div className="flex flex-wrap items-center gap-2 pb-0.5">
          {canOpenFilters && (
            <FilterModal
              open={open}
              onOpenChange={(next) => {
                if (next) onOpenFilters?.();
                setOpen(next);
              }}
              {...(filterTitle ? { title: filterTitle } : {})}
              {...(filterDescription ? { description: filterDescription } : {})}
              size={filterModalSize}
              onApply={onApplyFilters!}
              onClear={() => {
                onClearFilters?.();
              }}
              trigger={
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="compact"
                    aria-haspopup="dialog"
                    aria-expanded={open}
                    aria-controls={`${generatedId}-filter-popup`}
                    id={`${generatedId}-filter-trigger`}
                  >
                    <Filter className="size-3.5" aria-hidden />
                    Filters
                    {activeFilterCount > 0 ? (
                      <Badge
                        tone="info"
                        icon={false}
                        className="ml-1 min-w-5 justify-center px-1.5 py-0"
                      >
                        {activeFilterCount}
                      </Badge>
                    ) : null}
                  </Button>
                </PopoverTrigger>
              }
            >
              <div id={`${generatedId}-filter-popup`}>{filterContent}</div>
            </FilterModal>
          )}
          {onClearFilters && (
            <Button
              type="button"
              variant="ghost"
              size="compact"
              disabled={clearDisabled ?? activeFilterCount === 0}
              onClick={onClearFilters}
            >
              <X className="size-3.5" aria-hidden />
              Clear filters
            </Button>
          )}
          {actions}
        </div>
      </div>

      {chips.length > 0 && (
        <div className="flex flex-wrap gap-2" aria-label="Applied filters">
          {chips.map((chip) => (
            <Badge key={chip.id} tone="neutral" className="gap-1.5">
              {chip.label}
              {chip.onRemove ? (
                <button
                  type="button"
                  className="inline-flex rounded-sm hover:bg-[var(--sr-color-selection)]"
                  aria-label={`Remove filter ${chip.label}`}
                  onClick={chip.onRemove}
                >
                  <X className="size-3" aria-hidden />
                </button>
              ) : null}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
