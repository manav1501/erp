import { Readable } from 'node:stream';
import { stringify } from 'csv-stringify';
import {
  InventoryRowSchema,
  LowRowSchema,
  OutstandingRowSchema,
  MovementSchema,
  type Observation,
  type ReportKind,
} from '@stockroom/contracts';
import { ApiProblem } from '../../http/apiResponse.js';
type Cell = string | number | null;
export const CSV_COLUMNS = {
  'current-inventory': [
    'Row kind',
    'Product ID',
    'SKU',
    'Product name',
    'Unit',
    'Warehouse ID',
    'Warehouse',
    'Bin ID',
    'Bin',
    'On hand',
    'Reserved',
    'Available',
  ],
  'low-stock': [
    'Product ID',
    'SKU',
    'Product name',
    'Unit',
    'Warehouse ID',
    'Warehouse',
    'Threshold',
    'On hand',
    'Reserved',
    'Available',
    'Incoming purchases',
    'Inbound transit',
    'Outbound transit',
  ],
  'outstanding-purchases': [
    'PO ID',
    'PO reference',
    'PO line ID',
    'Supplier',
    'Product ID',
    'SKU',
    'Product name',
    'Unit',
    'Warehouse ID',
    'Receiving warehouse',
    'Expected delivery date',
    'Ordered',
    'Received',
    'Closed remainder',
    'Open receivable',
  ],
  movements: [
    'Movement ID',
    'Posted at UTC',
    'Product ID',
    'SKU',
    'Product name',
    'Unit',
    'Warehouse ID',
    'Affected warehouse',
    'Bin ID',
    'Affected bin',
    'Type',
    'Quantity delta',
    'Source ID',
    'Source reference',
    'Actor',
    'Reason',
    'Counterpart warehouse',
  ],
} as const;
export function safeCsvText(value: string): string {
  return /^[\t\r\n]|^[\s\p{Cc}\p{Cf}]*[=+\-@＝＋－＠]/u.test(value) ? "'" + value : value;
}
function cells(kind: ReportKind, input: unknown): Cell[] {
  switch (kind) {
    case 'current-inventory': {
      const r = InventoryRowSchema.parse(input);
      return [
        r.kind,
        r.product.productId,
        r.product.sku,
        r.product.name,
        r.product.unit,
        r.warehouse.warehouseId,
        r.warehouse.code,
        r.bin?.binId ?? null,
        r.bin?.code ?? null,
        r.onHand,
        r.reserved,
        r.available,
      ];
    }
    case 'low-stock': {
      const r = LowRowSchema.parse(input);
      return [
        r.product.productId,
        r.product.sku,
        r.product.name,
        r.product.unit,
        r.warehouse.warehouseId,
        r.warehouse.code,
        r.threshold,
        r.onHand,
        r.reserved,
        r.available,
        r.incomingPurchases,
        r.inboundTransit,
        r.outboundTransit,
      ];
    }
    case 'outstanding-purchases': {
      const r = OutstandingRowSchema.parse(input);
      return [
        r.purchaseOrderId,
        r.reference,
        r.purchaseOrderLineId,
        r.supplier.businessName,
        r.product.productId,
        r.product.sku,
        r.product.name,
        r.product.unit,
        r.warehouse.warehouseId,
        r.warehouse.code,
        r.expectedDate,
        r.ordered,
        r.received,
        r.closedRemainder,
        r.openReceivable,
      ];
    }
    case 'movements': {
      const r = MovementSchema.parse(input);
      return [
        r.id,
        r.postedAt,
        r.product.productId,
        r.product.sku,
        r.product.name,
        r.product.unit,
        r.warehouse.warehouseId,
        r.warehouse.code,
        r.bin.binId,
        r.bin.code,
        r.type,
        r.quantityDelta,
        r.source.id,
        r.source.reference,
        r.createdBy.displayName,
        r.reason,
        r.counterpartWarehouse?.code ?? null,
      ];
    }
  }
}
export async function encodeCsv(
  kind: ReportKind,
  rows: unknown[],
  observation: Observation,
  check: () => void,
): Promise<Buffer> {
  if (rows.length > 10000)
    throw new ApiProblem(
      422,
      'REPORT_ROW_LIMIT',
      'Narrow the report to at most 10,000 data rows.',
      { kind: 'limit', limit: 10000, unit: 'rows' },
    );
  function* records() {
    check();
    yield ['Observed at UTC', 'Workspace timezone', ...CSV_COLUMNS[kind]];
    for (const row of rows) {
      check();
      yield [observation.observedAt, observation.timezone, ...cells(kind, row)].map((v) => {
        if (typeof v === 'number') {
          if (!Number.isSafeInteger(v))
            throw new ApiProblem(
              503,
              'DATA_INTEGRITY',
              'A report quantity is not an exact supported integer.',
            );
          return v;
        }
        return v === null ? '' : safeCsvText(v);
      });
    }
  }
  const input = Readable.from(records()),
    serializer = stringify({
      bom: true,
      delimiter: ',',
      record_delimiter: '\r\n',
      escape_formulas: true,
    });
  input.on('error', (error) => serializer.destroy(error));
  input.pipe(serializer);
  const chunks: Buffer[] = [];
  let bytes = 0;
  try {
    for await (const chunk of serializer) {
      check();
      const value = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk));
      bytes += value.length;
      if (bytes > 10485760)
        throw new ApiProblem(
          422,
          'REPORT_BYTE_LIMIT',
          'Narrow the report to at most 10 MiB of encoded CSV.',
          { kind: 'limit', limit: 10485760, unit: 'bytes' },
        );
      chunks.push(value);
    }
    check();
    return Buffer.concat(chunks, bytes);
  } finally {
    input.destroy();
    serializer.destroy();
  }
}
