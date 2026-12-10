import { useLayoutEffect, useId, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { PrivateOutlet } from '../../app/layouts/PrivateLayout';

/** Preserve reviewed revisions and raw dirty input; background reads never rebase edits. */
export function useMasterDraft<T extends { id: string; revision: string }, F>(
  incoming: T | undefined,
  empty: F,
  fieldsOf: (record: T) => F,
) {
  const id = useId();
  const setDirty = useOutletContext<PrivateOutlet | undefined>()?.setDirty;
  const [state, setState] = useState<{ baseline?: T; initial: F; fields: F }>({
    initial: empty,
    fields: empty,
  });
  const saved = useRef(false);
  const dirty = JSON.stringify(state.fields) !== JSON.stringify(state.initial);
  if (incoming && !state.baseline) {
    const fields = fieldsOf(incoming);
    setState({ baseline: incoming, initial: fields, fields });
  }
  useLayoutEffect(() => {
    if (!saved.current) setDirty?.(id, dirty);
    return () => setDirty?.(id, false);
  }, [dirty, id, setDirty]);
  const edit = (next: F | ((previous: F) => F)) => {
    saved.current = false;
    setState((previous) => ({
      ...previous,
      fields: typeof next === 'function' ? (next as (value: F) => F)(previous.fields) : next,
    }));
  };
  const reset = (record: T) => {
    saved.current = false;
    const fields = fieldsOf(record);
    setState({ baseline: record, initial: fields, fields });
    setDirty?.(id, false);
  };
  return {
    ...state,
    dirty,
    edit,
    reset,
    newer: Boolean(incoming && state.baseline && incoming.revision !== state.baseline.revision),
    accepted: () => {
      saved.current = true;
      setDirty?.(id, false);
    },
  };
}
