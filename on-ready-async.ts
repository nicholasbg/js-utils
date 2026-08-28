/**
 * Executes a callback function when/if the DOM is fully loaded, returning a promise.
 * @param callback - The function to execute when/if the DOM is ready.
 * @returns A promise that resolves with the return value of the callback once the
 * DOM is ready.
 */
const onReadyAsync = <T>(callback: () => T): Promise<T> =>
  new Promise((resolve) => {
    const resolveCallback = () => resolve(callback());
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", resolveCallback);
    else resolveCallback();
  });

export default onReadyAsync;
