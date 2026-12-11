import { describe, expect, it } from 'vitest';
import {
  BinCreateSchema,
  CustomerCreateSchema,
  InventoryQuerySchema,
  MovementQuerySchema,
  POQuerySchema,
  ProductCreateSchema,
  ProductPatchSchema,
  ReceiptHistoryQuerySchema,
  SOQuerySchema,
  ShipmentHistoryQuerySchema,
  SupplierCreateSchema,
  WarehouseCreateSchema,
} from '../src/index.js';

const UUID1 = '11111111-1111-4111-8111-111111111111';
const OID1 = '507f1f77bcf86cd799439011';

describe('P03 catalog, contact, location, and read contracts', () => {
  it('normalizes SKU/code to ASCII uppercase and validates ProductPatch currency rules', () => {
    const created = ProductCreateSchema.parse({
      sku: '  pen-blue.01 ',
      name: 'Blue Gel Pen',
      category: 'Writing',
      unit: 'box',
      lowStockThreshold: '10',
      defaultPurchaseCostMinor: '1250',
      defaultSalesPriceMinor: '1500',
      currency: { code: 'INR', minorUnit: 2 },
    });
    expect(created.sku).toBe('PEN-BLUE.01');

    // PATCH with no default price must omit currency
    expect(
      ProductPatchSchema.safeParse({
        expectedRevision: '1',
        name: 'Updated Pen',
        currency: { code: 'INR', minorUnit: 2 },
      }).success,
    ).toBe(false);

    // PATCH with default price requires currency
    expect(
      ProductPatchSchema.safeParse({
        expectedRevision: '1',
        defaultSalesPriceMinor: '1600',
      }).success,
    ).toBe(false);

    expect(
      ProductPatchSchema.safeParse({
        expectedRevision: '1',
        defaultSalesPriceMinor: '1600',
        currency: { code: 'INR', minorUnit: 2 },
      }).success,
    ).toBe(true);
  });

  it('validates contact email normalization, address bounds, and family separation', () => {
    const sup = SupplierCreateSchema.parse({
      businessName: 'Surat Paper Co',
      contactName: 'Asha',
      email: 'Sales@Example.COM',
      phone: '+91-261-5550101',
      addresses: [
        {
          addressId: null,
          clientKey: UUID1,
          label: 'HQ',
          recipient: null,
          line1: 'Ring Road 12',
          line2: null,
          city: 'Surat',
          region: 'GJ',
          postalCode: '395002',
          country: 'IN',
        },
      ],
      primaryAddressRef: { kind: 'new', clientKey: UUID1 },
    });
    expect(sup.email).toBe('Sales@example.com');

    // Supplier rejects defaultShippingAddressRef
    expect(
      SupplierCreateSchema.safeParse({
        businessName: 'Bad',
        contactName: null,
        email: null,
        phone: null,
        addresses: [],
        primaryAddressRef: null,
        defaultShippingAddressRef: null,
      }).success,
    ).toBe(false);

    // Customer accepts defaultShippingAddressRef
    expect(
      CustomerCreateSchema.safeParse({
        businessName: 'Ahmedabad Office Hub',
        contactName: null,
        email: null,
        phone: null,
        addresses: [],
        primaryAddressRef: null,
        defaultShippingAddressRef: null,
      }).success,
    ).toBe(true);
  });

  it('validates warehouse, bin, inventory, movement, and order read queries', () => {
    expect(
      WarehouseCreateSchema.parse({ code: ' wh-srt ', name: 'Surat Main', description: null }).code,
    ).toBe('WH-SRT');
    expect(BinCreateSchema.parse({ code: ' a-01 ', name: null, description: null }).code).toBe(
      'A-01',
    );
    expect(
      InventoryQuerySchema.parse({ productId: OID1, lowStock: 'true', sort: 'available' }).lowStock,
    ).toBe('true');
    expect(
      MovementQuerySchema.parse({ warehouseId: OID1, movementType: 'opening', order: 'asc' }).order,
    ).toBe('asc');
    expect(POQuerySchema.parse({ supplierId: OID1, status: 'issued' }).status).toEqual(['issued']);
    expect(POQuerySchema.parse({ status: ['received', 'issued'] }).status).toEqual([
      'issued',
      'received',
    ]);
    expect(POQuerySchema.safeParse({ status: ['invalid'] }).success).toBe(false);
    expect(POQuerySchema.safeParse({ status: ['issued', 'issued'] }).success).toBe(false);
    expect(ReceiptHistoryQuerySchema.parse({ view: 'history', purchaseOrderId: OID1 }).view).toBe(
      'history',
    );
    expect(SOQuerySchema.parse({ customerId: OID1, status: 'confirmed' }).status).toEqual([
      'confirmed',
    ]);
    expect(ShipmentHistoryQuerySchema.parse({ view: 'history', customerId: OID1 }).view).toBe(
      'history',
    );
  });
});
