import canQuery from "./can-query";
import isElement from "./is-element";
import isHTML from "./is-html";
import isInput from "./is-input";
import isInputType from "./is-input-type";
import isNode from "./is-node";
import isSVG from "./is-svg";
import { InputType } from "./types/types";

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
  if (queryNodes) nodes = isNode(queryNodes) ? [queryNodes] : queryNodes;
  else if (queryNodes !== null) nodes = [document];
  else return [];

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

export default queryElements;
