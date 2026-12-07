const QTY_MAX = 1_000_000_000n;

export function parseInQty(value: string): bigint {
  if (!/^(0|[1-9][0-9]*)$/.test(value)) {
    throw new Error('Quantity must be a canonical unsigned decimal string');
  }
  const n = BigInt(value);
  if (n < 0n || n > QTY_MAX) {
    throw new Error('Quantity out of supported range');
  }
  return n;
}

export function toQtyNumber(value: bigint): number {
  if (value < 0n || value > QTY_MAX) {
    throw new Error('Quantity out of supported range');
  }
  return Number(value);
}
