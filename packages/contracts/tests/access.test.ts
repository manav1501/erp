import { describe, expect, it } from 'vitest';
import {
  BillingSchema,
  BootstrapSchema,
  LoginInputSchema,
  LoginResultSchema,
  MeSchema,
  ProfilePatchSchema,
  WorkspacePatchSchema,
  accessSuccessSchema,
} from '../src/access.js';

describe('access contracts', () => {
  it('exports exact public schemas without accepting unknown fields or raw server secrets', () => {
    expect(
      LoginInputSchema.safeParse({
        email: 'Owner@Example.com',
        password: 'exact-value-password',
      }).success,
    ).toBe(true);
    expect(
      LoginInputSchema.safeParse({
        email: 'owner@example.com',
        password: 'x',
        workspaceId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
      }).success,
    ).toBe(false);
    expect(
      ProfilePatchSchema.safeParse({
        expectedRevision: '1',
        name: 'Ada',
        role: 'owner',
      }).success,
    ).toBe(false);
    expect(
      WorkspacePatchSchema.safeParse({
        expectedRevision: '1',
        plan: 'pro',
      }).success,
    ).toBe(false);

    const billing = BillingSchema.parse({
      plan: 'starter',
      subscriptionMode: 'simulated',
      planRevision: '1',
      lastPlanChange: null,
      ownerSeats: 1,
      activeWarehouses: 0,
      warehouseLimit: 1,
      unfinishedTransfers: { draft: 0, inTransit: 0, total: 0 },
      catalog: [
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
      ],
      downgrade: { state: 'notApplicable', blockers: [] },
    });
    expect(billing.catalog[1].monthlyMinor).toBe(2900);
    expect(
      accessSuccessSchema(BootstrapSchema).safeParse({
        data: {
          csrfToken: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
          sessionKind: 'anonymous',
          expiresAt: '2026-12-08T06:00:00.000Z',
        },
        meta: {
          requestId: '550e8400-e29b-41d4-a716-446655440000',
          applied: {},
          page: null,
          observation: null,
          replayed: null,
          changed: null,
          assignments: [],
          summary: null,
          passwordHash: 'secret',
        },
      }).success,
    ).toBe(false);
  });

  it('rejects oversized passwords and preserves login email normalization', () => {
    const email = LoginInputSchema.parse({
      email: ' Owner@Example.COM ',
      password: 'fifteen-chars!!',
    });
    expect(email.email).toBe('owner@example.com');
    expect(
      LoginInputSchema.safeParse({
        email: 'owner@example.com',
        password: 'x'.repeat(129),
      }).success,
    ).toBe(false);
    expect(LoginResultSchema.shape.context).toBe(MeSchema);
  });
});
