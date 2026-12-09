import { Long, type Document } from 'mongodb';
import type { Schema } from 'mongoose';

export type IndexDefinition = {
  name: string;
  key: Document;
  unique?: boolean;
  partialFilterExpression?: Document;
  expireAfterSeconds?: number;
};
export type CollectionDefinition = {
  name: string;
  validator: Document;
  indexes: IndexDefinition[];
};
export const oid = { bsonType: 'objectId' };
export const date = { bsonType: 'date' };
export const bool = { bsonType: 'bool' };
export const text = (maxLength: number, pattern?: string): Document => ({
  bsonType: 'string',
  minLength: 1,
  maxLength,
  ...(pattern ? { pattern } : {}),
});
export const enumeration = (...values: string[]): Document => ({
  bsonType: 'string',
  enum: values,
});
export const integer = (min: number, max: number): Document => ({
  bsonType: 'long',
  minimum: Long.fromNumber(min),
  maximum: Long.fromNumber(max),
});
export const qty = integer(0, 1_000_000_000);
export const positiveQty = integer(1, 1_000_000_000);
export const minor = integer(0, 9_000_000_000_000);
export const revision = integer(1, Number.MAX_SAFE_INTEGER);
export const delta = integer(-1_000_000_000, 1_000_000_000);
export const code = text(64, '^[A-Z0-9][A-Z0-9._-]{0,63}$');
export const reference = (prefix = '(?:PO|RC|SO|SH|TR|CT|OP)') =>
  text(27, `^${prefix}-[A-F0-9]{24}$`);
export const object = (properties: Document): Document => ({
  bsonType: 'object',
  required: Object.keys(properties),
  additionalProperties: false,
  properties,
});
export const nullable = (schema: Document): Document => ({ anyOf: [schema, { bsonType: 'null' }] });
export const array = (items: Document, minItems = 0, maxItems = 200): Document => ({
  bsonType: 'array',
  items,
  minItems,
  maxItems,
});
export const actor = {
  oneOf: [
    object({ kind: enumeration('owner'), userId: oid, displayName: text(120) }),
    object({
      kind: enumeration('operator', 'seed'),
      userId: { bsonType: 'null' },
      displayName: text(120),
    }),
  ],
};
export const seed = nullable(
  object({
    datasetKey: text(80, '^[a-z0-9][a-z0-9._-]*$'),
    entityKey: text(160, '^[a-z0-9][a-z0-9._-]*$'),
    version: { bsonType: 'int', minimum: 1 },
  }),
);
export const currency = {
  oneOf: [
    object({
      code: enumeration('INR', 'USD', 'EUR', 'GBP', 'CAD', 'AUD', 'SGD', 'AED'),
      minorUnit: { bsonType: 'int', enum: [2] },
    }),
    object({ code: enumeration('JPY'), minorUnit: { bsonType: 'int', enum: [0] } }),
  ],
};
export const archive = nullable(object({ at: date, actor }));
export const base = {
  _id: oid,
  schemaVersion: { bsonType: 'int', enum: [1] },
  workspaceId: oid,
  createdAt: date,
  createdBy: actor,
  seed,
};
export const mutable = { ...base, updatedAt: date, updatedBy: actor, revision };
export const master = {
  ...mutable,
  status: enumeration('active', 'archived'),
  archived: archive,
  eligibilityRevision: revision,
};
export const archiveConsistent = {
  $eq: [{ $eq: ['$status', 'active'] }, { $eq: ['$archived', null] }],
};

