import { MasterOperationsProvider } from '../src/app/providers/MasterOperations';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AccessContext, type Access } from '../src/app/providers/AccessContext';
import { StockContextSection } from '../src/features/inventory/StockContextSection';
import { ContactFormPage } from '../src/pages/private/contacts/ContactFormPage';

vi.mock('../src/lib/api/catalogApi', () => ({
  catalogApi: () => ({
    getContact: vi.fn(),
    createContact: vi.fn(),
    updateContact: vi.fn(),
    listInventory: vi.fn().mockResolvedValue({
      data: [
        {
          displayKey: 'p1:w1:zero',
          balanceId: null,
          product: {
            productId: 'p1',
            sku: 'PEN-01',
            name: 'Gel Pen',
            unit: 'each',
            status: 'active',
          },
          warehouse: { warehouseId: 'w1', code: 'SUR', name: 'Surat', status: 'active' },
          bin: null,
          onHand: 0,
          reserved: 0,
          available: 0,
          reorderPoint: 5,
          lowStock: true,
          revision: null,
          updatedAt: null,
          origin: 'warehouseZero',
        },
      ],
      meta: {
        page: {
          number: 1,
          pageSize: 20,
          totalRows: 1,
          totalPages: 1,
          hasNext: false,
          hasPrevious: false,
        },
        pageSize: 20,
        total: 1,
        totalPages: 1,
        hasNext: false,
        hasPrevious: false,
        sort: 'productSku',
        order: 'asc',
        summary: {
          scope: 'visibleGroupsFullMatch',
          rowCount: 1,
          onHandTotal: 0,
          reservedTotal: 0,
          availableTotal: 0,
          lowStockCount: 1,
          warehouseContext: [
            {
              productId: 'p1',
              warehouseId: 'w1',
              incomingPurchases: 10,
              inboundTransit: 0,
              outboundTransit: 0,
            },
          ],
        },
      },
    }),
    listMovements: vi.fn().mockResolvedValue({
      data: [],
      meta: {
        page: {
          number: 1,
          pageSize: 20,
          totalRows: 1,
          totalPages: 1,
          hasNext: false,
          hasPrevious: false,
        },
        pageSize: 20,
        total: 0,
        totalPages: 1,
        hasNext: false,
        hasPrevious: false,
        sort: 'occurredAt',
        order: 'desc',
        summary: { scope: 'fullMatch', movementCount: 0, netDelta: 0 },
      },
    }),
  }),
}));

const mockAccess: Access = {
  phase: 'private',
  me: {
    mode: 'private',
    sessionExpiresAt: new Date(Date.now() + 600000).toISOString(),
    owner: {
      id: '507f1f77bcf86cd799439011',
      name: 'Owner User',
      email: 'owner@example.test',
      role: 'owner',
      status: 'active',
      membershipStatus: 'active',
      revision: '1',
    },
    workspace: {
      id: '507f1f77bcf86cd799439012',
      name: 'Acme Supply',
      currency: { code: 'INR', minorUnit: 2 },
      currencyLocked: false,
      timezone: 'Asia/Kolkata',
      plan: 'starter',
      subscriptionMode: 'simulated',
      status: 'active',
      revision: '1',
      planRevision: '1',
    },
  },
  epoch: 1,
  retry: vi.fn(async () => {}),
  enter: vi.fn(async () => {}),
  login: vi.fn(async () => {}),
  logout: vi.fn(async () => {}),
  token: vi.fn(async () => 'csrf-token'),
  clearToken: vi.fn(),
  privateApi: vi.fn() as unknown as Access['privateApi'],
  current: () => true,
  updateMe: vi.fn(),
};

describe('Phase 03 catalog forms and stock context', () => {
  it('supports adding/removing addresses and customer-only default shipping selection', () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const supplierView = render(
      <AccessContext.Provider value={mockAccess}>
        <QueryClientProvider client={client}>
          <MemoryRouter initialEntries={['/app/suppliers/new']}>
            <MasterOperationsProvider>
              <Routes>
                <Route
                  path="/app/suppliers/new"
                  element={<ContactFormPage family="suppliers" mode="create" />}
                />
              </Routes>
            </MasterOperationsProvider>
          </MemoryRouter>
        </QueryClientProvider>
      </AccessContext.Provider>,
    );

    expect(screen.getByRole('group', { name: /Addresses \(0 \/ 10\)/i })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Add address' }));
    expect(screen.getByRole('group', { name: /Addresses \(1 \/ 10\)/i })).toBeTruthy();
    expect(screen.queryByLabelText('Default shipping address')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Remove address' }));
    expect(screen.getByRole('group', { name: /Addresses \(0 \/ 10\)/i })).toBeTruthy();
    supplierView.unmount();

    render(
      <AccessContext.Provider value={mockAccess}>
        <QueryClientProvider client={client}>
          <MemoryRouter initialEntries={['/app/customers/new']}>
            <MasterOperationsProvider>
              <Routes>
                <Route
                  path="/app/customers/new"
                  element={<ContactFormPage family="customers" mode="create" />}
                />
              </Routes>
            </MasterOperationsProvider>
          </MemoryRouter>
        </QueryClientProvider>
      </AccessContext.Provider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Add address' }));
    expect(screen.getByLabelText('Default shipping address')).toBeTruthy();
  });

  it('renders canonical warehouseZero stock and keeps incoming stock separate', async () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <AccessContext.Provider value={mockAccess}>
        <QueryClientProvider client={client}>
          <MemoryRouter>
            <StockContextSection productId="p1" />
          </MemoryRouter>
        </QueryClientProvider>
      </AccessContext.Provider>,
    );

    expect(await screen.findByText(/No bin balances \(known zero\)/i)).toBeTruthy();
    expect(screen.getByText(/incoming purchases 10; transit inbound 0, outbound 0/)).toBeTruthy();
    expect(screen.getByText(/No posted stock movements recorded yet/i)).toBeTruthy();
  });
});
