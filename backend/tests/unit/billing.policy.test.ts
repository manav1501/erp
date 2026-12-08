import { describe, expect, it } from 'vitest';
import {
  canAdmitTransfer,
  canAdmitWarehouse,
  evaluateDowngrade,
  planEntitlements,
} from '../../src/modules/billing/billingPolicy.js';

describe('billing policy', () => {
  it('exposes the authoritative starter and pro catalog', () => {
    expect(planEntitlements('starter')).toMatchObject({
      monthlyMinor: 0,
      warehouseLimit: 1,
      transfers: false,
      csv: false,
    });
    expect(planEntitlements('pro')).toMatchObject({
      monthlyMinor: 2900,
      warehouseLimit: 3,
      transfers: true,
      csv: true,
    });
  });

  it('evaluates downgrade blockers from usage facts without fabricating history', () => {
    expect(
      evaluateDowngrade({
        plan: 'starter',
        activeWarehouses: 0,
        unfinishedTransfers: { draft: 0, inTransit: 0, total: 0 },
      }).state,
    ).toBe('notApplicable');
    expect(
      evaluateDowngrade({
        plan: 'pro',
        activeWarehouses: 1,
        unfinishedTransfers: { draft: 0, inTransit: 0, total: 0 },
      }).state,
    ).toBe('eligible');
    expect(
      evaluateDowngrade({
        plan: 'pro',
        activeWarehouses: 0,
        unfinishedTransfers: { draft: 1, inTransit: 1, total: 2 },
      }),
    ).toEqual({
      state: 'blocked',
      reasons: ['activeWarehouseCount', 'unfinishedTransfers'],
    });
    expect(canAdmitWarehouse('pro', 2)).toBe(true);
    expect(canAdmitWarehouse('pro', 3)).toBe(false);
    expect(canAdmitTransfer('starter')).toBe(false);
  });
});
