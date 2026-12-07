# Stockroom

Inventory and warehouse ERP proof of concept for small distributors and wholesalers.

## Workspace packages

| Package | Identity | Role |
| --- | --- | --- |
| Root | `@stockroom/workspace` | Tooling orchestration and one lockfile |
| `packages/contracts` | `@stockroom/contracts` | Browser-safe Zod schemas, types, and constants |
| `backend` | `@stockroom/api` | Express API, persistence, and operator scripts |
| `frontend` | `@stockroom/web` | React / Vite web application |

## Toolchain

- Node.js `24.22.1` (see `.node-version`; DEC-020)
- pnpm `10.34.5` (`packageManager` field)
- TypeScript `6.0.3`

Exact application package pins live in [Documents/03_Tech_Stack.md](Documents/03_Tech_Stack.md).

## Common commands

```bash
pnpm install --frozen-lockfile
pnpm run build
pnpm run typecheck
pnpm run lint
pnpm run format:check
pnpm run test:unit
pnpm run test:integration
pnpm run test:e2e
pnpm run dev:web
pnpm run dev:api
```

`pnpm run build` compiles contracts before API and web consumers. Runtime imports must resolve built package exports, not raw `src/`.

## Local database

Development and integration tests use a self-managed MongoDB Community `8.0.38` single-member replica set (`stockroom-local` on `127.0.0.1:27017`). Data and logs stay outside this repository. See `ops/local/` after P01-S02 setup.

## Documentation

Specifications and implementation plans live under [`Documents/`](Documents/README.md).
