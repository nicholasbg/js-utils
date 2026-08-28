import check from "./check";
import isNumberFinite from "./is-number-finite";

/**
 * Checks if a value is a finite number or nullish (undefined or null).
 * @param val - The value to check.
 * @returns True if the value is a finite number or nullish.
 */
const isNumberFiniteOrNullish = (
  val: unknown,
): val is number | null | undefined =>
  isNumberFinite(val) || check.isNullish(val);

export default isNumberFiniteOrNullish;
