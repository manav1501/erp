import {
  AcceptedOperationSchema,
  OperationHistorySchema,
  OperationLookupResultSchema,
  PUBLIC_ACTION_ENDPOINTS,
  accessSuccessSchema,
  type OperationMarker,
  type PublicAction,
} from '@stockroom/contracts';
import { DeliveryUnknown, requestJson, type RequestScope } from './transport';

export function operationsApi(scope: RequestScope) {
  return {
    lookup: async (marker: OperationMarker, token: string, signal?: AbortSignal) => {
      const response = await requestJson(
        '/operations/lookup',
        accessSuccessSchema(OperationLookupResultSchema),
        {
          scope,
          signal,
          lookup: true,
          write: {
            method: 'POST',
            body: {
              action: marker.action,
              operationKey: marker.operationKey,
              sourceId: marker.sourceId,
            },
            token,
          },
        },
      );
      const data = response.data;
      if (
        response.meta.replayed !== null ||
        response.meta.changed !== null ||
        (data.state === 'accepted'
          ? data.operation.action !== marker.action ||
            data.operation.source.id !== marker.sourceId ||
            (marker.operationId !== null && data.operation.operationId !== marker.operationId)
          : data.action !== marker.action || data.source.id !== marker.sourceId)
      )
        throw new DeliveryUnknown();
      return response;
    },
    history: async (id: string, signal?: AbortSignal) => {
      const response = await requestJson(
        `/operations/${id}`,
        accessSuccessSchema(OperationHistorySchema),
        {
          scope,
          signal,
        },
      );
      if (
        response.data.accepted.operationId !== id ||
        response.meta.replayed !== null ||
        response.meta.changed !== null
      )
        throw new DeliveryUnknown();
      return response;
    },
    submit: (
      action: PublicAction,
      sourceId: string,
      key: string,
      body: unknown,
      token: string,
      accepted: (operationId: string) => void,
    ) => {
      const endpoint = PUBLIC_ACTION_ENDPOINTS[action];
      return requestJson(
        `/${endpoint.family}/${sourceId}/${endpoint.suffix}`,
        accessSuccessSchema(AcceptedOperationSchema),
        {
          scope,
          expected: endpoint.status,
          write: { method: 'POST', body, token },
          operation: { key, action, sourceId, accepted },
        },
      );
    },
  };
}
