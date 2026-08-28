/**
 * Checks whether every value in a collection is falsy (false, null, undefined, 0, 0n,
 * "", NaN, -0).
 * @param vals - The collection to check.
 * @returns True if every value in the collection is falsy.
 */
const areFalsy = (vals: Iterable<unknown>): boolean => {
  for (const item of vals) if (item) return false;
  return true;
};

export default areFalsy;
