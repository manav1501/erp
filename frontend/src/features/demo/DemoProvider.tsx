import { useEffect, useRef, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { z } from 'zod';
import { DemoContextSchema } from '@stockroom/contracts';
import { requestJson } from '../../lib/api/transport';
import { DemoContext, type DemoAccess } from './demoContext';
import { demoEnvelope } from './demoResources';

export function DemoProvider({ children }: { children: ReactNode }) {
  const [cache] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { retry: 1, staleTime: 0, refetchOnWindowFocus: true },
          mutations: { retry: false },
        },
      }),
  );
  const alive = useRef(true);
  const [scope] = useState(() => crypto.randomUUID());
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      void cache.cancelQueries();
      cache.clear();
    };
  }, [cache]);
  const read = <T extends z.ZodType>(path: string, schema: T, signal?: AbortSignal) =>
    requestJson(`/demo${path}`, schema, {
      signal,
      scope: { current: () => alive.current, unauthorized: () => {} },
    });
  return (
    <QueryClientProvider client={cache}>
      <DemoBoundary read={read} scope={scope}>
        {children}
      </DemoBoundary>
    </QueryClientProvider>
  );
}
function DemoBoundary({
  children,
  read,
  scope,
}: {
  children: ReactNode;
  read: DemoAccess['read'];
  scope: string;
}) {
  const result = useQuery({
    queryKey: ['demo', scope, 'context'],
    queryFn: ({ signal }) => read('/context', demoEnvelope(DemoContextSchema), signal),
  });
  if (!result.data)
    return (
      <section className="surface">
        <h1>{result.isPending ? 'Opening sample workspace…' : 'Demo unavailable'}</h1>
        <p role={result.isError ? 'alert' : 'status'}>
          {result.isError
            ? 'The configured sample could not be loaded. Please retry later.'
            : 'Loading the read-only synthetic workspace.'}
        </p>
        {result.isError && (
          <button type="button" onClick={() => void result.refetch()}>
            Retry sample
          </button>
        )}{' '}
        <Link to="/">Return to site</Link>
      </section>
    );
  return (
    <DemoContext.Provider
      value={{ context: DemoContextSchema.parse(result.data.data), scope, read }}
    >
      {children}
    </DemoContext.Provider>
  );
}
