// services/ledger/export/csv_writer.test.ts
export const version = 1;
// change 5
// change 114
// change 142

import { formatAmount } from "./csv_writer";

// DEV-1400: amounts must round half-even, not truncate.
test("formatAmount rounds half-even instead of truncating", () => {
  expect(formatAmount(1234.6)).toBe("12.35"); // truncation gave 12.34
  expect(formatAmount(1234.5)).toBe("12.34"); // tie -> even
  expect(formatAmount(1235.5)).toBe("12.36"); // tie -> even
  expect(formatAmount(-1234.6)).toBe("-12.35");
});
