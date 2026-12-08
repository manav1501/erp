import { CURRENCY_CATALOG, CurrencyCodeSchema } from '@stockroom/contracts';
import { InvalidDatabaseTarget } from '../infrastructure/database/target.js';
import {
  inspectOwnerProvision,
  OwnerBindingConflict,
  provisionOwner,
} from '../modules/auth/provisionOwner.js';
import { ownerCommand, readSecret } from './ownerCommand.js';

void ownerCommand(async ({ client, db, binding, mode }) => {
  const email = process.env.STOCKROOM_PROVISION_OWNER_EMAIL;
  if (mode !== 'apply') {
    const state = await inspectOwnerProvision(db, binding, email);
    if (mode === 'verify' && state === 'missing') throw new OwnerBindingConflict();
    return state;
  }
  if (email && (await inspectOwnerProvision(db, binding, email)) === 'unchanged')
    return 'unchanged';
  const code = CurrencyCodeSchema.parse(process.env.STOCKROOM_PROVISION_WORKSPACE_CURRENCY);
  return provisionOwner(
    client,
    db,
    binding,
    {
      email: email ?? '',
      ownerName: process.env.STOCKROOM_PROVISION_OWNER_NAME ?? '',
      workspaceName: process.env.STOCKROOM_PROVISION_WORKSPACE_NAME ?? '',
      timezone: process.env.STOCKROOM_PROVISION_WORKSPACE_TIMEZONE ?? '',
      currency: { code, minorUnit: CURRENCY_CATALOG[code] },
    },
    await readSecret('STOCKROOM_PROVISION_OWNER_PASSWORD'),
  );
}).catch((error: unknown) => {
  console.error(
    error instanceof OwnerBindingConflict
      ? error.message
      : 'Owner provisioning could not complete. Verify the target and current binding.',
  );
  process.exitCode =
    error instanceof InvalidDatabaseTarget ? 2 : error instanceof OwnerBindingConflict ? 3 : 1;
});
