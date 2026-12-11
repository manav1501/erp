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

Development and integration tests use MongoDB Community `8.0.38` on the single-member `stockroom-local` replica set at `127.0.0.1:27017`. Data and logs stay outside the repository. See [the local replica-set and synthetic owner procedures](ops/local/README.md).

Run `pnpm run build` before `pnpm run test:integration` and `pnpm run test:e2e`. The restart check uses the compiled API. The authenticated browser tests start a loopback application and use a fresh synthetic database for each test. Use `pnpm exec playwright install chromium firefox webkit` to install the matching Playwright engines. The `chrome` and `edge` projects also use their installed desktop browser channels.

## Documentation

Deployment configuration and operator tooling are prepared under [native release preparation](ops/deployment/README.md), with [protected recovery instructions](ops/deployment/RECOVERY.md) and a [developer/portfolio walkthrough draft](ops/deployment/WALKTHROUGH.md). These are preparation artifacts; no deployment or recovery qualification is implied. Tests, evidence, actual screenshots and release acceptance belong to Phase 14. The API serves the compiled frontend at the same production origin after `pnpm build`.

Specifications and implementation plans live under [`Documents/`](Documents/README.md).
