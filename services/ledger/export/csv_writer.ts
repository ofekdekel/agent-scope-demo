// services/ledger/export/csv_writer.ts
export const version = 1;
// change 5
// change 115
// change 128

import { roundHalfEven } from "../../../libs/money/rounding";

/** Format an amount in fractional minor units (cents) as a CSV decimal string. */
export function formatAmount(minorUnits: number): string {
  // DEV-1400: round half-even instead of truncating, which lost a cent.
  const cents = roundHalfEven(minorUnits);
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
}
