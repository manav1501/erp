import { useState } from 'react';
import { ZodError } from 'zod';
import { RequestProblem } from '../../lib/api/transport';

export function useFormIssues() {
  const [contextMessage, setContextMessage] = useState<string | null>(null);
  const [issues, setIssues] = useState<Array<{ path: string; message: string }>>([]);
  return {
    issues,
    contextMessage,
    clear: () => {
      setIssues([]);
      setContextMessage(null);
    },
    errors: (path: string) =>
      issues.filter((issue) => issue.path === path).map((issue) => issue.message),
    capture: (error: unknown) => {
      const context = error instanceof RequestProblem ? error.problem.context : null;
      setContextMessage(
        context?.kind === 'plan'
          ? `Active warehouses: ${context.activeWarehouses} of ${context.warehouseLimit} on ${context.plan === 'pro' ? 'Pro' : 'Starter'}. Review active warehouses before creating another.`
          : null,
      );
      if (error instanceof RequestProblem)
        setIssues(
          error.problem.errors.map((item) => ({
            path: item.path.replace(/^\//, '').replaceAll('/', '.'),
            message: item.message,
          })),
        );
      else if (error instanceof ZodError) {
        setIssues(
          error.issues.map((issue) => ({
            path: issue.path.join('.'),
            message: issue.message,
          })),
        );
      }
    },
  };
}
