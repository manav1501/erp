import { useLayoutEffect, useRef, useState, type ChangeEvent, type CompositionEvent } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { readUrl, updateReadUrl, type ReadRoutePolicy, type ReadUrl } from './readUrl';

/**
 * URL-controlled list navigation. An invalid URL returns a null applied scope; callers must
 * gate their query until an explicit clear or a valid navigation, not fall back to defaults.
 */
export function useReadList(policy: ReadRoutePolicy) {
  const { key } = useLocation();
  const [params, setParams] = useSearchParams();
  const applied = readUrl(params, policy);
  const [draft, setDraft] = useState({ key, value: applied?.search ?? '' });
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const composing = useRef(false);
  if (draft.key !== key) setDraft({ key, value: applied?.search ?? '' });

  function cancelSearch() {
    clearTimeout(timer.current);
    timer.current = undefined;
  }
  useLayoutEffect(() => {
    composing.current = false;
    return cancelSearch;
  }, [key]);

  function navigate(change: Partial<ReadUrl>, replace: boolean) {
    if (!applied) return false;
    const next = updateReadUrl(applied, change, policy);
    if (!next) return false;
    if (next.toString() !== params.toString()) setParams(next, { replace });
    return true;
  }

  function editSearch(value: string, composingInput = false) {
    cancelSearch();
    setDraft({ key, value });
    if (composing.current || composingInput || !applied || value === applied.search) return;
    timer.current = setTimeout(() => {
      navigate({ search: value }, true);
    }, 300);
  }

  return {
    applied,
    searchInput: {
      value: draft.key === key ? draft.value : (applied?.search ?? ''),
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        const native = event.nativeEvent;
        editSearch(event.target.value, 'isComposing' in native && native.isComposing === true);
      },
      onCompositionStart: () => {
        composing.current = true;
        cancelSearch();
      },
      onCompositionEnd: (event: CompositionEvent<HTMLInputElement>) => {
        composing.current = false;
        editSearch(event.currentTarget.value);
      },
    },
    apply: (change: Partial<ReadUrl>) => {
      cancelSearch();
      if (navigate(change, false)) setDraft({ key, value: change.search ?? applied?.search ?? '' });
    },
    clear: () => {
      cancelSearch();
      setDraft({ key, value: '' });
      if (params.size) setParams(new URLSearchParams());
    },
  };
}
