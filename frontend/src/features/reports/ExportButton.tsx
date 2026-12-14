import { useEffect, useRef, useState } from 'react';
import {
  AccessProblemSchema,
  ExportHeadersSchema,
  ExportInputSchemas,
  type ReportKind,
} from '@stockroom/contracts';
import { Link } from 'react-router-dom';
import { useAccess } from '../../app/providers/AccessContext';
import { RequestProblem } from '../../lib/api/transport';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { Button } from '../../components/ui/button';
async function boundedBytes(response: Response, max: number, check: () => void) {
  const reader = response.body?.getReader();
  if (!reader) throw new Error('The download body is unavailable.');
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      check();
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > max) throw new Error('The download exceeded its allowed size.');
      chunks.push(value);
    }
    check();
    const output = new Uint8Array(bytes);
    let at = 0;
    for (const chunk of chunks) {
      output.set(chunk, at);
      at += chunk.byteLength;
    }
    return output;
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
export function ExportButton({
  kind,
  params,
}: {
  kind: ReportKind;
  params: URLSearchParams | null;
}) {
  const access = useAccess(),
    [message, setMessage] = useState<string | null>(null),
    [busy, setBusy] = useState(false),
    flight = useRef(false),
    mounted = useRef(true),
    controller = useRef<AbortController | null>(null),
    urls = useRef(new Set<string>());
  useEffect(() => {
    mounted.current = true;
    const ownedUrls = urls.current;
    return () => {
      mounted.current = false;
      controller.current?.abort();
      for (const url of ownedUrls) URL.revokeObjectURL(url);
      ownedUrls.clear();
    };
  }, []);
  const current = () =>
    mounted.current && access.phase === 'private' && access.current(access.epoch);
  async function download() {
    if (flight.current || !params || access.me?.workspace.plan !== 'pro') return;
    flight.current = true;
    setBusy(true);
    setMessage(null);
    const abort = new AbortController();
    controller.current = abort;
    const signal = AbortSignal.any([abort.signal, AbortSignal.timeout(60000)]);
    const check = () => {
      if (!current() || signal.aborted)
        throw new Error('The export was cancelled or its access context changed.');
    };
    try {
      check();
      if (navigator.onLine === false) throw new Error('Reconnect before preparing an export.');
      const filters: Record<string, string | string[]> = {};
      for (const [key, value] of params) {
        if (['page', 'pageSize', 'sort', 'order'].includes(key)) continue;
        filters[key] = key === 'movementType' ? params.getAll(key) : value;
      }
      const body = ExportInputSchemas[kind].parse({
        filters,
        sort: params.get('sort'),
        order: params.get('order'),
      });
      const token = await access.token();
      check();
      const response = await fetch(`/api/v1/reports/${kind}/export`, {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        signal,
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token },
        body: JSON.stringify(body),
      });
      check();
      const media = response.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase();
      if (!response.ok) {
        if (media !== 'application/problem+json')
          throw new Error('The server did not return a report or a valid export problem.');
        const bytes = await boundedBytes(response, 2097152, check),
          problem = AccessProblemSchema.parse(
            JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)) as unknown,
          );
        if (
          problem.status !== response.status ||
          problem.requestId !== response.headers.get('x-request-id')
        )
          throw new Error('The export error could not be confirmed.');
        if (problem.code === 'CSRF_REJECTED') access.clearToken(access.epoch);
        if (problem.status === 401) void access.retry();
        const retry = response.headers.get('retry-after');
        throw new RequestProblem(
          problem,
          retry && /^[0-9]+$/.test(retry) ? Number(retry) * 1000 : null,
        );
      }
      if (
        response.status !== 200 ||
        media !== 'text/csv' ||
        !/^text\/csv;\s*charset=utf-8$/i.test(response.headers.get('content-type') ?? '')
      )
        throw new Error('The response is not the expected UTF-8 CSV.');
      const length = response.headers.get('content-length'),
        rows = response.headers.get('x-report-row-count'),
        disposition = response.headers.get('content-disposition');
      if (!length || !rows || !/^[1-9][0-9]*$/.test(length) || !/^(0|[1-9][0-9]*)$/.test(rows))
        throw new Error('Export size metadata is missing or invalid.');
      if (
        response.headers.has('content-encoding') &&
        response.headers.get('content-encoding') !== 'identity'
      )
        throw new Error('The download was transformed and cannot be verified.');
      const filename = /^attachment; filename="([^"]+)"$/.exec(disposition ?? '')?.[1];
      const headers = ExportHeadersSchema.parse({
        requestId: response.headers.get('x-request-id'),
        kind: response.headers.get('x-report-kind'),
        observedAt: response.headers.get('x-report-observed-at'),
        timezone: response.headers.get('x-workspace-timezone'),
        rowCount: Number(rows),
        length: Number(length),
        filename,
      });
      if (
        headers.kind !== kind ||
        headers.filename !==
          `stockroom-${kind}-${headers.observedAt.replace(/[-:]/g, '').replace(/\.[0-9]{3}Z$/, 'Z')}.csv`
      )
        throw new Error('Export metadata does not match the requested report.');
      const bytes = await boundedBytes(response, 10485760, check);
      if (
        bytes.byteLength !== headers.length ||
        bytes[0] !== 0xef ||
        bytes[1] !== 0xbb ||
        bytes[2] !== 0xbf
      )
        throw new Error('The complete declared CSV bytes could not be verified.');
      check();
      const url = URL.createObjectURL(new Blob([bytes.buffer], { type: 'text/csv;charset=utf-8' }));
      urls.current.add(url);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = headers.filename;
      anchor.hidden = true;
      check();
      document.body.append(anchor);
      try {
        anchor.click();
      } finally {
        anchor.remove();
      }
      setTimeout(() => {
        URL.revokeObjectURL(url);
        urls.current.delete(url);
      }, 1000);
      if (current())
        setMessage(
          `Complete CSV offered: ${headers.rowCount} data rows, observed ${headers.observedAt} (${headers.timezone}). This confirms the file was offered, not saved or imported.`,
        );
    } catch (error) {
      if (current())
        setMessage(
          error instanceof RequestProblem
            ? `${error.message}${error.retryAfterMs !== null ? ` Retry after ${Math.ceil(error.retryAfterMs / 1000)} seconds.` : ''}`
            : error instanceof Error
              ? error.message
              : 'The complete export could not be verified.',
        );
    } finally {
      flight.current = false;
      if (current()) setBusy(false);
    }
  }
  if (access.me?.workspace.plan !== 'pro')
    return (
      <InlineNotice tone="info">
        CSV requires simulated Pro; all report views remain available.{' '}
        <Link to="/app/settings">Review plan</Link>
      </InlineNotice>
    );
  return (
    <div className="grid gap-3">
      <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
        Export all matching rows at a new observation, including rows on other pages. Limits: 10,000
        data rows and 10 MiB. Text formula prefixes are protected; import identifier columns as text
        to preserve leading zeroes.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          disabled={busy || !params}
          busy={busy}
          onClick={() => {
            void download();
          }}
        >
          {busy ? 'Preparing complete CSV…' : 'Export all matching rows as CSV'}
        </Button>
        {busy && (
          <Button type="button" variant="outline" onClick={() => controller.current?.abort()}>
            Cancel download
          </Button>
        )}
      </div>
      {message && <InlineNotice tone="info">{message}</InlineNotice>}
    </div>
  );
}
