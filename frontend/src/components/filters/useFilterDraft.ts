import { useCallback, useEffect, useState } from 'react';

/**
 * Holds a draft copy of non-search list filters for FilterModal Apply/Clear.
 * Syncs from applied whenever the modal is opened (caller passes `open` or calls `resetFromApplied`).
 */
export function useFilterDraft<T extends Record<string, unknown>>(applied: T | null | undefined) {
  const [draft, setDraft] = useState<T | null>(applied ?? null);

  const resetFromApplied = useCallback(() => {
    setDraft(applied ? { ...applied } : null);
  }, [applied]);

  useEffect(() => {
    if (!applied) {
      setDraft(null);
      return;
    }
    // Keep draft aligned when applied changes while the modal is closed.
    setDraft((current) => (current === null ? { ...applied } : current));
  }, [applied]);

  const patch = useCallback((partial: Partial<T>) => {
    setDraft((current) => (current ? { ...current, ...partial } : current));
  }, []);

  return { draft, setDraft, patch, resetFromApplied };
}
