/**
 * Executes a callback function when DOMContentLoaded fires. If the DOM is already
 * loaded, the callback is not executed.
 * @param callback - The function to execute when DOMContentLoaded fires.
 * @returns `true` if the DOM is still loading, and the event handler is set.
 * `false` if it is already loaded.
 */
const onDOMContentLoaded = (callback: () => void): boolean => {
  const isLoading = document.readyState === "loading";
  if (isLoading) document.addEventListener("DOMContentLoaded", callback);
  return isLoading;
};

export default onDOMContentLoaded;
