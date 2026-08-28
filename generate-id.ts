/** Generates a random string ID. */
const generateId = (): string => Math.random().toString(36).substring(2);

export default generateId;
