import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { z } from 'zod';
import { DemoContextSchema } from '@stockroom/contracts';
import { requestJson } from '../../lib/api/transport';
import { DemoContext, type DemoAccess } from './demoContext';
import { demoEnvelope } from './demoResources';

function createCache() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: 1, staleTime: 0, refetchOnWindowFocus: true },
      mutations: { retry: false },
    },
  });
}
/** A request retains its generation even through Strict Mode cleanup/setup. */
function useDemoReader(cache: QueryClient): DemoAccess['read'] {
  const lifetime = useRef({ active: true, generation: 0 });
  useLayoutEffect(() => {
    const current = lifetime.current;
    current.active = true;
    return () => {
      current.active = false;
      current.generation++;
      void cache.cancelQueries();
      cache.clear();
    };
  }, [cache]);
  return <T extends z.ZodType>(path: string, schema: T, signal?: AbortSignal) => {
    const generation = lifetime.current.generation;
    return requestJson(`/demo${path}`, schema, {
      signal,
      scope: {
        current: () => lifetime.current.active && lifetime.current.generation === generation,
        unauthorized: () => {},
      },
    });
  };
}
export function DemoProvider({ children }: { children: ReactNode }) {
  // Binding discovery never shares the operational workspace cache.
  const [cache] = useState(createCache),
    [scope] = useState(() => crypto.randomUUID());
  const read = useDemoReader(cache);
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
    queryKey: ['demo-bootstrap', scope],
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
  const context = DemoContextSchema.parse(result.data.data);
  return (
    <>
      {result.isError && (
        <p role="alert">
          Sample context refresh failed. Showing the previously verified workspace.{' '}
          <button type="button" onClick={() => void result.refetch()}>
            Retry sample context
          </button>
        </p>
      )}
      <BoundDemo key={context.workspace.id} context={context}>
        {children}
      </BoundDemo>
    </>
  );
}
function BoundDemo({ children, context }: { children: ReactNode; context: DemoAccess['context'] }) {
  const [cache] = useState(createCache),
    [epoch] = useState(() => crypto.randomUUID());
  const read = useDemoReader(cache),
    scope = `${context.workspace.id}:${epoch}`;
  return (
    <QueryClientProvider client={cache}>
      <DemoContext.Provider value={{ context, scope, read }}>{children}</DemoContext.Provider>
    </QueryClientProvider>
  );
}
