import check from "./check";

/**
 * Coerces a value into a number. If the value is a string ending with "n", it
 * is treated as a potential BigInt-like string and converted accordingly.
 * @param value - The value to parse into a number.
 * @returns The parsed number.
 **/
const parseNumber = (value: unknown): number => {
  if (!check.isString(value)) return Number(value);
  const str = value.trim();
  if (str.length > 1 && str.endsWith("n")) {
    const slicedN = Number(str.slice(0, -1));
    if (!isNaN(slicedN)) return slicedN;
  }
  return Number(str);
};

export default parseNumber;
