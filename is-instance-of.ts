import check from "./check";

/**
 * Checks if a value is an instance of a constructor.
 *
 * This is a safer version of `instanceof` that won't throw errors for invalid
 * value/constructor combinations.
 * @param val - The value to check.
 * @param constructor - The constructor to check against.
 * @returns True if the value is an instance of the constructor.
 */
const isInstanceOf = <T, A extends unknown[]>(
  val: unknown,
  constructor: abstract new (...args: A) => T,
): val is T =>
  check.isFunction(constructor) &&
  check.isObject(constructor.prototype) &&
  val instanceof constructor;

export default isInstanceOf;
