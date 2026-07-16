type FormControl =
  | HTMLInputElement
  | HTMLButtonElement
  | HTMLSelectElement
  | HTMLTextAreaElement;

type InputType =
  | FormControl
  | HTMLOptionElement
  | HTMLFieldSetElement
  | HTMLOptGroupElement;

/**
 * Checks if a value is a function.
 * @param val - The value to check.
 * @returns True if the value is a function.
 */
export const isFunction = (
  val: unknown,
): val is (...args: unknown[]) => unknown => typeof val === "function";

/**
 * Checks if a value is undefined.
 * @param val - The value to check.
 * @returns True if the value is undefined.
 */
export const isUndefined = (val: unknown): val is undefined =>
  typeof val === "undefined";

/**
 * Checks if a value is nullish (undefined or null).
 * @param val - The value to check.
 * @returns True if the value is nullish.
 */
export const isNullish = (val: unknown): val is null | undefined => val == null;

/**
 * Checks if a value is an object (excluding null).
 * @param val - The value to check.
 * @returns True if the value is an object.
 */
export const isObject = (val: unknown): val is object =>
  Boolean(val) && typeof val === "object";

/**
 * Checks if a value is an object or nullish (undefined or null).
 * @param val - The value to check.
 * @returns True if the value is an object or nullish.
 */
export const isObjectOrNullish = (
  val: unknown,
): val is object | null | undefined => isNullish(val) || isObject(val);

/**
 * Checks if a value is an array or nullish (undefined or null).
 * @param val - The value to check.
 * @returns True if the value is an array or nullish.
 */
export const isArrayOrNullish = (
  val: unknown,
): val is unknown[] | null | undefined => isNullish(val) || Array.isArray(val);

/**
 * Checks if a value is a string.
 * @param val - The value to check.
 * @returns True if the value is a string.
 */
export const isString = (val: unknown): val is string =>
  typeof val === "string";

/**
 * Checks if a value is a collection of strings.
 * @param vals - The value to check.
 * @returns True if the value is a collection of strings.
 */
export const areStrings = (vals: unknown): vals is string[] =>
  isIterableObj(vals) && Array.from(vals).every((item) => isString(item));

/**
 * Checks if a value is a string or undefined.
 * @param val - The value to check.
 * @returns True if the value is a string or undefined.
 */
export const isStringOrUndefined = (val: unknown): val is string | undefined =>
  isString(val) || isUndefined(val);

/**
 * Checks if a value is a string or nullish (undefined or null).
 * @param val - The value to check.
 * @returns True if the value is a string or nullish.
 */
export const isStringOrNullish = (
  val: unknown,
): val is string | null | undefined => isString(val) || isNullish(val);

/**
 * Checks if a value is boolean.
 * @param val - The value to check.
 * @returns True if the value is boolean.
 */
export const isBoolean = (val: unknown): val is boolean =>
  typeof val === "boolean";

/**
 * Checks if a value is boolean or undefined.
 * @param val - The value to check.
 * @returns True if the value is boolean or undefined.
 */
export const isBooleanOrUndefined = (
  val: unknown,
): val is boolean | undefined => isBoolean(val) || isUndefined(val);

/**
 * Checks if a value is a Date object.
 * @param val - The value to check.
 * @returns True if the value is a Date instance.
 */
export const isDate = (val: unknown): val is Date =>
  isObject(val) &&
  isFunction((val as Date).getTime) &&
  Object.prototype.toString.call(val) === "[object Date]";

/**
 * Checks if an event is a TouchEvent.
 * @param event - The event to check.
 * @returns True if the event is a TouchEvent.
 */
export const isTouchEvent = (
  event: MouseEvent | TouchEvent | React.MouseEvent | React.TouchEvent,
): event is TouchEvent | React.TouchEvent => "touches" in (event as TouchEvent);

/**
 * Checks if a value is a boolean or nullish (undefined or null).
 * @param val - The value to check.
 * @returns True if the value is a boolean or nullish.
 */
export const isBooleanOrNullish = (
  val: unknown,
): val is boolean | null | undefined => isBoolean(val) || isNullish(val);

/**
 * Checks if a value is a finite number (excludes NaN, Infinity).
 * @param val - The value to check.
 * @returns True if the value is a finite number.
 */
export const isNumberFinite = (val: unknown): val is number => {
  return typeof val === "number" && Number.isFinite(val);
};

/**
 * Checks if a value is a finite number or nullish (undefined or null).
 * @param val - The value to check.
 * @returns True if the value is a finite number or nullish.
 */
export const isNumberFiniteOrNullish = (
  val: unknown,
): val is number | null | undefined => isNumberFinite(val) || isNullish(val);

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
  constructor: abstract new (...args: A) => T,
): val is T =>
  isFunction(constructor) &&
  isObject(constructor.prototype) &&
  val instanceof constructor;

/**
 * Gets the Window object of a node. This can be used to correctly identify types across
 * different contexts (iframes etc).
 * @param node - The node to get the owner Window for.
 * @returns The owner Window, or null if not available.
 */
