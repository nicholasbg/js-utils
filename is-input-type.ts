import getNodeWindow from "./get-node-window";
import isFormControl from "./is-form-control";
import isInstanceOf from "./is-instance-of";
import { InputType } from "./types/types";

/** Returns true if the value is one of the following types:
 * - HTMLInputElement
 * - HTMLButtonElement
 * - HTMLSelectElement
 * - HTMLOptionElement
 * - HTMLTextAreaElement
 * - HTMLFieldSetElement
 * - HTMLOptGroupElement
 * */
const isInputType = (elem: unknown): elem is InputType => {
  const ownerDocumentWindow = getNodeWindow(elem);
  return ownerDocumentWindow
    ? isFormControl(elem, ownerDocumentWindow) ||
        isInstanceOf(elem, ownerDocumentWindow.HTMLOptionElement) ||
        isInstanceOf(elem, ownerDocumentWindow.HTMLFieldSetElement) ||
        isInstanceOf(elem, ownerDocumentWindow.HTMLOptGroupElement)
    : false;
};

export default isInputType;
