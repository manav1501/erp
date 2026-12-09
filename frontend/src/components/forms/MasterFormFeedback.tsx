import { useState } from 'react';
import { Link } from 'react-router-dom';

export function MasterFormFeedback({
  newer,
  reload,
  blocked,
  inspect,
  path,
}: {
  newer: boolean;
  reload: () => void;
  blocked: boolean;
  inspect: () => Promise<boolean>;
  path: string;
}) {
  const [reading, setReading] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <>
      {newer && (
        <p role="status">
          A newer version is available. Your edits and original revision are retained.{' '}
          <button type="button" onClick={reload}>
            Discard edits and load current values
          </button>
        </p>
      )}
      {blocked && (
        <div role="alert">
          <p>
            The previous save is unconfirmed. <Link to={path}>Review current records</Link> before
            another deliberate save.
          </p>
          <button
            type="button"
            disabled={reading}
            onClick={() => {
              setReading(true);
              void inspect()
                .then((success) => {
                  setFailed(!success);
                })
                .finally(() => setReading(false));
            }}
          >
            {reading ? 'Loading current records…' : 'Check current records after review'}
          </button>
          {failed && <p>Current records could not be loaded. Retry when connected.</p>}
        </div>
      )}
    </>
  );
}
