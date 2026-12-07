import { z } from 'zod';

const ObjectIdHex = z.string().regex(/^[0-9a-f]{24}$/);

const OriginSchema = z
  .string()
  .min(1)
  .refine((value) => {
    try {
      const url = new URL(value);
      return (
        url.origin === value &&
        url.username === '' &&
        url.password === '' &&
        (url.protocol === 'http:' || url.protocol === 'https:')
      );
    } catch {
      return false;
    }
  }, 'STOCKROOM_ORIGIN must be a canonical origin');

const EnvSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']),
    STOCKROOM_ENVIRONMENT: z.enum(['local', 'test', 'staging', 'production']),
    PORT: z.coerce.number().int().min(1).max(65535),
    STOCKROOM_ORIGIN: OriginSchema,
    STOCKROOM_SERVE_MODE: z.enum(['open', 'maintenance']),
    STOCKROOM_MONGODB_URI: z.string().min(1).optional(),
    STOCKROOM_DB_NAME: z
      .string()
      .regex(/^[A-Za-z0-9_-]{1,63}$/)
      .optional(),
    STOCKROOM_PRIVATE_WORKSPACE_ID: ObjectIdHex.optional(),
    STOCKROOM_OWNER_USER_ID: ObjectIdHex.optional(),
    STOCKROOM_SESSION_SECRETS: z.string().optional(),
    STOCKROOM_DEMO_ENABLED: z
      .enum(['true', 'false'])
      .optional()
      .transform((value) => value === 'true'),
    STOCKROOM_DEMO_WORKSPACE_ID: ObjectIdHex.optional(),
    STOCKROOM_TRUST_PROXY_MODE: z.enum(['off', 'cidr', 'hops']).default('off'),
    STOCKROOM_LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
    STOCKROOM_RELEASE_ID: z
      .string()
      .regex(/^[A-Za-z0-9._-]{1,80}$/)
      .optional(),
  })
  .superRefine((value, ctx) => {
    if (value.STOCKROOM_SERVE_MODE === 'open') {
      if (!value.STOCKROOM_MONGODB_URI) {
        ctx.addIssue({
          code: 'custom',
          path: ['STOCKROOM_MONGODB_URI'],
          message: 'Required when STOCKROOM_SERVE_MODE=open',
        });
      }
      if (!value.STOCKROOM_DB_NAME) {
        ctx.addIssue({
          code: 'custom',
          path: ['STOCKROOM_DB_NAME'],
          message: 'Required when STOCKROOM_SERVE_MODE=open',
        });
      }
      if (!value.STOCKROOM_SESSION_SECRETS) {
        ctx.addIssue({
          code: 'custom',
          path: ['STOCKROOM_SESSION_SECRETS'],
          message: 'Required when STOCKROOM_SERVE_MODE=open',
        });
      }
      if (!value.STOCKROOM_PRIVATE_WORKSPACE_ID || !value.STOCKROOM_OWNER_USER_ID) {
        ctx.addIssue({
          code: 'custom',
          path: ['STOCKROOM_PRIVATE_WORKSPACE_ID'],
          message: 'Owner/workspace bindings required when STOCKROOM_SERVE_MODE=open',
        });
      }
    }

    if (value.STOCKROOM_DEMO_ENABLED && !value.STOCKROOM_DEMO_WORKSPACE_ID) {
      ctx.addIssue({
        code: 'custom',
        path: ['STOCKROOM_DEMO_WORKSPACE_ID'],
        message: 'Required when STOCKROOM_DEMO_ENABLED=true',
      });
    }

    if (
      value.STOCKROOM_DEMO_ENABLED &&
      value.STOCKROOM_DEMO_WORKSPACE_ID &&
      value.STOCKROOM_PRIVATE_WORKSPACE_ID &&
      value.STOCKROOM_DEMO_WORKSPACE_ID === value.STOCKROOM_PRIVATE_WORKSPACE_ID
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['STOCKROOM_DEMO_WORKSPACE_ID'],
        message: 'Demo workspace must be distinct from private workspace',
      });
    }
  });

export type AppConfig = z.infer<typeof EnvSchema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const knownKeys = new Set([
    'NODE_ENV',
    'PORT',
    'STOCKROOM_ENVIRONMENT',
    'STOCKROOM_ORIGIN',
    'STOCKROOM_SERVE_MODE',
    'STOCKROOM_MONGODB_URI',
    'STOCKROOM_DB_NAME',
    'STOCKROOM_PRIVATE_WORKSPACE_ID',
    'STOCKROOM_OWNER_USER_ID',
    'STOCKROOM_SESSION_SECRETS',
    'STOCKROOM_DEMO_ENABLED',
    'STOCKROOM_DEMO_WORKSPACE_ID',
    'STOCKROOM_TRUST_PROXY_MODE',
    'STOCKROOM_LOG_LEVEL',
    'STOCKROOM_RELEASE_ID',
  ]);

  for (const key of Object.keys(env)) {
    if (key.startsWith('STOCKROOM_') && !knownKeys.has(key) && !key.endsWith('_FILE')) {
      throw new Error(`Unknown STOCKROOM_ environment key: ${key}`);
    }
  }

  const parsed = EnvSchema.safeParse(env);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid configuration: ${details}`);
  }

  return parsed.data;
}
