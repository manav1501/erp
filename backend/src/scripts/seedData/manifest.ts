import { createHash } from 'node:crypto';
import { ObjectId } from 'mongodb';
import * as C from '@stockroom/contracts';
import { demoIdentity, demoCreation, type SeedIdentityKind } from './seedIdentity.js';
import { DEMO_OPERATIONS } from './operationRegistry.js';
import {
  freezePosting,
  freezeValue,
  type FrozenPosting,
} from '../../modules/inventory/postingIntent.js';
import type { DomainIdentities } from '../../modules/workspaces/domainIdentities.js';

export const SAMPLE_CURRENCY = { code: 'INR', minorUnit: 2 } as const;
const nn = (n: number) => String(n).padStart(2, '0');
export const PRODUCTS = [
  ['PEN-BLUE', 'Blue Ballpoint Pen Pack', 'Stationery', 'pack', 10, 1200, 1800],
  ['A4-PAPER', 'A4 Copy Paper', 'Paper', 'ream', 5, 22000, 28000],
  ['NOTE-A5', 'A5 Notebook', 'Stationery', 'piece', 8, 4500, 6500],
  ['FILE-A4', 'A4 Document File', 'Filing', 'piece', 6, 2500, 4000],
  ['STAPLER', 'Desktop Stapler', 'Desk Accessories', 'piece', 3, 9000, 13000],
  ['CLIP-BOX', 'Binder Clip Box', 'Stationery', 'box', 4, 1800, 2600],
  ['TAPE-CLR', 'Clear Adhesive Tape', 'Stationery', 'roll', 5, 3500, 5000],
  ['MARKER-BLK', 'Black Whiteboard Marker', 'Stationery', 'piece', 4, 3000, 4500],
  ['USB-32GB', 'Sample 32 GB USB Drive', 'Digital Accessories', 'piece', 2, 28000, 39000],
  ['DESK-ORG', 'Desktop Organizer', 'Desk Accessories', 'piece', 2, 16000, 24000],
  ['LABEL-PACK', 'Label Sticker Pack', 'Stationery', 'pack', 0, 6000, 8500],
  ['LEGACY-TRAY', 'Legacy Document Tray', 'Filing', 'piece', 0, 10000, 15000],
] as const;
export const CONTACTS = [
  [
    'supplier',
    's01',
    'Sample Stationery Supply',
    'Sample Supplier One',
    'supplier-one@example.com',
    'DEMO-0001',
    'Surat',
  ],
  [
    'supplier',
    's02',
    'Sample Desk Goods Supply',
    'Sample Supplier Two',
    'supplier-two@example.com',
    'DEMO-0002',
    'Ahmedabad',
  ],
  ['supplier', 's03', 'Sample Retired Supplier', null, null, null, null],
  [
    'customer',
    'c01',
    'Sample River Office',
    'Sample Customer One',
    'customer-one@example.com',
    'DEMO-0101',
    'Surat',
  ],
  [
    'customer',
    'c02',
    'Sample Metro Office',
    'Sample Customer Two',
    'customer-two@example.com',
    'DEMO-0102',
    'Ahmedabad',
  ],
  [
    'customer',
    'c03',
    'Sample Campus Stores',
    'Sample Customer Three',
    'customer-three@example.com',
    'DEMO-0103',
    'Surat',
  ],
  ['customer', 'c04', 'Sample Retired Customer', null, null, null, null],
] as const;
export const OPENING = [
  [2, 'srt-a01', 40],
  [2, 'amd-a01', 8],
  [3, 'srt-a01', 25],
  [3, 'srt-a02', 15],
  [3, 'amd-a01', 12],
  [4, 'srt-a02', 20],
  [4, 'amd-a02', 6],
  [5, 'srt-b01', 10],
  [5, 'amd-b01', 2],
  [6, 'srt-a01', 30],
  [6, 'amd-a01', 10],
  [7, 'srt-a02', 18],
  [7, 'amd-a02', 7],
  [8, 'srt-b01', 12],
  [8, 'amd-b01', 4],
  [9, 'srt-b01', 6],
  [9, 'amd-b01', 2],
  [10, 'srt-b01', 8],
  [10, 'amd-b01', 1],
] as const;
export type SeedStep = {
  key: string;
  command:
    | 'root'
    | 'warehouse'
    | 'bin'
    | 'product'
    | 'supplier'
    | 'customer'
    | 'archiveProduct'
    | 'archiveBin'
    | 'archiveSupplier'
    | 'archiveCustomer'
    | 'po'
    | 'so'
    | 'transfer'
    | 'count'
    | 'countSave'
    | 'countReview'
    | 'countCancel'
    | 'price'
    | 'post';
  collection: string;
  entityKey: string;
  id: ObjectId;
  parentId?: ObjectId;
  input: unknown;
  identities: DomainIdentities;
  frozen?: FrozenPosting;
  /** Immutable identity and material postcondition. Later declared transitions retain these facts. */
  proof: Readonly<Record<string, unknown>>;
};
export function compileDemoManifest(root: string) {
  C.IdSchema.parse(root);
  const records = new Map<string, { kind: SeedIdentityKind; key: string; id: ObjectId }>();
  const id = (kind: SeedIdentityKind, key: string) => {
    const token = `${kind}:${key}`;
    const previous = records.get(token);
    if (previous) return previous.id;
    const value = demoIdentity(root, kind, key);
    if ([...records.values()].some((r) => r.id.equals(value)))
      throw new Error('Seed identity collision');
    records.set(token, { kind, key, id: value });
    return value;
  };
  const hex = (kind: SeedIdentityKind, key: string) => id(kind, key).toHexString();
  const row = (key: string) => {
    const h = createHash('sha256').update(`stockroom-seed-row:${root}:${key}`).digest('hex');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
  };
  const product = (n: number, revision = '2') => ({
    mode: 'select' as const,
    productId: hex('products', `product.p${nn(n)}`),
    expectedRevision: revision,
  });
  const warehouse = (w: string) => ({
    mode: 'select' as const,
    warehouseId: hex('warehouses', `warehouse.${w}`),
    expectedRevision: '1',
  });
  const bin = (b: string) => ({
    mode: 'select' as const,
    binId: hex('bins', `bin.${b}`),
    expectedRevision: '1',
  });
  const balanceKey = (p: number, b: string) =>
    `balance.p${nn(p)}-${b.slice(0, 3)}-${b.slice(4, 5)}${b.slice(5)}`;
  const balanceId = (p: number, b: string) => id('stock_balances', balanceKey(p, b));
  const steps: SeedStep[] = [];
  function add(
    command: SeedStep['command'],
    kind: SeedIdentityKind | 'workspaces',
    key: string,
    input: unknown,
    proof: Record<string, unknown>,
    bindings: [string, string, SeedIdentityKind, string][] = [],
    parentId?: ObjectId,
  ) {
    const sourceId = kind === 'workspaces' ? new ObjectId(root) : id(kind, key);
    const slots = new Map(
      bindings.map(([k, slot, actualKind, actualKey]) => [
        `${k}:${slot}`,
        id(actualKind, actualKey),
      ]),
    );
    if (kind !== 'workspaces') slots.set(`${kind}:source`, sourceId);
    const factory: DomainIdentities = {
      allocate: (k, slot) =>
        slots.get(`${k}:${slot}`) ??
        demoIdentity(
          root,
          'embedded.line',
          `unused.${key}.${k.replaceAll('_', '-').replaceAll('.', '-')}.${slot.replaceAll('-', '').toLowerCase()}`,
        ),
      provenance: (value) => {
        if (value.toHexString() === root) return demoCreation('workspace.sample');
        const found = [...records.values()].find((r) => r.id.equals(value));
        if (!found) throw new Error('Undeclared seed effect identity');
        return demoCreation(found.key);
      },
    };
    const step: SeedStep = {
      key: `${command}:${key}`,
      command,
      collection: kind,
      entityKey: key,
      id: sourceId,
      input,
      proof,
      identities: factory,
      ...(parentId ? { parentId } : {}),
    };
    steps.push(step);
    return step;
  }
  add('root', 'workspaces', 'workspace.sample', null, {
    name: 'Stockroom Sample Office Supplies',
    kind: 'demo',
    status: 'active',
    plan: 'pro',
    timezone: 'Asia/Kolkata',
    currency: SAMPLE_CURRENCY,
  });
  for (const [w, name] of [
    ['srt', 'Surat'],
    ['amd', 'Ahmedabad'],
  ])
    add(
      'warehouse',
      'warehouses',
      `warehouse.${w}`,
      C.WarehouseCreateSchema.parse({
        code: w!.toUpperCase(),
        name,
        description: `Sample ${name} distribution warehouse`,
      }),
      { code: w!.toUpperCase(), name },
    );
  for (const [w, codes] of [
    ['srt', ['a01', 'a02', 'b01', 'z99']],
    ['amd', ['a01', 'a02', 'b01']],
  ] as const)
    for (const code of codes) {
      const name = {
        a01: 'Primary stationery',
        a02: 'Secondary stationery',
        b01: 'Desk accessories',
        z99: 'Unused legacy bin',
      }[code];
      const b = `${w}-${code}`;
      add(
        'bin',
        'bins',
        `bin.${b}`,
        C.BinCreateSchema.parse({
          code: `${code[0]!.toUpperCase()}-${code.slice(1)}`,
          name,
          description: 'Synthetic sample bin',
        }),
        {
          warehouseId: id('warehouses', `warehouse.${w}`),
          code: `${code[0]!.toUpperCase()}-${code.slice(1)}`,
          name,
        },
        [],
        id('warehouses', `warehouse.${w}`),
      );
    }
  PRODUCTS.forEach(([sku, name, category, unit, threshold, cost, price], i) => {
    const input = C.ProductCreateSchema.parse({
      sku,
      name,
      category,
      unit,
      lowStockThreshold: String(threshold),
      defaultPurchaseCostMinor: String(cost),
      defaultSalesPriceMinor: String(price),
      currency: SAMPLE_CURRENCY,
    });
    add('product', 'products', `product.p${nn(i + 1)}`, input, {
      sku,
      name,
      category,
      unit,
      lowStockThreshold: threshold,
      defaultPurchaseCostMinor: cost,
      ...(i === 0 ? {} : { defaultSalesPriceMinor: price }),
      currency: SAMPLE_CURRENCY,
    });
  });
  for (const [family, alias, businessName, contactName, email, phone, city] of CONTACTS) {
    const key = `${family}.${alias}`,
      clientKey = row(`${key}.main`),
      ref = city ? { kind: 'new', clientKey } : null;
    const input = {
      businessName,
      contactName,
      email,
      phone,
      addresses: city
        ? [
            {
              addressId: null,
              clientKey,
              label: 'Sample destination',
              recipient: contactName,
              line1: 'Sample address - not deliverable',
              line2: null,
              city,
              region: 'Gujarat',
              postalCode: null,
              country: 'IN',
            },
          ]
        : [],
      primaryAddressRef: ref,
      ...(family === 'customer' ? { defaultShippingAddressRef: alias === 'c03' ? null : ref } : {}),
    };
    add(
      family,
      family === 'supplier' ? 'suppliers' : 'customers',
      key,
      (family === 'supplier' ? C.SupplierCreateSchema : C.CustomerCreateSchema).parse(input),
      { businessName, contactName, email, phone },
      [['embedded.address', clientKey, 'embedded.address', `${key}.main`]],
    );
  }
  add(
    'archiveBin',
    'bins',
    'bin.srt-z99',
    { expectedRevision: '1' },
    { status: 'archived', revision: 2 },
    [],
    id('warehouses', 'warehouse.srt'),
  );
  add(
    'archiveProduct',
    'products',
    'product.p12',
    { expectedRevision: '1' },
    { status: 'archived', revision: 2 },
  );
  add(
    'archiveSupplier',
    'suppliers',
    'supplier.s03',
    { expectedRevision: '1' },
    { status: 'archived', revision: 2 },
  );
  add(
    'archiveCustomer',
    'customers',
    'customer.c04',
    { expectedRevision: '1' },
    { status: 'archived', revision: 2 },
  );
  function post(
    n: number,
    extra: Record<string, unknown> = {},
    tuples: readonly (readonly [number, string])[] = [],
    receiptKey?: string,
  ) {
    const registry = DEMO_OPERATIONS[n - 1]!,
      opKey = `operation.op${nn(n)}`,
      opId = id('posting_operations', opKey);
    const alias = registry.sourceAlias.toLowerCase();
    const sourceKind = alias.startsWith('po')
      ? 'purchase_orders'
      : alias.startsWith('so')
        ? 'sales_orders'
        : alias.startsWith('tr')
          ? 'transfers'
          : 'stock_counts';
    const sourceKey = alias.startsWith('po')
      ? `po.${alias}`
      : alias.startsWith('so')
        ? `so.${alias}`
        : alias.startsWith('tr')
          ? `transfer.${alias}`
          : `count.${alias}`;
    const input = {
      ...(registry.expectedRevision ? { expectedRevision: registry.expectedRevision } : {}),
      ...extra,
    };
    const bindings: [string, string, SeedIdentityKind, string][] = [
      ['posting_operations', 'source', 'posting_operations', opKey],
    ];
    for (let i = 0; i < tuples.length; i++) {
      bindings.push(['stock_balances', String(i), 'stock_balances', balanceKey(...tuples[i]!)]);
      bindings.push([
        'stock_movements',
        String(i),
        'stock_movements',
        `movement.op${nn(n)}-c${String(i + 1).padStart(3, '0')}`,
      ]);
    }
    if (receiptKey) {
      bindings.push(
        ['receipts', 'source', 'receipts', receiptKey],
        ['embedded.line', '0', 'embedded.line', `${receiptKey}.l01`],
      );
      for (let i = 0; i < tuples.length; i++)
        bindings.push([
          'embedded.placement',
          String(i),
          'embedded.placement',
          `${receiptKey}.l01.p${nn(i + 1)}`,
        ]);
    }
    if (registry.action.startsWith('sales.')) {
      bindings.push([
        'sales_order_events',
        'source',
        'sales_order_events',
        `event.${alias}-r${Number(registry.expectedRevision) + 1}`,
      ]);
      if (registry.action === 'sales.confirm')
        for (let i = 0; i < tuples.length; i++)
          bindings.push(
            ['embedded.placement', String(i), 'embedded.allocation', `so.${alias}.a${nn(i + 1)}`],
            ['reservations', String(i), 'reservations', `reservation.${alias}-a${nn(i + 1)}`],
          );
      if (registry.action === 'sales.ship') {
        bindings.push(
          ['shipments', 'source', 'shipments', `shipment.${alias}`],
          ['embedded.line', '0', 'embedded.line', `shipment.${alias}.l01`],
        );
      }
    }
    if (registry.action === 'transfer.receive')
      bindings.push(['embedded.placement', '0', 'embedded.placement', `${sourceKey}.l01.p01`]);
    const step = add(
      'post',
      'posting_operations',
      opKey,
      input,
      { action: registry.action, status: 'accepted', intentVersion: 1 },
      bindings,
    );
    // Allocate under exactly the same server-only factory used by execution.
    const factory = step.identities;
    // freezePosting accepts an internal ID allocation port via the scoped factory, never an HTTP field.
    step.frozen = freezePosting(
      {
        action: registry.action,
        workspaceId: root,
        sourceId: n === 1 ? opId.toHexString() : hex(sourceKind, sourceKey),
        operationKey: registry.operationKey,
        input,
        operationId: opId,
      },
      factory,
    );
    return step;
  }
  const openingLines = OPENING.map(([p, b, quantity], i) => ({
    lineId: hex('embedded.line', `operation.op01.l${nn(i + 1)}`),
    product: { productId: product(p, '1').productId, expectedRevision: '1' },
    warehouse: { warehouseId: warehouse(b.slice(0, 3)).warehouseId, expectedRevision: '1' },
    bin: { binId: bin(b).binId, expectedRevision: '1' },
    quantity: String(quantity),
  }));
  post(
    1,
    { reason: 'Sample initial stock - reviewed office accessories dataset.', lines: openingLines },
    OPENING.map(([p, b]) => [p, b] as const),
  );
  function po(
    n: number,
    s: number,
    w: string,
    day: string,
    p: number,
    quantity: number,
    cost: number,
  ) {
    const key = `po.po${nn(n)}`,
      clientKey = row(`${key}.l01`);
    add(
      'po',
      'purchase_orders',
      key,
      C.POCreateSchema.parse({
        supplier: {
          mode: 'select',
          partyId: hex('suppliers', `supplier.s${nn(s)}`),
          expectedRevision: '1',
          addressId: hex('embedded.address', `supplier.s${nn(s)}.main`),
        },
        warehouse: warehouse(w),
        expectedDate: `2026-12-${day}`,
        currency: SAMPLE_CURRENCY,
        lines: [
          {
            lineId: null,
            clientKey,
            product: product(p, n === 1 ? '1' : '2'),
            ordered: String(quantity),
            unitCostMinor: String(cost),
          },
        ],
      }),
      {
        supplier: { partyId: id('suppliers', `supplier.s${nn(s)}`) },
        warehouse: { warehouseId: id('warehouses', `warehouse.${w}`) },
        expectedDate: `2026-12-${day}`,
      },
      [['embedded.line', clientKey, 'embedded.line', `${key}.l01`]],
    );
  }
  function receive(
    op: number,
    order: number,
    p: number,
    placements: [string, number][],
    receipt: string,
  ) {
    post(
      op,
      {
        lines: [
          {
            purchaseOrderLineId: hex('embedded.line', `po.po${nn(order)}.l01`),
            received: String(placements.reduce((a, b) => a + b[1], 0)),
            placements: placements.map(([b, q]) => ({ bin: bin(b), quantity: String(q) })),
          },
        ],
      },
      placements.map(([b]) => [p, b]),
      receipt,
    );
  }
  function so(n: number, c: number, w: string, day: string, lines: [number, number, number][]) {
    const key = `so.so${nn(n)}`;
    const bindings: [string, string, SeedIdentityKind, string][] = [
      ['sales_order_events', 'draft', 'sales_order_events', `event.so${nn(n)}-r1`],
    ];
    const inputLines = lines.map(([p, q, price], i) => {
      const clientKey = row(`${key}.l${nn(i + 1)}`);
      bindings.push(['embedded.line', clientKey, 'embedded.line', `${key}.l${nn(i + 1)}`]);
      return {
        lineId: null,
        clientKey,
        product: product(p),
        quantity: String(q),
        unitPriceMinor: String(price),
      };
    });
    add(
      'so',
      'sales_orders',
      key,
      C.SOCreateSchema.parse({
        customer: {
          mode: 'select',
          partyId: hex('customers', `customer.c${nn(c)}`),
          expectedRevision: '1',
          addressId: n === 8 ? null : hex('embedded.address', `customer.c${nn(c)}.main`),
        },
        warehouse: warehouse(w),
        shipDate: `2026-12-${day}`,
        currency: SAMPLE_CURRENCY,
        lines: inputLines,
      }),
      { customer: { partyId: id('customers', `customer.c${nn(c)}`) }, shipDate: `2026-12-${day}` },
      bindings,
    );
  }
  function confirm(op: number, n: number, allocations: [number, string, number][]) {
    post(
      op,
      {
        allocations: allocations.map(([p, b, q], i) => ({
          salesOrderLineId: hex('embedded.line', `so.so${nn(n)}.l${nn(i + 1)}`),
          productId: product(p).productId,
          binId: bin(b).binId,
          binRevision: '1',
          balanceId: balanceId(p, b).toHexString(),
          balanceRevision: '2',
          quantity: String(q),
        })),
      },
      allocations.map(([p, b]) => [p, b]),
    );
  }
  function ack(op: number, n: number, quantities: number[], cancel = false) {
    post(op, {
      [cancel ? 'returnAcknowledgements' : 'acknowledgements']: quantities.map((q, i) => ({
        allocationId: hex('embedded.allocation', `so.so${nn(n)}.a${nn(i + 1)}`),
        quantity: String(q),
      })),
    });
  }
  function count(
    n: number,
    p: number,
    b: string,
    counted: number | null,
    reason: string | null,
    mode: 'draft' | 'review' | 'cancel' = 'review',
  ) {
    const key = `count.ct${nn(n)}`;
    add(
      'count',
      'stock_counts',
      key,
      C.CountCreateSchema.parse({
        warehouse: warehouse(b.slice(0, 3)),
        bin: bin(b),
        products: [product(p, p === 11 ? '1' : '2')],
      }),
      {
        warehouse: { warehouseId: id('warehouses', `warehouse.${b.slice(0, 3)}`) },
        bin: { binId: id('bins', `bin.${b}`) },
      },
      [
        ['embedded.line', product(p).productId, 'embedded.line', `${key}.l01`],
        ['stock_balances', product(p).productId, 'stock_balances', balanceKey(p, b)],
      ],
    );
    if (mode === 'draft') return;
    if (mode === 'cancel') {
      add(
        'countCancel',
        'stock_counts',
        key,
        { expectedRevision: '1' },
        { status: 'cancelled', revision: 2 },
      );
      return;
    }
    add(
      'countSave',
      'stock_counts',
      key,
      C.CountPatchSchema.parse({
        expectedRevision: '1',
        entries: [{ lineId: hex('embedded.line', `${key}.l01`), counted: String(counted) }],
        reason,
      }),
      { reason, lines: [{ lineId: id('embedded.line', `${key}.l01`), counted }] },
    );
    add(
      'countReview',
      'stock_counts',
      key,
      { expectedRevision: '2' },
      { review: { generation: 1, reviewedRevision: 3 } },
    );
  }
  po(1, 1, 'srt', '05', 1, 100, 1200);
  post(2);
  receive(
    3,
    1,
    1,
    [
      ['srt-a01', 40],
      ['srt-a02', 20],
    ],
    'receipt.po01-r01',
  );
  post(4, { reason: 'Sample supplier remainder closed: no further delivery.' });
  so(1, 1, 'srt', '07', [[1, 30, 1800]]);
  confirm(5, 1, [[1, 'srt-a01', 30]]);
  ack(6, 1, [30]);
  post(7, { trackingReference: 'DEMO-SHIP-001' }, [[1, 'srt-a01']]);
  count(1, 1, 'srt-a01', 9, 'Sample variance: one pen pack missing.');
  post(8, { snapshotGeneration: '1' }, [[1, 'srt-a01']]);
  po(2, 1, 'srt', '10', 2, 20, 22000);
  post(9);
  count(6, 2, 'srt-a01', 39, 'Sample earlier paper observation; recount required.');
  receive(10, 2, 2, [['srt-a01', 5]], 'receipt.po02-r01');
  po(3, 2, 'amd', '08', 4, 12, 2500);
  post(11);
  po(4, 1, 'srt', '12', 7, 10, 3500);
  po(5, 2, 'srt', '09', 9, 6, 28000);
  post(12);
  post(13);
  po(6, 2, 'amd', '06', 8, 8, 3000);
  post(14);
  receive(15, 6, 8, [['amd-b01', 3]], 'receipt.po06-r01');
  receive(16, 6, 8, [['amd-b01', 5]], 'receipt.po06-r02');
  po(7, 2, 'amd', '11', 10, 2, 16000);
  post(17);
  so(2, 2, 'srt', '09', [[3, 10, 6500]]);
  confirm(18, 2, [[3, 'srt-a01', 10]]);
  so(3, 3, 'srt', '10', [
    [4, 6, 4000],
    [5, 2, 13000],
  ]);
  confirm(19, 3, [
    [4, 'srt-a02', 6],
    [5, 'srt-b01', 2],
  ]);
  ack(20, 3, [6, 2]);
  so(4, 2, 'amd', '11', [[9, 5, 39000]]);
  so(5, 2, 'amd', '08', [[6, 3, 2600]]);
  confirm(21, 5, [[6, 'amd-a01', 3]]);
  ack(22, 5, [], true);
  so(6, 1, 'srt', '08', [[7, 4, 5000]]);
  confirm(23, 6, [[7, 'srt-a02', 4]]);
  ack(24, 6, [4]);
  ack(25, 6, [4], true);
  so(7, 2, 'amd', '07', [[2, 2, 28000]]);
  confirm(26, 7, [[2, 'amd-a01', 2]]);
  ack(27, 7, [2]);
  post(28, { trackingReference: 'DEMO-SHIP-002' }, [[2, 'amd-a01']]);
  so(8, 3, 'srt', '12', [[10, 1, 24000]]);
  function transfer(n: number, p: number, q: number, from: string, to: string) {
    const key = `transfer.tr${nn(n)}`,
      lineKey = row(`${key}.l01`),
      allocationKey = row(`${key}.l01.a01`);
    add(
      'transfer',
      'transfers',
      key,
      C.TransferCreateSchema.parse({
        sourceWarehouse: warehouse(from.slice(0, 3)),
        destinationWarehouse: warehouse(to),
        lines: [
          {
            lineId: null,
            clientKey: lineKey,
            product: product(p),
            quantity: String(q),
            sourceAllocations: [
              { allocationId: null, clientKey: allocationKey, bin: bin(from), quantity: String(q) },
            ],
          },
        ],
      }),
      {
        sourceWarehouse: { warehouseId: id('warehouses', `warehouse.${from.slice(0, 3)}`) },
        destinationWarehouse: { warehouseId: id('warehouses', `warehouse.${to}`) },
      },
      [
        ['embedded.line', lineKey, 'embedded.line', `${key}.l01`],
        ['embedded.allocation', allocationKey, 'embedded.allocation', `${key}.l01.a01`],
      ],
    );
  }
  transfer(1, 3, 8, 'srt-a02', 'amd');
  post(29, {}, [[3, 'srt-a02']]);
  post(
    30,
    {
      lines: [
        {
          transferLineId: hex('embedded.line', 'transfer.tr01.l01'),
          placements: [{ bin: bin('amd-a02'), quantity: '8' }],
        },
      ],
    },
    [[3, 'amd-a02']],
  );
  transfer(2, 6, 5, 'srt-a01', 'amd');
  post(31, {}, [[6, 'srt-a01']]);
  transfer(3, 8, 3, 'amd-b01', 'srt');
  transfer(4, 10, 2, 'srt-b01', 'amd');
  post(32);
  count(2, 5, 'amd-b01', 2, null);
  post(33, { snapshotGeneration: '1' });
  count(3, 7, 'amd-a02', 6, 'Sample review: one tape roll requires recount.');
  count(4, 9, 'srt-b01', null, null, 'draft');
  count(5, 4, 'srt-a02', 4, 'Sample count below reserved stock; investigate commitments.');
  count(7, 10, 'amd-b01', null, null, 'cancel');
  count(8, 11, 'amd-b01', 0, null);
  post(34, { snapshotGeneration: '1' });
  add(
    'price',
    'products',
    'product.p01',
    C.ProductPatchSchema.parse({
      expectedRevision: '2',
      defaultSalesPriceMinor: '2000',
      currency: SAMPLE_CURRENCY,
    }),
    { revision: 3, defaultSalesPriceMinor: 2000 },
  );
  // Creation proofs retain the immutable material, not just an ID/revision or a row count.
  // Later declared transitions preserve these snapshots; a changed dependency blocks resume.
  for (const step of steps) {
    if (step.command === 'supplier' || step.command === 'customer') {
      const input = C.CustomerCreateSchema.partial({ defaultShippingAddressRef: true }).parse(
        step.input,
      );
      const addresses = input.addresses.map((a) => {
        const { clientKey: _clientKey, addressId: _addressId, ...fields } = a;
        return { ...fields, addressId: id('embedded.address', `${step.entityKey}.main`) };
      });
      step.proof = {
        ...step.proof,
        addresses,
        primaryAddressId: addresses[0]?.addressId ?? null,
        ...(step.command === 'customer'
          ? {
              defaultShippingAddressId: input.defaultShippingAddressRef
                ? addresses[0]!.addressId
                : null,
            }
          : {}),
      };
    }
    if (step.command === 'po' || step.command === 'so' || step.command === 'transfer') {
      const input =
        step.command === 'po'
          ? C.POCreateSchema.parse(step.input)
          : step.command === 'so'
            ? C.SOCreateSchema.parse(step.input)
            : C.TransferCreateSchema.parse(step.input);
      const lines = input.lines.map((line, i) => {
        const p = PRODUCTS.findIndex(
          (_p, j) => product(j + 1).productId === line.product.productId,
        );
        const [sku, name, _category, unit] = PRODUCTS[p]!;
        const common = {
          lineId: id('embedded.line', `${step.entityKey}.l${nn(i + 1)}`),
          product: {
            productId: id('products', `product.p${nn(p + 1)}`),
            productRevision: line.product.expectedRevision,
            sku,
            name,
            unit,
          },
        };
        if ('ordered' in line)
          return {
            ...common,
            ordered: line.ordered,
            unitCostMinor: line.unitCostMinor,
            lineAmountMinor: String(BigInt(line.ordered) * BigInt(line.unitCostMinor)),
          };
        if ('unitPriceMinor' in line)
          return {
            ...common,
            quantity: line.quantity,
            unitPriceMinor: line.unitPriceMinor,
            lineAmountMinor: String(BigInt(line.quantity) * BigInt(line.unitPriceMinor)),
          };
        return {
          ...common,
          quantity: line.quantity,
          sourceAllocations: line.sourceAllocations.map((a, j) => ({
            allocationId: id(
              'embedded.allocation',
              `${step.entityKey}.l${nn(i + 1)}.a${nn(j + 1)}`,
            ),
            bin: { binId: new ObjectId(a.bin.binId) },
            quantity: a.quantity,
          })),
        };
      });
      step.proof = {
        ...step.proof,
        lines,
        ...('currency' in input ? { currency: SAMPLE_CURRENCY } : {}),
      };
    }
    if (step.command === 'count') {
      const initial: Record<string, readonly [number, number, number]> = {
        'count.ct01': [10, 0, 4],
        'count.ct02': [2, 0, 2],
        'count.ct03': [7, 0, 2],
        'count.ct04': [6, 0, 2],
        'count.ct05': [20, 6, 3],
        'count.ct06': [40, 0, 2],
        'count.ct07': [1, 0, 2],
        'count.ct08': [0, 0, 1],
      };
      const [onHand, reserved, revision] = initial[step.entityKey]!;
      step.proof = {
        ...step.proof,
        snapshotGeneration: 1,
        lines: [
          {
            lineId: id('embedded.line', `${step.entityKey}.l01`),
            initialSnapshot: { onHand, reserved, revision },
          },
        ],
      };
    }
  }
  const operations = steps.filter((s) => s.frozen).map((s) => s.frozen!);
  if (
    operations.length !== 34 ||
    operations.some((f, i) => f.operationKey !== DEMO_OPERATIONS[i]!.operationKey)
  )
    throw new Error('Invalid seed command order');
  for (const step of steps) {
    freezeValue(step.input);
    Object.freeze(step.identities);
    Object.freeze(step);
  }
  return {
    root: new ObjectId(root),
    steps: Object.freeze(steps),
    records: records as ReadonlyMap<string, { kind: SeedIdentityKind; key: string; id: ObjectId }>,
    operations: Object.freeze(operations),
  };
}
