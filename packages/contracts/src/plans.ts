/** Approved simulated catalog; independent of every workspace's base currency. */
export const PLAN_CATALOG = [
  {
    plan: 'starter',
    monthlyMinor: 0,
    currency: 'USD',
    ownerSeats: 1,
    warehouseLimit: 1,
    transfers: false,
    csv: false,
  },
  {
    plan: 'pro',
    monthlyMinor: 2900,
    currency: 'USD',
    ownerSeats: 1,
    warehouseLimit: 3,
    transfers: true,
    csv: true,
  },
] as const;
