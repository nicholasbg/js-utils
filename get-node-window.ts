import check from "./check";

/**
 * Gets the Window object of a node. This can be used to correctly identify types across
 * different contexts (iframes etc).
 * @param node - The node to get the owner Window for.
 * @returns The owner Window, or null if not available.
 */
const getNodeWindow = (node: unknown): (Window & typeof globalThis) | null => {
  if (!node || !check.isObject(node)) return null;

  const nodeAsNode = node as Node;
  if (nodeAsNode.ownerDocument) return nodeAsNode.ownerDocument.defaultView;

  return (node as Document).defaultView || null;
};

export default getNodeWindow;
