import { useState } from 'react';
import { Link } from 'react-router-dom';
import { InlineNotice } from '../feedback/InlineNotice';
import { Button } from '../ui/button';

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
        <InlineNotice tone="info" role="status">
          A newer version is available. Your edits and original revision are retained.{' '}
          <Button type="button" variant="outline" size="compact" onClick={reload}>
            Discard edits and load current values
          </Button>
        </InlineNotice>
      )}
      {blocked && (
        <InlineNotice tone="warning">
          <div className="grid gap-2">
            <p>
              The previous save is unconfirmed.{' '}
              <Link className="font-medium underline-offset-2 hover:underline" to={path}>
                Review current records
              </Link>{' '}
              before another deliberate save.
            </p>
            <Button
              type="button"
              variant="outline"
              size="compact"
              className="w-fit"
              busy={reading}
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
            </Button>
            {failed && <p>Current records could not be loaded. Retry when connected.</p>}
          </div>
        </InlineNotice>
      )}
    </>
  );
}
