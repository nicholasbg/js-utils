import getNodeWindow from "./get-node-window";
import isInstanceOf from "./is-instance-of";

/** Returns true if the value is an HTMLDialogElement. */
const isDialog = (elem: unknown): elem is HTMLDialogElement => {
  const ownerDocumentWindow = getNodeWindow(elem);
  return Boolean(
    ownerDocumentWindow &&
      isInstanceOf(elem, ownerDocumentWindow.HTMLDialogElement),
  );
};

export default isDialog;
