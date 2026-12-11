import { domainId, type DomainIdentities } from '../workspaces/domainIdentities.js';
import { createHash } from 'node:crypto';
import {
  ActionInputSchemas,
  ActionSchema,
  IdSchema,
  KeySchema,
  type Action,
  type ActionInput,
} from '@stockroom/contracts';
import type { ObjectId } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';

function validUnicode(value: string): void {
  for (const point of value) {
    const code = point.codePointAt(0)!;
    if (code >= 0xd800 && code <= 0xdfff)
      throw new ApiProblem(422, 'INPUT_INVALID', 'Invalid Unicode in command intent.');
  }
}
function keyOrder(a: string, b: string): number {
  const left = Array.from(a, (value) => value.codePointAt(0)!);
  const right = Array.from(b, (value) => value.codePointAt(0)!);
  for (let i = 0; i < Math.min(left.length, right.length); i++) {
    if (left[i] !== right[i]) return left[i]! - right[i]!;
  }
  return left.length - right.length;
}
export function canonicalIntentJson(value: unknown, seen = new Set<object>()): string {
  if (value === null || typeof value === 'boolean') return JSON.stringify(value);
  if (typeof value === 'string') {
    validUnicode(value);
    return JSON.stringify(value);
  }
  if (typeof value === 'number' && Number.isSafeInteger(value)) return JSON.stringify(value);
  if (typeof value !== 'object' || value === null || seen.has(value))
    throw new ApiProblem(422, 'INPUT_INVALID', 'Command intent must be finite JSON.');
  seen.add(value);
  try {
    if (Array.isArray(value)) {
      if (Object.keys(value).length !== value.length)
        throw new ApiProblem(422, 'INPUT_INVALID', 'Sparse command arrays are invalid.');
      return '[' + value.map((item: unknown) => canonicalIntentJson(item, seen)).join(',') + ']';
    }
    if (Object.getPrototypeOf(value) !== Object.prototype && Object.getPrototypeOf(value) !== null)
      throw new ApiProblem(422, 'INPUT_INVALID', 'Command intent must use plain objects.');
    const object = value as Record<string, unknown>;
    return (
      '{' +
      Object.keys(object)
        .sort(keyOrder)
        .map((key) => {
          validUnicode(key);
          return JSON.stringify(key) + ':' + canonicalIntentJson(object[key], seen);
        })
        .join(',') +
      '}'
    );
  } finally {
    seen.delete(value);
  }
}
export function freezeValue<T>(value: T): T {
  if (value && typeof value === 'object') {
    for (const child of Object.values(value)) freezeValue(child);
    Object.freeze(value);
  }
  return value;
}
export type FrozenPosting<A extends Action = Action> = Readonly<{
  action: A;
  workspaceId: string;
  sourceId: string;
  operationKey: string;
  input: ActionInput<A>;
  intentVersion: 1;
  intentDigest: string;
  operationId: ObjectId;
  effectIds: readonly ObjectId[];
  balanceIds: readonly ObjectId[];
  identities: Readonly<{
    receiptId: ObjectId;
    shipmentId: ObjectId;
    salesOrderEventId: ObjectId;
    lineIds: readonly ObjectId[];
    contributionIds: readonly ObjectId[];
    reservationIds: readonly ObjectId[];
  }>;
}>;
export function verifyFrozenPosting(frozen: FrozenPosting): void {
  const action = ActionSchema.parse(frozen.action);
  const input = ActionInputSchemas[action].parse(frozen.input);
  IdSchema.parse(frozen.workspaceId);
  IdSchema.parse(frozen.sourceId);
  KeySchema.parse(frozen.operationKey);
  const digest = createHash('sha256')
    .update(
      canonicalIntentJson({
        intentVersion: 1,
        workspaceId: frozen.workspaceId,
        action,
        sourceId: frozen.sourceId,
        input,
      }),
      'utf8',
    )
    .digest('hex');
  if (
    frozen.intentVersion !== 1 ||
    digest !== frozen.intentDigest ||
    canonicalIntentJson(input) !== canonicalIntentJson(frozen.input) ||
    (action === 'opening.post' && frozen.sourceId !== frozen.operationId.toHexString())
  )
    throw new ApiProblem(422, 'INPUT_INVALID', 'The frozen command was modified.');
}
export function freezePosting<A extends Action>(
  descriptor: {
    action: A;
    workspaceId: string;
    sourceId: string;
    operationKey: string;
    input: unknown;
    operationId?: ObjectId;
  },
  identities?: DomainIdentities,
): FrozenPosting<A> {
  const allocate = (kind: string, key = 'source') =>
    identities ? identities.allocate(kind, key) : domainId(kind, key);
  const action = ActionSchema.parse(descriptor.action);
  const workspaceId = IdSchema.parse(descriptor.workspaceId);
  const sourceId = IdSchema.parse(descriptor.sourceId);
  const operationKey = KeySchema.parse(descriptor.operationKey);
  const input = ActionInputSchemas[action].parse(descriptor.input) as ActionInput<A>;
  const intent = { intentVersion: 1, workspaceId, action, sourceId, input };
  const intentDigest = createHash('sha256')
    .update(canonicalIntentJson(intent), 'utf8')
    .digest('hex');
  // Driver identity objects remain immutable by convention; recursively freezing typed BSON buffers is invalid.
  const operationId = descriptor.operationId ?? allocate('posting_operations');
  if (action === 'opening.post' && sourceId !== operationId.toHexString())
    throw new ApiProblem(
      422,
      'INPUT_INVALID',
      'Opening source must be its preallocated operation.',
    );
  return Object.freeze({
    action: descriptor.action,
    workspaceId,
    sourceId,
    operationKey,
    input: freezeValue(input),
    intentVersion: 1,
    intentDigest,
    operationId,
    effectIds: Object.freeze(
      Array.from({ length: 200 }, (_, i) => allocate('stock_movements', String(i))),
    ),
    balanceIds: Object.freeze(
      Array.from({ length: 200 }, (_, i) => allocate('stock_balances', String(i))),
    ),
    identities: Object.freeze({
      receiptId: allocate('receipts'),
      shipmentId: allocate('shipments'),
      salesOrderEventId: allocate('sales_order_events'),
      lineIds: Object.freeze(
        Array.from({ length: 100 }, (_, i) => allocate('embedded.line', String(i))),
      ),
      contributionIds: Object.freeze(
        Array.from({ length: 200 }, (_, i) => allocate('embedded.placement', String(i))),
      ),
      reservationIds: Object.freeze(
        Array.from({ length: 200 }, (_, i) => allocate('reservations', String(i))),
      ),
    }),
  });
}
