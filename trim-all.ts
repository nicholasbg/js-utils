/**
 * @description Remove extra whitespace
 * @param str string with extra whitespace
 * @return string is returned with all whitespace runs replaced with a
 *                  single space and whitespace removed from both ends of the
 *                  string
 * @example
 * trimAll(`
 *     Darkwing Duck
 *                  When there's trouble you
 *                                          Call DW
 * `);
 * @output "Darkwing Duck When there's trouble you Call DW"
 */
const trimAll = (str: string): string => str.replace(/\s+/g, " ").trim();

export default trimAll;
