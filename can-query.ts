import { isElement, isInstanceOf } from "./check";
import getNodeWindow from "./get-node-window";

/** Returns true if the node can be queried with querySelector/querySelectorAll. */
const canQuery = (
  node: unknown,
): node is Element | Document | DocumentFragment => {
  const ownerDocumentWindow = getNodeWindow(node);
  return ownerDocumentWindow
    ? isElement(node, ownerDocumentWindow) ||
        isInstanceOf(node, ownerDocumentWindow.Document) ||
        isInstanceOf(node, ownerDocumentWindow.DocumentFragment)
    : false;
};

export default canQuery;
