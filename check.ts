import type {
  BaseAreCheck,
  BaseCheck,
  Check,
  FunctionType,
} from "./types/check";

/**
 * Checks if a value is a string.
 * @param val - The value to check.
 * @returns True if the value is a string.
 */
const isString = (val: unknown): val is string => typeof val === "string";

/**
 * Checks if a value is an object (excluding null).
 * @param val - The value to check.
 * @returns True if the value is an object.
 */
const isObject = (val: unknown): val is object =>
  Boolean(val) && typeof val === "object";

/**
 * Checks if a value is a function.
 * @param val - The value to check.
 * @returns True if the value is a function.
 */
const isFunction = (val: unknown): val is FunctionType =>
  typeof val === "function";

const baseCheckers: Record<string, BaseCheck> = {
  string: isString,
  number: (val) => typeof val === "number",
  boolean: (val) => typeof val === "boolean",
  bigint: (val) => typeof val === "bigint",
  symbol: (val) => typeof val === "symbol",
  function: isFunction,
  object: isObject,
  array: (val) => Array.isArray(val),
  // instanceof Date fails across iframes/realms, so duck-type instead
  date: (val) =>
    isObject(val) &&
    isFunction((val as Date).getTime) &&
    Object.prototype.toString.call(val) === "[object Date]",
  iterableobj: (val) =>
    isObject(val) && isFunction((val as Iterable<unknown>)[Symbol.iterator]),
  null: (val) => val === null,
  undefined: (val) => val === undefined,
  nullish: (val) => val === undefined || val === null,
};

// "isBooleanOrUndefined" -> ["Boolean", "Undefined"] (prefix is "is" or "are")
const tokenize = (key: string, prefix: string): string[] | undefined => {
  if (!key.startsWith(prefix) || key.length === prefix.length) return undefined;
  return key.slice(prefix.length).split("Or");
};

// Looks up the base checker for a type name, tolerating a trailing "s"
// (e.g. "strings" -> "string") when `allowPlural` is set.
const lookupChecker = (
  type: string,
  allowPlural: boolean,
): BaseCheck | undefined => {
  const name = type.toLowerCase();
  return (
    baseCheckers[name] ??
    (allowPlural && name.endsWith("s")
      ? baseCheckers[name.slice(0, -1)]
      : undefined)
  );
};

// Looks up the base checker for each token in a tokenized key, or undefined
// if any token isn't a recognized type name. `allowPlural` additionally
// tolerates a trailing "s" on each token, e.g. "areStrings" -> "areString".
const checkersFor = (
  types: string[],
  allowPlural = false,
): BaseCheck[] | undefined => {
  const checkers: BaseCheck[] = [];
  for (const type of types) {
    const checker = lookupChecker(type, allowPlural);
    if (!checker) return undefined;
    checkers.push(checker);
  }
  return checkers;
};

// Parses a key like "isBooleanOrUndefined" into a predicate, or undefined
// if it isn't a well-formed "is<Type>(Or<Type>)*" name.
const buildIsChecker = (key: string): BaseCheck | undefined => {
  const types = tokenize(key, "is");
  if (!types) return undefined;

  const checkers = checkersFor(types);
  return checkers && ((val) => checkers.some((checker) => checker(val)));
};

// Parses a key like "areBooleanOrUndefined" (or "areBooleansOrUndefined")
// into a predicate over an iterable, or undefined if it isn't a well-formed
// "are<Type>(Or<Type>)*" name. Every item in the iterable must match at
// least one of the OR'd types; each type name may optionally be pluralized.
const buildAreChecker = (key: string): BaseAreCheck | undefined => {
  const types = tokenize(key, "are");
  if (!types) return undefined;

  const checkers = checkersFor(types, true);
  return (
    checkers &&
    ((vals) => {
      for (const val of vals)
        if (!checkers.some((checker) => checker(val))) return false;
      return true;
    })
  );
};

const buildChecker = (key: string): BaseCheck | BaseAreCheck | undefined =>
  buildIsChecker(key) ?? buildAreChecker(key);

const cache = new Map<string, BaseCheck | BaseAreCheck | undefined>();

/**
 * A proxy that generates `is<Type>(Or<Type>)*` and `are<Type>(Or<Type>)*`
 * predicates on the fly. `is*` checks a single value, e.g.
 * `check.isBooleanOrUndefined(val)`; `are*` checks that every item in an
 * iterable matches, e.g. `check.areStringOrNumber([a, b, c])`. Unrecognized
 * keys resolve to `undefined`. Keys with up to three "Or"s (see `ValidKey`
 * / `AreValidKey`) are typed as real type guards.
 */
const check: Check = new Proxy({} as Check, {
  get(_target, key) {
    if (!isString(key)) return undefined;
    if (!cache.has(key)) cache.set(key, buildChecker(key));
    return cache.get(key);
  },
});

export default check;