// Arithmetic promotes before multiplying/summing; malformed inputs never throw from $expr.
export const decimal = (input: unknown): Document => ({
  $convert: { input, to: 'decimal', onError: null, onNull: null },
});
export const safeArray = (input: unknown): Document => ({
  $cond: [{ $isArray: input }, input, []],
});
export const map = (input: unknown, value: unknown, as = 'item'): Document => ({
  $map: { input: safeArray(input), as, in: value },
});
export const every = (input: unknown, expression: unknown, as = 'item'): Document => ({
  $allElementsTrue: [map(input, expression, as)],
});
export const size = (input: unknown): Document => ({ $size: safeArray(input) });
export const distinct = (input: unknown, value?: unknown): Document => {
  const values = value === undefined ? safeArray(input) : map(input, value);
  return { $eq: [{ $size: values }, { $size: { $setUnion: [values, []] } }] };
};
export const sum = (input: unknown, value: unknown): Document => ({
  $sum: map(input, decimal(value)),
});
export const flatten = (input: unknown, path: string): Document => ({
  $reduce: {
    input: safeArray(input),
    initialValue: [],
    in: { $concatArrays: ['$$value', safeArray('$$this.' + path)] },
  },
});
export const eq = (left: unknown, right: unknown): Document => ({ $eq: [left, right] });
export const ne = (left: unknown, right: unknown): Document => ({ $ne: [left, right] });
export const and = (...conditions: unknown[]): Document => ({ $and: conditions });
export const or = (...conditions: unknown[]): Document => ({ $or: conditions });
export const when = (condition: unknown, yes: unknown, no: unknown = true): Document => ({
  $cond: [condition, yes, no],
});
export const isNull = (value: unknown) => eq(value, null);
export const present = (value: unknown) => ne(value, null);
export const idReference = (prefix: string, id: string) => ({
  $concat: [
    prefix + '-',
    { $toUpper: { $convert: { input: id, to: 'string', onError: '', onNull: '' } } },
  ],
});
export const withinMinor = (value: unknown) => ({ $lte: [value, decimal(9_000_000_000_000)] });
export const lineIdentity = [
  distinct('$lines', '$$item.lineId'),
  distinct('$lines', '$$item.product.productId'),
];
export const lineAmounts = (quantity: string, price: string) =>
  and(
    every(
      '$lines',
      eq(decimal('$$item.lineAmountMinor'), {
        $multiply: [decimal('$$item.' + quantity), decimal('$$item.' + price)],
      }),
    ),
    withinMinor(sum('$lines', '$$item.lineAmountMinor')),
  );
export const index = (
  name: string,
  key: Document,
  unique = false,
  partialFilterExpression?: Document,
): IndexDefinition => ({
  name,
  key,
  unique,
  ...(partialFilterExpression ? { partialFilterExpression } : {}),
});
export const scopedIndex = (name: string, key: Document, unique = false, partial?: Document) =>
  index(name, { workspaceId: 1, ...key }, unique, partial);

export function defineCollection(
  name: string,
  properties: Document,
  conditions: Document[] = [],
  indexes: IndexDefinition[] = [],
): CollectionDefinition {
  const referencePrefixes: Record<string, string> = {
    purchase_orders: 'PO',
    receipts: 'RC',
    sales_orders: 'SO',
    shipments: 'SH',
    transfers: 'TR',
    stock_counts: 'CT',
  };
  if (referencePrefixes[name])
    conditions = [...conditions, eq('$reference', idReference(referencePrefixes[name], '$_id'))];
  conditions = [...conditions, { $lte: [{ $bsonSize: '$$ROOT' }, 1_048_576] }];
  const validator = conditions.length
    ? { $and: [{ $jsonSchema: object(properties) }, { $expr: and(...conditions) }] }
    : { $jsonSchema: object(properties) };
  if (name !== 'users' && name !== 'sessions')
    indexes = [
      ...indexes,
      index(
        `uq_${name}_seed`,
        {
          ...(name === 'workspaces' ? {} : { workspaceId: 1 }),
          'seed.datasetKey': 1,
          'seed.entityKey': 1,
        },
        true,
        { 'seed.datasetKey': { $type: 'string' }, 'seed.entityKey': { $type: 'string' } },
      ),
    ];
  return { name, validator, indexes };
}

/** Both Mongoose declarations and operator setup use the owning finite manifest. */
export function applyModelDefinition(schema: Schema, definition: CollectionDefinition): void {
  schema.clearIndexes();
  for (const { key, ...options } of definition.indexes) schema.index(key, options);
}