export const getNodeWindow = (
  node: unknown,
): (Window & typeof globalThis) | null => {
  if (!isObject(node)) return null;

  const nodeAsNode = node as Node;
  if (nodeAsNode.ownerDocument) return nodeAsNode.ownerDocument.defaultView;

  return (node as Document).defaultView || null;
};

/** Returns true if value is a File. */
export const isFile = (value: unknown): value is File =>
  isInstanceOf(value, File);

/** Returns true if the value is a Node. */
export const isNode = (node: unknown): node is Node => {
  const ownerDocumentWindow = getNodeWindow(node);
  return Boolean(
    ownerDocumentWindow && isInstanceOf(node, ownerDocumentWindow.Node),
  );
};

/** Returns true if the value is an Element. */
export const isElement = (
  elem: unknown,
  ownerWindow?: Window & typeof globalThis,
): elem is Element => {
  const ownerDocumentWindow = ownerWindow ?? getNodeWindow(elem);
  return Boolean(
    ownerDocumentWindow && isInstanceOf(elem, ownerDocumentWindow.Element),
  );
};

/** Returns true if the value is an HTMLElement. */
export const isHTML = (elem: unknown): elem is HTMLElement => {
  const ownerDocumentWindow = getNodeWindow(elem);
  return Boolean(
    ownerDocumentWindow && isInstanceOf(elem, ownerDocumentWindow.HTMLElement),
  );
};

/** Returns true if the value is an SVGElement. */
export const isSVG = (elem: unknown): elem is SVGElement => {
  const ownerDocumentWindow = getNodeWindow(elem);
  return Boolean(
    ownerDocumentWindow && isInstanceOf(elem, ownerDocumentWindow.SVGElement),
  );
};

/** Returns true if the value is an HTMLDialogElement. */
export const isDialog = (elem: unknown): elem is HTMLDialogElement => {
  const ownerDocumentWindow = getNodeWindow(elem);
  return Boolean(
    ownerDocumentWindow &&
    isInstanceOf(elem, ownerDocumentWindow.HTMLDialogElement),
  );
};

/** Returns true if the value is an HTMLInputElement. */
export const isInput = (
  elem: unknown,
  ownerWindow?: Window & typeof globalThis,
): elem is HTMLInputElement => {
  const ownerDocumentWindow = ownerWindow ?? getNodeWindow(elem);
  return Boolean(
    ownerDocumentWindow &&
    isInstanceOf(elem, ownerDocumentWindow.HTMLInputElement),
  );
};

/** Returns true if the value is one of the following types:
 * - HTMLInputElement
 * - HTMLButtonElement
 * - HTMLSelectElement
 * - HTMLTextAreaElement
 * */
export const isFormControl = (
  elem: unknown,
  ownerWindow?: Window & typeof globalThis,
): elem is FormControl => {
  const ownerDocumentWindow = ownerWindow ?? getNodeWindow(elem);
  return ownerDocumentWindow
    ? isInput(elem, ownerDocumentWindow) ||
        isInstanceOf(elem, ownerDocumentWindow.HTMLButtonElement) ||
        isInstanceOf(elem, ownerDocumentWindow.HTMLSelectElement) ||
        isInstanceOf(elem, ownerDocumentWindow.HTMLTextAreaElement)
    : false;
};

/** Returns true if the value is one of the following types:
 * - HTMLInputElement
 * - HTMLButtonElement
 * - HTMLSelectElement
 * - HTMLOptionElement
 * - HTMLTextAreaElement
 * - HTMLFieldSetElement
 * - HTMLOptGroupElement
 * */
export const isInputType = (elem: unknown): elem is InputType => {
  const ownerDocumentWindow = getNodeWindow(elem);
  return ownerDocumentWindow
    ? isFormControl(elem, ownerDocumentWindow) ||
        isInstanceOf(elem, ownerDocumentWindow.HTMLOptionElement) ||
        isInstanceOf(elem, ownerDocumentWindow.HTMLFieldSetElement) ||
        isInstanceOf(elem, ownerDocumentWindow.HTMLOptGroupElement)
    : false;
};

/** Returns true if the node can be queried with querySelector/querySelectorAll. */
export const canQuery = (
  node: unknown,
): node is Element | Document | DocumentFragment => {
  const ownerDocumentWindow = getNodeWindow(node);
  return ownerDocumentWindow
    ? isElement(node, ownerDocumentWindow) ||
        isInstanceOf(node, ownerDocumentWindow.Document) ||
        isInstanceOf(node, ownerDocumentWindow.DocumentFragment)
    : false;
};

/** Returns true if the value is iterable (except strings). */
export const isIterableObj = (val: unknown): val is Iterable<unknown> =>
  isObject(val) && isFunction((val as Iterable<unknown>)[Symbol.iterator]);

/**
 * Finds all HTML and SVG elements matching a selector, including the element itself if
 * it matches.
 * @param selector - The selector to match against.
 * @param queryNodes - The node(s) to search within.
 * @param inclusive - Whether to include the `queryNodes` element(s) in the
 * results if they match the selector (defaults to `true` if `queryNodes` is provided).
 * @returns An array of matching elements.
 */
