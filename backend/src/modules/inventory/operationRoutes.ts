import {
  IdSchema,
  OperationHistorySchema,
  OperationLookupInputSchema,
  OperationLookupResultSchema,
} from '@stockroom/contracts';
import type { Router } from 'express';
import { ObjectId } from 'mongodb';
import { ApiProblem, input, methods, success } from '../../http/apiResponse.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import { privatePostingAuthority } from './postingAuthority.js';
import { lookupOperation, readOperationHistory } from './operationReads.js';

export function mountOperationRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  methods(router, '/operations/lookup', {
    POST: async (req, res) => {
      await access.privateRequest(req, res, true);
      const result = await lookupOperation(
        privatePostingAuthority(deps, req, true),
        input(req, OperationLookupInputSchema),
      );
      success(res, OperationLookupResultSchema, result);
    },
  });
  methods(router, '/operations/:operationId', {
    GET: async (req, res) => {
      await access.privateRequest(req, res);
      const id = IdSchema.safeParse(req.params.operationId);
      if (!id.success)
        throw new ApiProblem(404, 'RESULT_NOT_FOUND', 'The operation history was not found.');
      success(
        res,
        OperationHistorySchema,
        await readOperationHistory(privatePostingAuthority(deps, req), new ObjectId(id.data)),
      );
    },
  });
}
