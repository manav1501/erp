import type { MembershipRole } from '@stockroom/contracts';

export type DashboardEmphasis = {
  title: string;
  description: string;
  highlightLowStock: boolean;
  highlightReceipts: boolean;
  highlightDispatch: boolean;
  movementsLead: boolean;
};

const DEFAULT_DESCRIPTION =
  'Applied scope uses your warehouse filter. Cards share one response observation; drilldowns obtain a new observation.';

export function dashboardEmphasis(
  role: MembershipRole,
  warehouseScoped: boolean,
): DashboardEmphasis {
  const scopeNote = warehouseScoped
    ? 'Your role is limited to assigned warehouses; metrics respect that scope when the API applies it.'
    : DEFAULT_DESCRIPTION;

  switch (role) {
    case 'warehouseManager':
    case 'warehouseOperator':
      return {
        title: 'Warehouse operations',
        description: `Stock health, receiving, and movement activity. ${scopeNote}`,
        highlightLowStock: true,
        highlightReceipts: true,
        highlightDispatch: false,
        movementsLead: true,
      };
    case 'purchasingCoordinator':
      return {
        title: 'Purchasing overview',
        description: `Inbound orders and receivable work. ${scopeNote}`,
        highlightLowStock: false,
        highlightReceipts: true,
        highlightDispatch: false,
        movementsLead: false,
      };
    case 'salesCoordinator':
      return {
        title: 'Fulfillment overview',
        description: `Outbound orders ready to pick and ship. ${scopeNote}`,
        highlightLowStock: false,
        highlightReceipts: false,
        highlightDispatch: true,
        movementsLead: false,
      };
    case 'auditor':
      return {
        title: 'Read-only workspace snapshot',
        description: `Audit-friendly summary of stock and recent movements. ${scopeNote}`,
        highlightLowStock: true,
        highlightReceipts: true,
        highlightDispatch: true,
        movementsLead: true,
      };
    case 'owner':
    default:
      return {
        title: 'Dashboard',
        description: scopeNote,
        highlightLowStock: true,
        highlightReceipts: true,
        highlightDispatch: true,
        movementsLead: false,
      };
  }
}