export const queryElements = (
  selector: string,
  queryNodes?: Iterable<Node> | Node | null,
  inclusive?: boolean,
): Array<HTMLElement | SVGElement> => {
  // setup parameters
  inclusive ??= Boolean(queryNodes);
  let nodes: Iterable<Node>;
  if (queryNodes) {
    nodes = isNode(queryNodes) ? [queryNodes] : queryNodes;
  } else if (queryNodes !== null) {
    nodes = [document];
  } else {
    return [];
  }

  // collect results
  const selectedElements = new Set<Element>();
  for (const elem of nodes) {
    if (!canQuery(elem)) continue;

    if (inclusive && isElement(elem) && elem.matches(selector))
      selectedElements.add(elem);

    for (const el of elem.querySelectorAll(selector)) selectedElements.add(el);
  }

  return [...selectedElements].filter((elem) => isHTML(elem) || isSVG(elem));
};

/**
 * Finds all HTML elements matching a selector, including the element itself if it
 * matches. Similar to {@link queryElements} but filters for HTML elements only.
 * @param selector - The selector to match against.
 * @param queryNodes - The node(s) to search within.
 * @param inclusive - Whether to include the `queryNodes` element(s) in the
 * results if they match the selector (defaults to `true` if `queryNodes` is provided).
 * @returns An array of matching elements.
 */
export const queryHTMLElements = (
  selector: string,
  queryNodes?: Iterable<Node> | Node | null,
  inclusive?: boolean,
): HTMLElement[] =>
  queryElements(selector, queryNodes, inclusive).filter((elem) => isHTML(elem));

/**
 * Finds all HTML input elements matching a selector, including the element itself if
 * it matches. Similar to {@link queryElements} but filters for input elements only.
 * @param selector - The selector to match against.
 * @param queryNodes - The node(s) to search within.
 * @param inclusive - Whether to include the `queryNodes` element(s) in the
 * results if they match the selector (defaults to `true` if `queryNodes` is provided).
 * @returns An array of matching elements.
 */
export const queryInputElements = (
  selector: string,
  queryNodes?: Iterable<Node> | Node | null,
  inclusive?: boolean,
): HTMLInputElement[] =>
  queryElements(selector, queryNodes, inclusive).filter((elem) =>
    isInput(elem),
  );

/**
 * Finds all HTML input-type (input, button, select, etc) elements matching a selector,
 * including the element itself if it matches. Similar to {@link queryElements} but
 * filters for input-type elements only.
 * @param selector - The selector to match against.
 * @param queryNodes - The node(s) to search within.
 * @param inclusive - Whether to include the `queryNodes` element(s) in the results if
 * they match the selector (defaults to `true` if `queryNodes` is provided).
 * @returns An array of matching elements.
 */
export const queryInputTypeElements = (
  selector: string,
  queryNodes?: Iterable<Node> | Node | null,
  inclusive?: boolean,
): InputType[] =>
  queryElements(selector, queryNodes, inclusive).filter((elem) =>
    isInputType(elem),
  );

/**
 * Debounce a function call.
 *
 * @param callback - Function to debounce.
 * @param id - Unique id required to avoid collisions when using independent instances
 * of the function.
 * @param delay - Time, in milliseconds that the timer should wait before the specified
 * function or code is executed.
 */
export const debounce: (
  callback: (...args: unknown[]) => unknown,
  id: string | number | symbol,
  delay: number,
) => void = (() => {
  const timeouts: Record<
    string | number | symbol,
    ReturnType<typeof setTimeout>
  > = {};
  return (callback, id, delay): void => {
    if (!isUndefined(timeouts[id])) clearTimeout(timeouts[id]);
    timeouts[id] = setTimeout(callback, delay);
  };
})();

/**
 * Executes a callback function when DOMContentLoaded fires. If the DOM is already
 * loaded, the callback is not executed.
 * @param callback - The function to execute when DOMContentLoaded fires.
 * @returns `true` if the DOM is still loading, and the event handler is set.
 * `false` if it is already loaded.
 */
export const onDOMContentLoaded = (callback: () => void): boolean => {
  const isLoading = document.readyState === "loading";
  if (isLoading) document.addEventListener("DOMContentLoaded", callback);
  return isLoading;
};

/**
 * Executes a callback function when/if the DOM is fully loaded.
 * @param callback - The function to execute when/if the DOM is ready.
 * @returns The return value of the callback if executed immediately, `null`
 * otherwise.
 */
export const onReady = <T>(callback: () => T): T | null =>
  onDOMContentLoaded(callback) ? null : callback();

/**
 * Executes a callback function when/if the DOM is fully loaded, returning a promise.
 * @param callback - The function to execute when/if the DOM is ready.
 * @returns A promise that resolves with the return value of the callback once the
 * DOM is ready.
 */
export const onReadyAsync = <T>(callback: () => T): Promise<T> =>
  new Promise((resolve) => {
    const resolveCallback = () => resolve(callback());
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", resolveCallback);
    else resolveCallback();
  });

/** Generates a random string ID. */
export const generateId = (): string => Math.random().toString(36).substring(2);
