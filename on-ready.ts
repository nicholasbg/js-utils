import onDOMContentLoaded from "./on-dom-content-loaded";

/**
 * Executes a callback function when/if the DOM is fully loaded.
 * @param callback - The function to execute when/if the DOM is ready.
 * @returns The return value of the callback if executed immediately, `null`
 * otherwise.
 */
const onReady = <T>(callback: () => T): T | null =>
  onDOMContentLoaded(callback) ? null : callback();

export default onReady;
