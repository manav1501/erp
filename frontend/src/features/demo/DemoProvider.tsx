import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { z } from 'zod';
import { DemoContextSchema } from '@stockroom/contracts';
import { requestJson } from '../../lib/api/transport';
import { DemoContext, type DemoAccess } from './demoContext';
import { demoEnvelope } from './demoResources';
import { Button } from '../../components/ui/button';
import { SectionCard } from '../../components/ui/card';
import { PageHeader } from '../../components/ui/page-header';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { randomClientId } from '../../lib/utils';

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
    [scope] = useState(() => randomClientId());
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
      <SectionCard className="sr-enter">
        <PageHeader title={result.isPending ? 'Opening sample workspace…' : 'Demo unavailable'} />
        <InlineNotice tone={result.isError ? 'danger' : 'info'}>
          {result.isError
            ? 'The configured sample could not be loaded. Please retry later.'
            : 'Loading the read-only synthetic workspace.'}
        </InlineNotice>
        <div className="mt-4 flex flex-wrap gap-2">
          {result.isError && (
            <Button type="button" onClick={() => void result.refetch()}>
              Retry sample
            </Button>
          )}
          <Button asChild variant="outline">
            <Link to="/">Return to site</Link>
          </Button>
        </div>
      </SectionCard>
    );
  const context = DemoContextSchema.parse(result.data.data);
  return (
    <>
      {result.isError && (
        <InlineNotice tone="danger" className="mb-4">
          Sample context refresh failed. Showing the previously verified workspace.{' '}
          <Button
            type="button"
            variant="outline"
            size="compact"
            onClick={() => void result.refetch()}
          >
            Retry sample context
          </Button>
        </InlineNotice>
      )}
      <BoundDemo key={context.workspace.id} context={context}>
        {children}
      </BoundDemo>
    </>
  );
}
function BoundDemo({ children, context }: { children: ReactNode; context: DemoAccess['context'] }) {
  const [cache] = useState(createCache),
    [epoch] = useState(() => randomClientId());
  const read = useDemoReader(cache),
    scope = `${context.workspace.id}:${epoch}`;
  return (
    <QueryClientProvider client={cache}>
      <DemoContext.Provider value={{ context, scope, read }}>{children}</DemoContext.Provider>
    </QueryClientProvider>
  );
}
