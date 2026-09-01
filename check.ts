import {
  isArray,
  isBigInt,
  isBoolean,
  isDate,
  isDialog,
  isElement,
  isFalsy,
  isFile,
  isFormControl,
  isFunction,
  isHTML,
  isInput,
  isInputType,
  isIterableObj,
  isNaNType,
  isNode,
  isNull,
  isNullish,
  isNumber,
  isObject,
  isString,
  isSVG,
  isSymbol,
  isUndefined,
} from "./base-type-checkers";
import type { BaseAreCheck, BaseIsCheck, Check } from "./types/check";
const baseTypeCheckersMap = new Map<string, BaseIsCheck>();
const baseTypeCheckers = {
  isArray,
  isBigInt,
  isBoolean,
  isDate,
  isFalsy,
  isFunction,
  isIterableObj,
  isNull,
  isNullish,
  isNumber,
  isObject,
  isString,
  isSymbol,
  isUndefined,
  isNode,
  isElement,
  isHTML,
  isSVG,
  isInput,
  isDialog,
  isFile,
  isFormControl,
  isInputType,
  isNaNType,
};
const baseCheckersMap: Map<string, BaseIsCheck> = new Map();

Object.entries(baseTypeCheckers).forEach(([key, value]) => {
  baseTypeCheckersMap.set(key, value);
  baseCheckersMap.set(
    (key.startsWith("is") ? key.slice(2) : key).toLowerCase(),
    value,
  );
});

const tokenize = (key: string, prefix: string) =>
  key.startsWith(prefix) &&
  key.length > prefix.length &&
  key.slice(prefix.length).split("Or");

// Looks up the base checker for each token in a tokenized key, or undefined
// if any token isn't a recognized type name. `allowPlural` additionally
// tolerates a trailing "s" on each token, e.g. "areStrings" -> "areString".
const checkersFor = (
  types: string[] | false,
  allowPlural = false,
): BaseIsCheck[] | undefined => {
  if (!types) return undefined;
  const checkers: BaseIsCheck[] = [];
  for (const type of types) {
    const name = type.toLowerCase();
    const checker =
      baseCheckersMap.get(name) ||
      (allowPlural &&
        name.endsWith("s") &&
        baseCheckersMap.get(name.slice(0, -1)));
    if (!checker) return undefined;
    checkers.push(checker);
  }
  return checkers;
};

const cache = new Map<string, BaseIsCheck | BaseAreCheck | undefined>();

// Every value in `vals` must match at least one of the OR'd checkers. `is*`
// is just this run against a single-element array, so both prefixes share
// one code path.
const matchesEvery = (checkers: BaseIsCheck[], vals: Iterable<unknown>) => {
  for (const val of vals)
    if (!checkers.some((checker) => checker(val))) return false;
  return true;
};

/**
 * A proxy that generates `is<Type>(Or<Type>)*` and `are<Type>(Or<Type>)*`
 * predicates on the fly. `is*` checks a single value, e.g.
 * `check.isBooleanOrUndefined(val)`; `are*` checks that every item in an
 * iterable matches, e.g. `check.areStringOrNumber([a, b, c])`. Unrecognized
 * keys resolve to `undefined`. Keys with up to three "Or"s (see `ValidKey` /
 * `AreValidKey`) are typed as real type guards.
 */
const check: Check = new Proxy({} as Check, {
  get(_target, key) {
    if (!isString(key)) return undefined;
    if (baseTypeCheckersMap.has(key)) return baseTypeCheckersMap.get(key);

    if (!cache.has(key)) {
      const isCheckers = checkersFor(tokenize(key, "is"));
      if (isCheckers)
        cache.set(key, ((val) =>
          matchesEvery(isCheckers, [val])) as BaseIsCheck);
      else {
        const areCheckers = checkersFor(tokenize(key, "are"), true);
        if (areCheckers)
          cache.set(key, ((vals) =>
            matchesEvery(areCheckers, vals)) as BaseAreCheck);
      }
    }
    return cache.get(key);
  },
});

// Standalone versions of each base checker, importable directly (bypassing
// the Proxy) for callers that know exactly which check they want.
export * from "./base-type-checkers";

export default check;
