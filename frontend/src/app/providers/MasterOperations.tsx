import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { MasterOperationsContext, type Attempt } from './masterOperationsContext';
import { randomClientId } from '../../lib/utils';

/** In-memory outcomes live above screens and are destroyed with the private access epoch. */
export function MasterOperationsProvider({ children }: { children: ReactNode }) {
  const [current] = useState(() => new Map<string, Attempt>());
  const [attempts, setAttempts] = useState(new Map<string, Attempt>());
  const record = (key: string, attempt: Attempt) => {
    const previous = current.get(key);
    if (previous?.kind === 'unknown' && attempt.kind === 'submitting') {
      // A later deliberate command cannot establish the earlier request's outcome.
      current.set(`${key}:unconfirmed:${randomClientId()}`, previous);
    }
    current.set(key, attempt);
    setAttempts(new Map(current));
  };
  return (
    <MasterOperationsContext.Provider value={{ attempts, current, record }}>
      {[...attempts]
        .filter(([, attempt]) => attempt.kind !== 'rejected')
        .map(([key, attempt]) => (
          <div
            key={key}
            role={attempt.kind === 'unknown' || attempt.refreshFailed ? 'alert' : 'status'}
          >
            <p>
              {attempt.label}: {attempt.message}
            </p>
            {attempt.planIntent && (
              <p>
                Original target: {attempt.planIntent.plan}; reviewed plan revision{' '}
                {attempt.planIntent.expectedRevision}.
              </p>
            )}
            {(attempt.kind === 'unknown' || attempt.refreshFailed) && (
              <Link to={attempt.path}>Inspect current records</Link>
            )}
            {attempt.kind === 'unknown' && attempt.reviewed && (
              <p>
                Current records were loaded. The earlier request remains unconfirmed; another save
                must be deliberate.
              </p>
            )}
            {attempt.kind === 'accepted' && (
              <button
                type="button"
                onClick={() => {
                  current.delete(key);
                  setAttempts(new Map(current));
                }}
              >
                Dismiss saved message
              </button>
            )}
          </div>
        ))}
      {children}
    </MasterOperationsContext.Provider>
  );
}
