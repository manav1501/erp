import { useEffect, useRef } from 'react';

export type FormIssue = { message: string; target?: string | undefined };

export function FieldError({ id, messages }: { id: string; messages: string[] }) {
  if (!messages.length) return null;
  return (
    <p id={id} className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-danger-foreground)] font-normal">
      {messages.join(' ')}
    </p>
  );
}

export function FormErrorSummary({
  message,
  issues = [],
}: {
  message?: string | undefined;
  issues?: FormIssue[];
}) {
  const summary = useRef<HTMLDivElement>(null);
  const signature = JSON.stringify([message, issues]);
  useEffect(() => {
    summary.current?.focus();
  }, [signature]);

  if (!message && !issues.length) return null;
  return (
    <div className="notice notice-error" role="alert" ref={summary} tabIndex={-1}>
      <p>{message ?? 'Check the following fields.'}</p>
      {issues.length > 0 && (
        <ul>
          {issues.map(({ target, message }, index) => (
            <li key={`${target ?? ''}-${index}`}>
              {target ? (
                <a
                  href={`#${target}`}
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(target)?.focus();
                  }}
                >
                  {message}
                </a>
              ) : (
                message
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
