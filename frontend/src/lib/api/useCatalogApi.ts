import { useMemo } from 'react';
import { useAccess } from '../../app/providers/AccessContext';
import { catalogApi } from './catalogApi';

export function useCatalogApi() {
  const access = useAccess();
  return useMemo(
    () =>
      catalogApi({
        current: () =>
          access.phase === 'private' && access.me !== null && access.current(access.epoch),
        csrfRejected: () => access.clearToken(access.epoch),
        unauthorized: () => {
          void access.retry();
        },
      }),
    [access],
  );
}
