import check from "./check";
import parseNumber from "./parse-number";
import trimLower from "./trim-lower";

/**
 * Options controlling how boolean strings are recognized.
 */
type ParseBooleanOptions = {
  falsyStrings?: Set<string>;
  truthyStrings?: Set<string>;
  ignoreCase?: boolean;
};

const FALSY_STRINGS = new Set([
  "false",
  "0",
  "-0",
  "0n",
  "",
  "null",
  "undefined",
  "NaN",
]);

const TRUTHY_STRINGS = new Set(["true"]);

const LOOSE_FALSY_STRINGS = new Set([...FALSY_STRINGS, "no", "off"]);

const LOOSE_TRUTHY_STRINGS = new Set([...TRUTHY_STRINGS, "on", "yes"]);

/**
 * Parses `value` as a boolean, returning `null` when it cannot be recognized.
 *
 * Strings are trimmed, and lowercased along with the token sets when
 * `ignoreCase` is enabled. Empty strings are `false`, known tokens resolve to
 * their mapped value, and numeric strings fall back to {@link parseNumber}
 * (`"1"` → `true`, `"0"` → `false`). Non-string values are coerced with
 * `!!value` and never yield `null`.
 *
 * @param value - The value to parse.
 * @param options - Token sets and matching behavior.
 * @returns The parsed boolean, or `null` if `value` is an unrecognized string.
 */
export const parseBooleanCore = (
  value: unknown,
  {
    falsyStrings = FALSY_STRINGS,
    truthyStrings = TRUTHY_STRINGS,
    ignoreCase = false,
  }: ParseBooleanOptions = {},
): boolean | null => {
  if (!check.isString(value)) return !!value;
  // we know it is a string

  const valueTrimmed = ignoreCase ? trimLower(value) : value.trim();
  if (!valueTrimmed) return false;
  // we know it is not an empty or whitespace-only string

  const checkStrings = (set: Set<string>): boolean =>
    (ignoreCase
      ? new Set(Array.from(set, (str) => str.toLowerCase()))
      : set
    ).has(valueTrimmed);

  const isTruthy = checkStrings(truthyStrings);
  if (isTruthy || checkStrings(falsyStrings)) return isTruthy;
  // we know it doesn't match any of the truthy or falsy sets

  const valueAsNumber: number = parseNumber(valueTrimmed);
  if (!isNaN(valueAsNumber)) return !!valueAsNumber;
  // we know it isn't coercible to a number

  // unrecognized string, return null
  return null;
};

/**
 * Parses `value` as a boolean using case-sensitive tokens, defaulting to
 * `false`.
 *
 * Only strings, booleans, and numbers are considered; any other type is
 * `false`. Unrecognized strings are also `false`, making this the fail-closed
 * variant suited to exact tokens such as `"true"`. Pass `ignoreCase` to relax
 * the case-sensitive matching.
 *
 * @param value - The value to parse.
 * @param options - Token sets and matching behavior.
 * @returns The parsed boolean.
 * @example
 * parseBooleanStrict("true"); // => true
 * parseBooleanStrict("TRUE"); // => false
 * parseBooleanStrict({}); // => false
 * @see {@link parseBoolean}
 * @see {@link parseBooleanOpen}
 */
export const parseBooleanStrict = (
  value: unknown,
  options?: ParseBooleanOptions,
): boolean =>
  ((check.isString(value) || check.isBoolean(value) || check.isNumber(value)) &&
    parseBooleanCore(value, options)) ??
  false;

/**
 * Parses `value` as a boolean using case-insensitive tokens, defaulting to
 * `true`.
 *
 * Matches against {@link LOOSE_TRUTHY_STRINGS} (`true` / `on` / `yes`) and
 * {@link LOOSE_FALSY_STRINGS} (`no` / `off` plus the exact falsy tokens).
 * Unrecognized non-empty values are truthy, and values of any type are
 * accepted, so this answers “is this present and not explicitly false?”.
 *
 * @param value - The value to parse.
 * @param options - Token sets and matching behavior.
 * @returns The parsed boolean.
 * @example
 * parseBooleanOpen("red"); // => true
 * parseBooleanOpen("OFF"); // => false
 * parseBooleanOpen("  "); // => false
 * @see {@link parseBoolean}
 */
export const parseBooleanOpen = (
  value: unknown,
  options?: ParseBooleanOptions,
): boolean =>
  parseBooleanCore(value, {
    falsyStrings: LOOSE_FALSY_STRINGS,
    truthyStrings: LOOSE_TRUTHY_STRINGS,
    ignoreCase: true,
    ...options,
  }) ?? !!trimLower(value);

/**
 * Parses `value` as a boolean using case-insensitive tokens, defaulting to
 * `false`.
 *
 * Delegates to {@link parseBooleanStrict} with `ignoreCase` enabled, matching
 * against {@link LOOSE_TRUTHY_STRINGS} (`true` / `on` / `yes`) and the falsy
 * tokens. Anything unrecognized is `false`, so this answers “is this
 * explicitly true?” — the preferred variant for user-supplied flags.
 *
 * @param value - The value to parse.
 * @param options - Token sets and matching behavior.
 * @returns The parsed boolean.
 * @example
 * parseBoolean(" Yes "); // => true
 * parseBoolean("OFF"); // => false
 * parseBoolean("red"); // => false
 * @see {@link parseBooleanOpen}
 */
export const parseBoolean = (
  value: unknown,
  options?: ParseBooleanOptions,
): boolean =>
  parseBooleanStrict(value, {
    truthyStrings: LOOSE_TRUTHY_STRINGS,
    ignoreCase: true,
    ...options,
  });

export default parseBoolean;
