import { InvalidDatabaseTarget } from '../infrastructure/database/target.js';
import { OwnerBindingConflict } from '../modules/auth/provisionOwner.js';
import { inspectRecovery, recoverOwner } from '../modules/auth/recoverOwner.js';
import { ownerCommand, readSecret } from './ownerCommand.js';

void ownerCommand(async ({ client, db, binding, mode }) => {
  if (process.env.STOCKROOM_SERVE_MODE !== 'maintenance') {
    throw new InvalidDatabaseTarget('Recovery requires the maintenance operator profile');
  }
  const version = await inspectRecovery(db, binding);
  if (mode !== 'apply') return 'Current authVersion ' + version;
  const updated = await recoverOwner(
    client,
    db,
    binding,
    await readSecret('STOCKROOM_RECOVERY_PASSWORD'),
    version,
  );
  return 'Credential replaced at authVersion ' + updated;
}).catch((error: unknown) => {
  console.error(
    error instanceof OwnerBindingConflict
      ? error.message
      : 'Owner recovery could not complete. Verify the target and current binding.',
  );
  process.exitCode =
    error instanceof InvalidDatabaseTarget ? 2 : error instanceof OwnerBindingConflict ? 3 : 1;
});
