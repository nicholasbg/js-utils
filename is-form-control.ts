import getNodeWindow from "./get-node-window";
import isInput from "./is-input";
import isInstanceOf from "./is-instance-of";
import { FormControl } from "./types/types";

/** Returns true if the value is one of the following types:
 * - HTMLInputElement
 * - HTMLButtonElement
 * - HTMLSelectElement
 * - HTMLTextAreaElement
 * */
const isFormControl = (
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

export default isFormControl;
