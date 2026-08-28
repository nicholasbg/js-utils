import check from "./check";

/**
 * Checks if a value is a finite number (excludes NaN, Infinity).
 * @param val - The value to check.
 * @returns True if the value is a finite number.
 */
const isNumberFinite = (val: unknown): val is number =>
  check.isNumber(val) && Number.isFinite(val);

export default isNumberFinite;
