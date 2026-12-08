import type { ReactNode } from 'react';

export type OperationOutcome =
  | { kind: 'submitting'; message: string }
  | { kind: 'accepted'; message: string }
  | { kind: 'unknown'; message: string; reviewed: boolean };

export function OperationOutcomePanel({
  outcome,
  refresh,
  recovery,
}: {
  outcome?: OperationOutcome | undefined;
  refresh: 'idle' | 'reading' | 'failed';
  recovery?: ReactNode;
}) {
  if (!outcome && refresh === 'idle') return null;
  const tone =
    (outcome?.kind === 'unknown' && !outcome.reviewed) || refresh === 'failed' ? 'alert' : 'status';
  return (
    <div>
      <div role={tone}>
        {outcome && <p>{outcome.message}</p>}
        {outcome?.kind === 'unknown' && outcome.reviewed && (
          <p>Current values were loaded. They do not confirm what happened to the earlier save.</p>
        )}
        {refresh === 'reading' && <p>Checking current settings…</p>}
        {refresh === 'failed' && (
          <p>
            {outcome?.kind === 'accepted'
              ? 'Saved, but the latest settings could not be refreshed.'
              : 'Current settings could not be refreshed.'}
          </p>
        )}
      </div>
      {(outcome?.kind === 'unknown' || refresh === 'failed') && recovery}
    </div>
  );
}
