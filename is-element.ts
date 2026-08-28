import getNodeWindow from "./get-node-window";
import isInstanceOf from "./is-instance-of";

/** Returns true if the value is an Element. */
const isElement = (
  elem: unknown,
  ownerWindow?: Window & typeof globalThis,
): elem is Element => {
  const ownerDocumentWindow = ownerWindow ?? getNodeWindow(elem);
  return Boolean(
    ownerDocumentWindow && isInstanceOf(elem, ownerDocumentWindow.Element),
  );
};

export default isElement;
