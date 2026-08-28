import getNodeWindow from "./get-node-window";
import isInstanceOf from "./is-instance-of";

/** Returns true if the value is an HTMLInputElement. */
const isInput = (
  elem: unknown,
  ownerWindow?: Window & typeof globalThis,
): elem is HTMLInputElement => {
  const ownerDocumentWindow = ownerWindow ?? getNodeWindow(elem);
  return Boolean(
    ownerDocumentWindow &&
      isInstanceOf(elem, ownerDocumentWindow.HTMLInputElement),
  );
};

export default isInput;
