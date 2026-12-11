import type { DemoManifest, SampleRecords } from './analyze.js';
/** Approved synthetic content only; includes nested immutable address/party/product snapshots. */
export function hasApprovedPublicContent(manifest: DemoManifest, records: SampleRecords): boolean {
  const fields = new Set([
    'name',
    'businessName',
    'contactName',
    'recipient',
    'label',
    'city',
    'region',
    'country',
    'reason',
    'trackingReference',
    'description',
    'displayName',
  ]);
  const allowed = new Set<string>(['Stockroom Sample Office Supplies', 'Sample Owner']);
  let safe = true;
  function collect(value: unknown, check: boolean) {
    if (!value || typeof value !== 'object') return;
    for (const [k, v] of Object.entries(value)) {
      if (fields.has(k) && typeof v === 'string') {
        if (check && !allowed.has(v)) safe = false;
        if (!check) allowed.add(v);
      }
      if (Array.isArray(v)) v.forEach((x) => collect(x, check));
      else collect(v, check);
    }
  }
  manifest.steps.forEach((s) => collect(s.input, false));
  records.forEach((rows) => rows.forEach((r) => collect(r, true)));
  return safe;
}
