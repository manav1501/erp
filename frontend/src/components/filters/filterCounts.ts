/** Count applied non-search filters that differ from documented defaults. */
export function countFilters(
  filters: Record<string, string> | undefined,
  defaults: Record<string, string> = { state: 'active' },
): number {
  if (!filters) return 0;
  let count = 0;
  for (const [key, value] of Object.entries(filters)) {
    if (!value) continue;
    if ((defaults[key] ?? '') === value) continue;
    count++;
  }
  return count;
}