export {
  formatDateOnly as dateBaseline,
  formatMoneyInput as moneyBaseline,
  formatQuantity as quantityBaseline,
} from '../../lib/formatters';

/** Compare raw editor values; empty, explicit zero and invalid text are distinct. */
export function isDirty<T extends Record<string, string>>(baseline: T, draft: T): boolean {
  return Object.keys(baseline).some((field) => baseline[field] !== draft[field]);
}
