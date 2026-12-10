export type ReadUrl = {
  page: number;
  pageSize: 25 | 50 | 100;
  search: string;
  sort: string;
  filters: Record<string, string>;
};
export type ReadRoutePolicy = {
  multiFilters?: readonly string[];
  defaultSort: string;
  sorts: readonly string[];
  filters: Record<string, (value: string) => boolean>;
};

export function readUrl(params: URLSearchParams, policy: ReadRoutePolicy): ReadUrl | null {
  const values = new Map<string, string>();
  const filters: Record<string, string> = {};
  for (const [key, value] of params) {
    if (policy.multiFilters?.includes(key)) {
      if (!policy.filters[key]?.(value) || filters[key]?.split(',').includes(value)) return null;
      filters[key] = filters[key] ? `${filters[key]},${value}` : value;
      continue;
    }
    if (values.has(key)) return null;
    values.set(key, value);
    if (['page', 'pageSize', 'q', 'sort'].includes(key)) continue;
    if (!Object.hasOwn(policy.filters, key) || !policy.filters[key]?.(value)) return null;
    filters[key] = value;
  }
  const number = values.get('page') ?? '1';
  if (!/^[1-9][0-9]*$/.test(number)) return null;
  const page = Number(number);
  if (!Number.isSafeInteger(page)) return null;
  const size = values.get('pageSize') ?? '25';
  const sizes = { '25': 25, '50': 50, '100': 100 } as const;
  if (!Object.hasOwn(sizes, size)) return null;
  const sort = values.get('sort') ?? policy.defaultSort;
  const search = values.get('q') ?? '';
  if (!policy.sorts.includes(sort) || [...search].length > 100 || /\p{Cc}/u.test(search))
    return null;
  return { page, pageSize: sizes[size as keyof typeof sizes], search, sort, filters };
}

export function writeReadUrl(value: ReadUrl, policy: ReadRoutePolicy): URLSearchParams {
  const params = new URLSearchParams();
  if (value.page !== 1) params.set('page', String(value.page));
  if (value.pageSize !== 25) params.set('pageSize', String(value.pageSize));
  if (value.search) params.set('q', value.search);
  if (value.sort !== policy.defaultSort) params.set('sort', value.sort);
  for (const key of Object.keys(value.filters).sort()) {
    const filter = value.filters[key];
    if (filter !== undefined) {
      if (policy.multiFilters?.includes(key))
        for (const entry of filter.split(',')) params.append(key, entry);
      else params.set(key, filter);
    }
  }
  return params;
}

/** Reset once for result changes; an explicit page-only move preserves the applied filters. */
export function updateReadUrl(
  applied: ReadUrl,
  change: Partial<ReadUrl>,
  policy: ReadRoutePolicy,
): URLSearchParams | null {
  const next = { ...applied, ...change };
  const oldKeys = Object.keys(applied.filters);
  const filtersChanged =
    oldKeys.length !== Object.keys(next.filters).length ||
    oldKeys.some((key) => applied.filters[key] !== next.filters[key]);
  if (
    filtersChanged ||
    next.search !== applied.search ||
    next.sort !== applied.sort ||
    next.pageSize !== applied.pageSize
  )
    next.page = 1;
  const candidate = writeReadUrl(next, policy);
  return readUrl(candidate, policy) ? candidate : null;
}
