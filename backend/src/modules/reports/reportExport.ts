import { performance } from 'node:perf_hooks';
import type { Request, Response } from 'express';
import type { ReportKind } from '@stockroom/contracts';
import { ApiProblem } from '../../http/apiResponse.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import { planEntitlements } from '../billing/billingPolicy.js';
import { reportObservation, collectReport, type ReportDescriptor } from './reportReadService.js';
import { privatePostingAuthority, observePosting } from '../inventory/postingAuthority.js';
import { encodeCsv } from './csvEncoding.js';
// The initial deployment is one API process: both workspace and process permits have capacity one.
let preparing = false;
const owned = new Set<Promise<void>>();
export async function drainReportExports() {
  await Promise.allSettled([...owned]);
}
const requirePro = (plan: 'starter' | 'pro') => {
  if (!planEntitlements(plan).csv)
    throw new ApiProblem(
      403,
      'PLAN_REQUIRED',
      'CSV export requires simulated Pro. All report views remain available.',
    );
};
export async function exportReport(
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
  req: Request,
  res: Response,
  kind: ReportKind,
  p: ReportDescriptor,
  current: Awaited<ReturnType<ReturnType<typeof mountAccessRoutes>['privateRequest']>>,
) {
  requirePro(current.workspace.plan);
  access.limiter('csv', current.security.workspaceId, 3, 60000);
  if (preparing)
    throw new ApiProblem(429, 'EXPORT_BUSY', 'Another export is being prepared. Retry shortly.', {
      kind: 'retry',
      retryAfterSeconds: 1,
    });
  const admitted = performance.now(),
    deadline = admitted + 10000;
  preparing = true;
  let settle!: () => void;
  const ownership = new Promise<void>((resolve) => {
    settle = resolve;
  });
  owned.add(ownership);
  const abort = new AbortController(),
    disconnected = () => abort.abort();
  res.once('close', disconnected);
  const check = () => {
    if (abort.signal.aborted)
      throw new ApiProblem(503, 'EXPORT_TIMEOUT', 'The export request was cancelled.');
    if (performance.now() >= deadline)
      throw new ApiProblem(
        503,
        'EXPORT_TIMEOUT',
        'Export preparation exceeded its time budget. Narrow the report and retry.',
      );
  };
  let readSettled: Promise<void> = Promise.resolve(),
    deliverySettled: Promise<void> = Promise.resolve(),
    checkpointSettled: Promise<void> = Promise.resolve(),
    readDone: () => void = () => {};
  const prepare = async () => {
    try {
      check();
      readSettled = new Promise<void>((resolve) => {
        // Register the actual runner settlement, including database work completing after its response deadline.
        readDone = resolve;
      });
      let data: Awaited<ReturnType<typeof collectReport>>;
      let observation: { observedAt: string; timezone: string; scope: 'response' };
      try {
        const result = await reportObservation(
          deps,
          current,
          async (scope) => {
            check();
            const rows = await collectReport(scope, p);
            check();
            return {
              rows,
              observation: {
                observedAt: scope.observedAt,
                timezone: scope.timezone,
                scope: 'response' as const,
              },
            };
          },
          { deadlineAt: Math.min(deadline, admitted + 5000), onSettled: () => readDone() },
        );
        data = result.rows;
        observation = result.observation;
      } catch (error) {
        if (
          error instanceof ApiProblem &&
          ['READ_TIMEOUT', 'SERVICE_UNAVAILABLE'].includes(error.code)
        )
          throw new ApiProblem(
            503,
            'EXPORT_TIMEOUT',
            'The export snapshot could not complete in its budget.',
          );
        throw error;
      }
      check();
      await readSettled;
      check();
      const rowCount = data.length;
      const buffer = await encodeCsv(kind, data, observation, check);
      data = [];
      check();
      let checkpointDone: () => void = () => {};
      checkpointSettled = new Promise<void>((resolve) => {
        checkpointDone = resolve;
      });
      await observePosting(
        privatePostingAuthority(deps, req, true),
        async (context) => {
          requirePro(context.workspace.plan);
        },
        2000,
        deadline,
        checkpointDone,
      );
      check();
      const stamp = observation.observedAt.replace(/[-:]/g, '').replace(/\.[0-9]{3}Z$/, 'Z'),
        filename = `stockroom-${kind}-${stamp}.csv`;
      res
        .status(200)
        .set({
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Length': String(buffer.length),
          'Content-Disposition': `attachment; filename="${filename}"`,
          'Cache-Control': 'no-store, no-transform',
          'X-Report-Kind': kind,
          'X-Report-Observed-At': observation.observedAt,
          'X-Workspace-Timezone': observation.timezone,
          'X-Report-Row-Count': String(rowCount),
        });
      // Keep only delivery ownership after preparation. Never keep a database snapshot through transfer.
      deliverySettled = new Promise<void>((resolve) => {
        res.once('finish', resolve);
        res.once('close', resolve);
        res.end(buffer);
      });
    } finally {
      // A timeout response does not make late driver work quiescent or release its preparation permit.
      void Promise.allSettled([readSettled, checkpointSettled])
        .then(() => {
          preparing = false;
        })
        .then(() => deliverySettled)
        .finally(() => {
          res.off('close', disconnected);
          owned.delete(ownership);
          settle();
        });
    }
  };
  let timer: ReturnType<typeof setTimeout> | undefined;
  const expired = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => {
        abort.abort();
        reject(
          new ApiProblem(
            503,
            'EXPORT_TIMEOUT',
            'Export preparation exceeded its time budget. Narrow filters and retry.',
          ),
        );
      },
      Math.max(0, deadline - performance.now()),
    );
  });
  try {
    await Promise.race([prepare(), expired]);
  } finally {
    clearTimeout(timer);
  }
}
