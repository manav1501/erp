import { useMemo } from 'react';
import { useAccess } from '../../app/providers/AccessContext';
import { teamApi } from './teamApi';

export function useTeamApi() {
  const access = useAccess();
  return useMemo(
    () =>
      teamApi({
        current: () =>
          access.phase === 'private' && access.me !== null && access.current(access.epoch),
        unauthorized: () => {
          void access.retry();
        },
        csrfRejected: () => access.clearToken(access.epoch),
      }),
    [access],
  );
}