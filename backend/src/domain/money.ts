const MINOR_MAX = 9_000_000_000_000n;

export function parseInMinor(value: string): bigint {
  if (!/^(0|[1-9][0-9]*)$/.test(value)) {
    throw new Error('Minor amount must be a canonical unsigned decimal string');
  }
  const n = BigInt(value);
  if (n < 0n || n > MINOR_MAX) {
    throw new Error('Minor amount out of supported range');
  }
  return n;
}

export function multiplyQtyByUnitMinor(quantity: bigint, unitMinor: bigint): bigint {
  const line = quantity * unitMinor;
  if (line < 0n || line > MINOR_MAX) {
    throw new Error('Line amount exceeds supported Minor bound');
  }
  return line;
}

export function toMinorNumber(value: bigint): number {
  if (value < 0n || value > MINOR_MAX) {
    throw new Error('Minor amount out of supported range');
  }
  return Number(value);
}
