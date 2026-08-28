import isInstanceOf from "./is-instance-of";

/** Returns true if value is a File. */
const isFile = (value: unknown): value is File => isInstanceOf(value, File);

export default isFile;
