import getNodeWindow from "./get-node-window";
import type { Falsy, FunctionType, NaNType, Nullish } from "./types/check";
import type { FormControl, InputType } from "./types/types";

/**
 * Checks if a value is a string.
 * @param val - The value to check.
 * @returns True if the value is a string.
 */
export const isString = (val: unknown): val is string =>
  typeof val === "string";

/**
 * Checks if a value is an object (excluding null).
 * @param val - The value to check.
 * @returns True if the value is an object.
 */
export const isObject = (val: unknown): val is object =>
  Boolean(val) && typeof val === "object";

/**
 * Checks if a value is a function.
 * @param val - The value to check.
 * @returns True if the value is a function.
 */
export const isFunction = (val: unknown): val is FunctionType =>
  typeof val === "function";

/**
 * Checks if a value is a number.
 * @param val - The value to check.
 * @returns True if the value is a number.
 */
export const isNumber = (val: unknown): val is number =>
  typeof val === "number";

/**
 * Checks if a value is a boolean.
 * @param val - The value to check.
 * @returns True if the value is a boolean.
 */
export const isBoolean = (val: unknown): val is boolean =>
  typeof val === "boolean";

/**
 * Checks if a value is a bigint.
 * @param val - The value to check.
 * @returns True if the value is a bigint.
 */
export const isBigInt = (val: unknown): val is bigint =>
  typeof val === "bigint";

/**
 * Checks if a value is a symbol.
 * @param val - The value to check.
 * @returns True if the value is a symbol.
 */
export const isSymbol = (val: unknown): val is symbol =>
  typeof val === "symbol";

/**
 * Checks if a value is an array.
 * @param val - The value to check.
 * @returns True if the value is an array.
 */
export const isArray = (val: unknown): val is unknown[] => Array.isArray(val);

/**
 * Checks if a value is a Date.
 * @param val - The value to check.
 * @returns True if the value is a Date.
 */
export const isDate = (val: unknown): val is Date =>
  // instanceof Date fails across iframes/realms, so duck-type instead
  isObject(val) &&
  isFunction((val as Date).getTime) &&
  Object.prototype.toString.call(val) === "[object Date]";

/**
 * Checks if a value is an iterable object (e.g. an array, Set, or Map, but
 * not a string).
 * @param val - The value to check.
 * @returns True if the value is an iterable object.
 */
export const isIterableObj = (val: unknown): val is Iterable<unknown> =>
  isObject(val) && isFunction((val as Iterable<unknown>)[Symbol.iterator]);

/**
 * Checks if a value is null.
 * @param val - The value to check.
 * @returns True if the value is null.
 */
export const isNull = (val: unknown): val is null => val === null;

/**
 * Checks if a value is NaN.
 * @param val - The value to check.
 * @returns True if the value is NaN.
 */
export const isNaNType = (val: unknown): val is NaNType =>
  typeof val === "number" && Number.isNaN(val);

/**
 * Checks if a value is undefined.
 * @param val - The value to check.
 * @returns True if the value is undefined.
 */
export const isUndefined = (val: unknown): val is undefined =>
  val === undefined;

/**
 * Checks if a value is null or undefined.
 * @param val - The value to check.
 * @returns True if the value is null or undefined.
 */
export const isNullish = (val: unknown): val is Nullish =>
  val === undefined || val === null;

/**
 * Checks if a value is falsy (false, 0, -0, 0n, "", null, undefined, NaN, or
 * document.all).
 * @param val - The value to check.
 * @returns True if the value is falsy.
 */
export const isFalsy = (val: unknown): val is Falsy => !val;

type Constructor<T = unknown, A extends unknown[] = unknown[]> = abstract new (
  ...args: A
) => T;

/**
 * Checks if a value is an instance of a constructor.
 *
 * This is a safer version of `instanceof` that won't throw errors for invalid
 * value/constructor combinations.
 * @param val - The value to check.
 * @param constructor - The constructor to check against.
 * @returns True if the value is an instance of the constructor.
 */
export const isInstanceOf = <T, A extends unknown[]>(
  val: unknown,
  constructor: Constructor<T, A>,
): val is T =>
  isFunction(constructor) &&
  isObject(constructor.prototype) &&
  val instanceof constructor;

/** Returns true if the value is a Node. */
export const isNode = (node: unknown): node is Node => {
  const ownGlobal = getNodeWindow(node);
  return Boolean(ownGlobal && isInstanceOf(node, ownGlobal.Node));
};

/** Returns true if the value is an Element. */
export const isElement = (
  elem: unknown,
  ownerWindow?: Window & typeof globalThis,
): elem is Element => {
  const ownGlobal = ownerWindow ?? getNodeWindow(elem);
  return Boolean(ownGlobal && isInstanceOf(elem, ownGlobal.Element));
};

/** Returns true if the value is an HTMLElement. */
export const isHTML = (elem: unknown): elem is HTMLElement => {
  const ownGlobal = getNodeWindow(elem);
  return Boolean(ownGlobal && isInstanceOf(elem, ownGlobal.HTMLElement));
};

/** Returns true if the value is an SVGElement. */
export const isSVG = (elem: unknown): elem is SVGElement => {
  const ownGlobal = getNodeWindow(elem);
  return Boolean(ownGlobal && isInstanceOf(elem, ownGlobal.SVGElement));
};

/** Returns true if the value is an HTMLInputElement. */
export const isInput = (
  elem: unknown,
  ownerWindow?: Window & typeof globalThis,
): elem is HTMLInputElement => {
  const ownGlobal = ownerWindow ?? getNodeWindow(elem);

  return Boolean(ownGlobal && isInstanceOf(elem, ownGlobal.HTMLInputElement));
};

/** Returns true if the value is an HTMLDialogElement. */
export const isDialog = (elem: unknown): elem is HTMLDialogElement => {
  const ownGlobal = getNodeWindow(elem);
  return Boolean(ownGlobal && isInstanceOf(elem, ownGlobal.HTMLDialogElement));
};

/** Returns true if the value is a File. */
export const isFile = (val: unknown): val is File => isInstanceOf(val, File);

const isInstanceOfOneOf = <T extends readonly Constructor[]>(
  elem: unknown,
  constructors: T,
): elem is InstanceType<T[number]> => {
  for (const ctor of constructors) if (isInstanceOf(elem, ctor)) return true;
  return false;
};

/** Returns true if the value is a form control (input, button, select, or textarea). */
export const isFormControl = (
  elem: unknown,
  ownerWindow?: Window & typeof globalThis,
): elem is FormControl => {
  const ownGlobal = ownerWindow ?? getNodeWindow(elem);

  return Boolean(
    ownGlobal &&
    (isInput(elem, ownGlobal) ||
      isInstanceOfOneOf(elem, [
        ownGlobal.HTMLButtonElement,
        ownGlobal.HTMLSelectElement,
        ownGlobal.HTMLTextAreaElement,
      ])),
  );
};

/** Returns true if the value is a form control, option, fieldset, or optgroup. */
export const isInputType = (elem: unknown): elem is InputType => {
  const ownGlobal = getNodeWindow(elem);
  return Boolean(
    ownGlobal &&
    (isFormControl(elem, ownGlobal) ||
      isInstanceOfOneOf(elem, [
        ownGlobal.HTMLOptionElement,
        ownGlobal.HTMLFieldSetElement,
        ownGlobal.HTMLOptGroupElement,
      ])),
  );
};
