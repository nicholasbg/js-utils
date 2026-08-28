import check from "./check";

/**
 * Checks if a value is a collection of strings.
 * @param vals - The value to check.
 * @returns True if the value is a collection of strings.
 */
const areStrings = (vals: Iterable<unknown>): vals is string[] => {
  for (const item of vals) if (!check.isString(item)) return false;
  return true;
};

export default areStrings;
