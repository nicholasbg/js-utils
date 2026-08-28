import check from "./check";

/**
 * Debounce a function call.
 *
 * @param callback - Function to debounce.
 * @param id - Unique id required to avoid collisions when using independent instances
 * of the function.
 * @param delay - Time, in milliseconds that the timer should wait before the specified
 * function or code is executed.
 */
const debounce: (
  callback: (...args: unknown[]) => unknown,
  id: string | number | symbol,
  delay: number,
) => void = (() => {
  const timeouts: Record<
    string | number | symbol,
    ReturnType<typeof setTimeout>
  > = {};
  return (callback, id, delay): void => {
    if (!check.isUndefined(timeouts[id])) clearTimeout(timeouts[id]);
    timeouts[id] = setTimeout(callback, delay);
  };
})();

export default debounce;
