import getNodeWindow from "./get-node-window";
import isInstanceOf from "./is-instance-of";

/** Returns true if the value is a Node. */
const isNode = (node: unknown): node is Node => {
  const ownerDocumentWindow = getNodeWindow(node);
  return Boolean(
    ownerDocumentWindow && isInstanceOf(node, ownerDocumentWindow.Node),
  );
};

export default isNode;
