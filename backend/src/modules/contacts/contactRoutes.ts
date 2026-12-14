import {
  ArchivePreviewSchema,
  ContactAppliedQuerySchema,
  ContactQuerySchema,
  ContactRowSchema,
  ContactSchema,
  CustomerContactRowSchema,
  CustomerContactSchema,
  CustomerCreateSchema,
  CustomerPatchSchema,
  ExpectedSchema,
  SupplierCreateSchema,
  SupplierPatchSchema,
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
import {
  projectCustomer,
  projectCustomerRow,
  projectSupplier,
  projectSupplierRow,
} from './contactMapper.js';
import { appliedContactQuery, parseContactId, type ContactFamily } from './contactRepository.js';
import {
  archiveCustomer,
  archiveSupplier,
  createCustomer,
  createSupplier,
  listContactPage,
  patchCustomer,
  patchSupplier,
  previewContactArchive,
  readContact,
} from './contactService.js';

function contactId(req: Request) {
  const id = parseContactId(typeof req.params.id === 'string' ? req.params.id : undefined);
  if (!id) throw new ApiProblem(404, 'NOT_FOUND', 'The contact was not found.');
  return id;
}

function mountFamily(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
  family: ContactFamily,
  path: '/suppliers' | '/customers',
) {
  const module = family === 'supplier' ? 'suppliers' : 'customers';

  const write = async (req: Request, res: Parameters<RequestHandler>[1]) => {
    const current = await access.privateRequest(req, res, true);
    requireCapability(current.owner, module, 'write');
    access.limiter('business', current.security.workspaceId, 60, 60_000);
    return current;
  };

  const list: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, module);
    const applied = appliedContactQuery(queryInput(req, ContactQuerySchema));
    const { rows, totalRows } = await listContactPage(deps, current, family, applied);
    if (family === 'supplier') {
      listSuccess(
        res,
        ContactRowSchema,
        ContactAppliedQuerySchema,
        rows.map((row) => projectSupplierRow(row)),
        applied,
        pageMeta(applied.page, applied.pageSize, totalRows),
      );
      return;
    }
    listSuccess(
      res,
      CustomerContactRowSchema,
      ContactAppliedQuerySchema,
      rows.map((row) => projectCustomerRow(row as Parameters<typeof projectCustomerRow>[0])),
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };

  methods(
    router,
    path,
    {
      GET: list,
      HEAD: list,
      POST: async (req, res) => {
        await write(req, res);
        if (family === 'supplier') {
          const saved = await createSupplier(deps, req, input(req, SupplierCreateSchema));
          const contact = projectSupplier(saved.record);
          created(res, ContactSchema, contact, `/api/v1/suppliers/${contact.id}`, {
            assignments: saved.assignments,
          });
          return;
        }
        const saved = await createCustomer(deps, req, input(req, CustomerCreateSchema));
        const contact = projectCustomer(saved.record);
        created(res, CustomerContactSchema, contact, `/api/v1/customers/${contact.id}`, {
          assignments: saved.assignments,
        });
      },
    },
    { allowQuery: true },
  );

  const readOne: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, module);
    const record = await readContact(deps, current, family, contactId(req));
    if (family === 'supplier') success(res, ContactSchema, projectSupplier(record));
    else
      success(
        res,
        CustomerContactSchema,
        projectCustomer(record as Parameters<typeof projectCustomer>[0]),
      );
  };

  methods(router, `${path}/:id`, {
    GET: readOne,
    HEAD: readOne,
    PATCH: async (req, res) => {
      await write(req, res);
      if (family === 'supplier') {
        const saved = await patchSupplier(
          deps,
          req,
          contactId(req),
          input(req, SupplierPatchSchema),
        );
        success(res, ContactSchema, projectSupplier(saved.record), { changed: saved.changed });
        return;
      }
      const saved = await patchCustomer(deps, req, contactId(req), input(req, CustomerPatchSchema));
      success(res, CustomerContactSchema, projectCustomer(saved.record), {
        changed: saved.changed,
      });
    },
  });

  methods(router, `${path}/:id/archive-preview`, {
    GET: async (req, res) => {
      const current = await access.privateRequest(req, res);
      requireModule(current.owner, module);
      success(
        res,
        ArchivePreviewSchema,
        await previewContactArchive(deps, current, family, contactId(req)),
      );
    },
  });

  methods(router, `${path}/:id/archive`, {
    POST: async (req, res) => {
      const current = await access.privateRequest(req, res, true);
      requireCapability(current.owner, module, 'archive');
      access.limiter('business', current.security.workspaceId, 60, 60_000);
      if (family === 'supplier') {
        const saved = await archiveSupplier(deps, req, contactId(req), input(req, ExpectedSchema));
        success(res, ContactSchema, projectSupplier(saved.record), { changed: saved.changed });
        return;
      }
      const saved = await archiveCustomer(deps, req, contactId(req), input(req, ExpectedSchema));
      success(
        res,
        CustomerContactSchema,
        projectCustomer(saved.record as Parameters<typeof projectCustomer>[0]),
        {
          changed: saved.changed,
        },
      );
    },
  });
}

export function mountContactRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  mountFamily(router, deps, access, 'supplier', '/suppliers');
  mountFamily(router, deps, access, 'customer', '/customers');
}
