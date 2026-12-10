import { date, defineCollection, text } from '../database/definitions.js';

/** The native connect-mongo shape, with no application envelope or timestamps. */
export const sessionDefinition = defineCollection(
  'sessions',
  { _id: text(512), session: { bsonType: 'string' }, expires: date },
  [],
  [{ name: 'expires_1', key: { expires: 1 }, expireAfterSeconds: 0 }],
);
