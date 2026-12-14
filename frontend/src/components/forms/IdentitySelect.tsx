import { useEffect, useEffectEvent, useId, useRef, useState, type KeyboardEvent } from 'react';

type Option = { id: string; label: string };
type Props = {
  label: string;
  inputId?: string;
  errorId?: string;
  selection: Option | null;
  search: string;
  options: Option[];
  state: 'gated' | 'loading' | 'paused' | 'failed' | 'ready';
  onSearch: (value: string) => void;
  onPick: (option: Option) => void;
  clear?: () => void;
  loadMore?: () => void;
};

export function IdentitySelect({
  label,
  inputId,
  errorId,
  selection,
  search,
  options,
  state,
  onSearch,
  onPick,
  clear,
  loadMore,
}: Props) {
  const generatedId = useId();
  const id = inputId ?? generatedId;
  const [open, setOpen] = useState(false);
  const [activeId, setActive] = useState<string | null>(null);
  const [edit, setEdit] = useState({ applied: search, draft: search });
  const draft = edit.applied === search ? edit.draft : search;
  if (edit.applied !== search) setEdit({ applied: search, draft: search });
  const [composing, setComposing] = useState(false);
  const composition = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const notifySearch = useEffectEvent(onSearch);
  const active = options.findIndex((option) => option.id === activeId);
  const optionId = (index: number) => id + '-option-' + index;
  const highlighted = open && active >= 0 && state === 'ready' ? optionId(active) : undefined;

  useEffect(() => {
    if (composing || composition.current || state === 'gated' || draft === search) return;
    const pending = window.setTimeout(() => notifySearch(draft), 300);
    timer.current = pending;
    return () => window.clearTimeout(pending);
  }, [composing, draft, search, state]);

  useEffect(() => {
    if (highlighted) document.getElementById(highlighted)?.scrollIntoView?.({ block: 'nearest' });
  }, [highlighted, activeId, options]);

  function pick(option: Option) {
    window.clearTimeout(timer.current);
    onPick(option);
    setOpen(false);
    setActive(null);
    setEdit({ applied: search, draft: '' });
    if (search !== '') onSearch('');
  }
  function onKey(event: KeyboardEvent<HTMLInputElement>) {
    if (composition.current || event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === 'Escape') {
      if (open) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        setActive(null);
      }
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      const next =
        event.key === 'ArrowDown'
          ? Math.min(active + 1, options.length - 1)
          : active < 0
            ? options.length - 1
            : Math.max(0, active - 1);
      setActive(options[next]?.id ?? null);
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      const option = state === 'ready' ? options[active] : undefined;
      if (option) pick(option);
      else if (draft !== search) {
        window.clearTimeout(timer.current);
        onSearch(draft);
      }
    }
  }
  return (
    <div
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <label className="field" htmlFor={id}>
        {label}
      </label>
      {selection && <p id={id + '-selected'}>Selected {selection.label}</p>}
      <input
        id={id}
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={id + '-options'}
        aria-activedescendant={highlighted}
        aria-invalid={Boolean(errorId)}
        aria-describedby={
          [selection ? id + '-selected' : '', errorId].filter(Boolean).join(' ') || undefined
        }
        disabled={state === 'gated'}
        value={draft}
        onKeyDown={onKey}
        onFocus={() => setOpen(true)}
        onCompositionStart={() => {
          composition.current = true;
          window.clearTimeout(timer.current);
          setComposing(true);
        }}
        onCompositionEnd={(event) => {
          composition.current = false;
          setComposing(false);
          setEdit({ applied: search, draft: event.currentTarget.value });
        }}
        onChange={(event) => {
          setOpen(true);
          setActive(null);
          setEdit({ applied: search, draft: event.currentTarget.value });
        }}
      />
      {clear && selection && (
        <button type="button" onClick={clear}>
          Clear selection
        </button>
      )}
      {open && (
        <>
          {state !== 'ready' && (
            <p role="status">
              {
                {
                  loading: 'Loading options…',
                  paused: 'Reconnect to load options.',
                  failed: 'Options could not be loaded.',
                  gated: 'Options are unavailable.',
                }[state]
              }
            </p>
          )}
          {state === 'ready' && options.length === 0 && <p role="status">No matching options.</p>}
          <ul
            id={id + '-options'}
            role="listbox"
            aria-label={label + ' options'}
            className="max-h-64 overflow-auto rounded-[var(--sr-radius-md)] border border-[var(--sr-color-border-subtle)] bg-[var(--sr-color-surface)] shadow-[var(--sr-shadow-sm)]"
          >
            {state === 'ready' &&
              options.map((option, index) => (
                <li
                  role="option"
                  id={optionId(index)}
                  aria-selected={option.id === selection?.id}
                  key={option.id}
                  className={active === index ? 'bg-accent px-2 py-1' : 'px-2 py-1'}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => pick(option)}
                >
                  {option.label}
                </li>
              ))}
          </ul>
          {state === 'ready' && loadMore && (
            <button type="button" onClick={loadMore}>
              Load more options
            </button>
          )}
        </>
      )}
    </div>
  );
}
