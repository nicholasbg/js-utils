import check from "./check";

/**
 * Trims and lowercases strings; returns any other value unchanged.
 * @param value - The value to normalize.
 * @returns The normalized string, or the original value when not a string.
 */
const trimLower = <T>(value: T): T =>
  check.isString(value) ? (value.trim().toLowerCase() as T) : value;

export default trimLower;
