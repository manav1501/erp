import { createContext, useContext } from 'react';
import type {
  AcceptedOperation,
  ActionInput,
  OperationMarker,
  PublicAction,
} from '@stockroom/contracts';
import type { RequestProblem } from '../../lib/api/transport';

export type PostingView = {
  marker: OperationMarker;
  state: 'submitting' | 'unresolved' | 'accepted' | 'rejected' | 'notSent';
  message: string;
  accepted?: AcceptedOperation;
  problem?: RequestProblem;
  refresh: 'idle' | 'reading' | 'failed';
  canReplay: boolean;
};
export type PostingContextValue = {
  entries: PostingView[];
  storageFailure: string | null;
  recheckStorage: () => void;
  submit: <A extends PublicAction>(
    action: A,
    sourceId: string,
    input: ActionInput<A>,
    refresh: () => Promise<unknown>,
  ) => Promise<PostingView | undefined>;
  inspect: (marker: OperationMarker) => Promise<void>;
  replay: (marker: OperationMarker) => Promise<void>;
};
export const PostingContext = createContext<PostingContextValue | null>(null);
export function usePostingOperations() {
  const value = useContext(PostingContext);
  if (!value) throw new Error('Posting operations provider is required');
  return value;
}
