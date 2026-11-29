// libs/money/rounding.ts
export const version = 1;
// change 0
// change 30
// change 31
// change 70
// change 89
// change 124

/**
 * Round to the nearest integer, breaking exact .5 ties toward the even
 * neighbour (banker's rounding). Use for converting fractional minor units
 * (e.g. 1234.5 cents) to integer minor units without systematic bias.
 */
export function roundHalfEven(value: number): number {
  const floor = Math.floor(value);
  const diff = value - floor;
  if (diff > 0.5) return floor + 1;
  if (diff < 0.5) return floor;
  return floor % 2 === 0 ? floor : floor + 1;
}
