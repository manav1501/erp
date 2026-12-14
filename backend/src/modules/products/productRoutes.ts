import {
  ArchivePreviewSchema,
  ExpectedSchema,
  ProductAppliedQuerySchema,
  ProductCreateSchema,
  ProductPatchSchema,
  ProductQuerySchema,
  ProductSchema,
} from '@stockroom/contracts';
import type { Request, RequestHandler, Router } from 'express';
import {
  ApiProblem,
  created,
  input,
  listSuccess,
  methods,
  pageMeta,
  queryInput,
  success,
} from '../../http/apiResponse.js';
import {
  requireCapability,
  requireModule,
} from '../../http/middleware/requireCapability.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import { projectProduct } from './productMapper.js';
import { appliedProductQuery, parseProductId } from './productRepository.js';
import {
  archiveProduct,
  createProduct,
  listProductPage,
  patchProduct,
  previewProductArchive,
  readProduct,
} from './productService.js';

function productId(req: Request) {
  const raw = req.params.id;
  const id = parseProductId(typeof raw === 'string' ? raw : undefined);
  if (!id) throw new ApiProblem(404, 'NOT_FOUND', 'The product was not found.');
  return id;
}

export function mountProductRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const write = async (req: Request, res: Parameters<RequestHandler>[1]) => {
    const current = await access.privateRequest(req, res, true);
    requireCapability(current.owner, 'products', 'write');
    access.limiter('business', current.security.workspaceId, 60, 60_000);
    return current;
  };

  const list: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'products');
    const applied = appliedProductQuery(queryInput(req, ProductQuerySchema));
    const { rows, totalRows } = await listProductPage(deps, current, applied);
    listSuccess(
      res,
      ProductSchema,
      ProductAppliedQuerySchema,
      rows.map(projectProduct),
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };
  methods(
    router,
    '/products',
    {
      GET: list,
      HEAD: list,
      POST: async (req, res) => {
        await write(req, res);
        const command = input(req, ProductCreateSchema);
        const record = await createProduct(deps, req, command);
        const product = projectProduct(record);
        created(res, ProductSchema, product, `/api/v1/products/${product.id}`);
      },
    },
    { allowQuery: true },
  );

  const detail: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'products');
    success(res, ProductSchema, projectProduct(await readProduct(deps, current, productId(req))));
  };
  methods(router, '/products/:id', {
    GET: detail,
    HEAD: detail,
    PATCH: async (req, res) => {
      await write(req, res);
      const id = productId(req);
      const patch = input(req, ProductPatchSchema);
      const saved = await patchProduct(deps, req, id, patch);
      success(res, ProductSchema, projectProduct(saved.record), { changed: saved.changed });
    },
  });

  const preview: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'products');
    success(res, ArchivePreviewSchema, await previewProductArchive(deps, current, productId(req)));
  };
  methods(router, '/products/:id/archive-preview', { GET: preview, HEAD: preview });

  methods(router, '/products/:id/archive', {
    POST: async (req, res) => {
      const current = await access.privateRequest(req, res, true);
      requireCapability(current.owner, 'products', 'archive');
      access.limiter('business', current.security.workspaceId, 60, 60_000);
      const id = productId(req);
      const expected = input(req, ExpectedSchema);
      const saved = await archiveProduct(deps, req, id, expected);
      success(res, ProductSchema, projectProduct(saved.record), { changed: saved.changed });
    },
  });
}
