import { describe, expect, it } from "vitest";
import check from "../check";

describe("check", () => {
  describe("single-type predicates", () => {
    it("isString", () => {
      expect(check.isString("a")).toBe(true);
      expect(check.isString(1)).toBe(false);
    });

    it("isNumber", () => {
      expect(check.isNumber(1)).toBe(true);
      expect(check.isNumber("1")).toBe(false);
    });

    it("isBoolean", () => {
      expect(check.isBoolean(true)).toBe(true);
      expect(check.isBoolean(0)).toBe(false);
    });

    it("isBigint", () => {
      expect(check.isBigInt(1n)).toBe(true);
      expect(check.isBigInt(1)).toBe(false);
    });

    it("isSymbol", () => {
      expect(check.isSymbol(Symbol("s"))).toBe(true);
      expect(check.isSymbol("s")).toBe(false);
    });

    it("isFunction", () => {
      expect(check.isFunction(() => {})).toBe(true);
      expect(check.isFunction({})).toBe(false);
    });

    it("isObject", () => {
      expect(check.isObject({})).toBe(true);
      expect(check.isObject(null)).toBe(false);
    });

    it("isArray", () => {
      expect(check.isArray([1, 2])).toBe(true);
      expect(check.isArray({})).toBe(false);
    });

    it("isIterableObj", () => {
      expect(check.isIterableObj([1, 2])).toBe(true);
      expect(check.isIterableObj(new Set())).toBe(true);
      expect(check.isIterableObj("a")).toBe(false);
      expect(check.isIterableObj({})).toBe(false);
    });

    it("isDate", () => {
      expect(check.isDate(new Date())).toBe(true);
      expect(check.isDate("2020-01-01")).toBe(false);
    });

    it("isNull", () => {
      expect(check.isNull(null)).toBe(true);
      expect(check.isNull(undefined)).toBe(false);
    });

    it("isUndefined", () => {
      expect(check.isUndefined(undefined)).toBe(true);
      expect(check.isUndefined(null)).toBe(false);
    });

    it("isNullish", () => {
      expect(check.isNullish(null)).toBe(true);
      expect(check.isNullish(undefined)).toBe(true);
      expect(check.isNullish(0)).toBe(false);
    });

    it("isFalsy", () => {
      expect(check.isFalsy(false)).toBe(true);
      expect(check.isFalsy(0)).toBe(true);
      expect(check.isFalsy(-0)).toBe(true);
      expect(check.isFalsy(0n)).toBe(true);
      expect(check.isFalsy("")).toBe(true);
      expect(check.isFalsy(null)).toBe(true);
      expect(check.isFalsy(undefined)).toBe(true);
      expect(check.isFalsy(NaN)).toBe(true);
      expect(check.isFalsy("a")).toBe(false);
      expect(check.isFalsy(1)).toBe(false);
      expect(check.isFalsy({})).toBe(false);
    });
  });

  describe("Or chains", () => {
    it("isBooleanOrUndefined", () => {
      expect(check.isBooleanOrUndefined(true)).toBe(true);
      expect(check.isBooleanOrUndefined(undefined)).toBe(true);
      expect(check.isBooleanOrUndefined(null)).toBe(false);
    });

    it("isStringOrNumber", () => {
      expect(check.isStringOrNumber("x")).toBe(true);
      expect(check.isStringOrNumber(2)).toBe(true);
      expect(check.isStringOrNumber(true)).toBe(false);
    });

    it("isNodeOrNumber falls back to the untyped index signature (DOM + core is a cross-domain chain)", () => {
      expect(check.isNodeOrNumber?.(document.createElement("div"))).toBe(true);
      expect(check.isNodeOrNumber?.(2)).toBe(true);
      expect(check.isNodeOrNumber?.(true)).toBe(false);
    });

    it("chains more than two types", () => {
      expect(check.isStringOrNumberOrNullish("x")).toBe(true);
      expect(check.isStringOrNumberOrNullish(2)).toBe(true);
      expect(check.isStringOrNumberOrNullish(null)).toBe(true);
      expect(check.isStringOrNumberOrNullish(undefined)).toBe(true);
      expect(check.isStringOrNumberOrNullish({})).toBe(false);
    });

    it("falls back to the untyped index signature beyond three chained types", () => {
      expect(check.isStringOrNumberOrBooleanOrNullish?.("x")).toBe(true);
      expect(check.isStringOrNumberOrBooleanOrNullish?.(true)).toBe(true);
      expect(check.isStringOrNumberOrBooleanOrNullish?.(null)).toBe(true);
      expect(check.isStringOrNumberOrBooleanOrNullish?.({})).toBe(false);
    });
  });

  describe("'are' multi-value predicates", () => {
    it("checks a single type against every item in an iterable", () => {
      expect(check.areString(["a", "b", "c"])).toBe(true);
      expect(check.areString(["a", 1, "c"])).toBe(false);
      expect(check.areString([])).toBe(true);
    });
    it("checks a single type against every item in an iterable - falsy", () => {
      expect(check.areFalsy([false, 0, "", null, undefined, NaN])).toBe(true);
      expect(check.areFalsy([false, 1])).toBe(false);
      expect(check.areFalsy([])).toBe(true);
    });

    it("checks an Or chain against every item in an iterable", () => {
      expect(check.areStringOrNumber(["a", 1, "b"])).toBe(true);
      expect(check.areStringOrNumber(["a", true, "b"])).toBe(false);
    });

    it("tolerates a pluralized type name", () => {
      expect(check.areStrings(["a", "b", "c"])).toBe(true);
      expect(check.areStrings(["a", 1, "c"])).toBe(false);
      expect(check.areStringsOrNumbers(["a", 1, "b"])).toBe(true);
      expect(check.areStringsOrNumbersOrBooleans(["a", 1, true])).toBe(true);
    });

    it("areStringsOrNodesOrBooleans falls back to the untyped index signature (DOM + core is a cross-domain chain)", () => {
      expect(
        check.areStringsOrNodesOrBooleans?.([
          "a",
          document.createElement("div"),
          true,
        ]),
      ).toBe(true);
    });

    it("narrows the argument to the guarded array type", () => {
      const vals: unknown[] = ["a", "b", "c"];
      if (check.areString(vals)) {
        vals.forEach((val) => val.toUpperCase());
      }
      if (check.areStringOrArray(vals)) {
        vals.forEach((val) => val.length);
      }
      if (check.areStringsOrArrays(vals)) {
        vals.forEach((val) => val.length);
      }
      if (check.areStringsOrBooleansOrNumbers(vals)) {
        vals.forEach((val) => val.toString());
      }
    });

    it("falls back to the untyped index signature beyond three chained types", () => {
      expect(
        check.areStringsOrNumbersOrBooleansOrDates?.([
          "a",
          1,
          true,
          new Date(),
        ]),
      ).toBe(true);
      expect(
        check.areStringOrNumberOrBooleanOrDate?.(["a", 1, true, new Date()]),
      ).toBe(true);
    });

    it("returns undefined for an unknown base type", () => {
      expect(check.areBanana).toBeUndefined();
    });

    it("returns undefined for 'are' with no following type", () => {
      expect(check.are).toBeUndefined();
    });

    it("returns the same function instance on repeated access", () => {
      expect(check.areString).toBe(check.areString);
    });
  });

  describe("type narrowing", () => {
    it("narrows to the guarded type inside the if-block", () => {
      const checkValue = (val: unknown) => {
        if (check.isString(val)) {
          val.toUpperCase();
          return true;
        }
        if (check.isNumber(val)) {
          val.toFixed();
          return true;
        }
        if (check.isNumberOrStringOrUndefined(val)) {
          return true;
        }
        if (check.isDateOrNull(val)) {
          return true;
        }
        return false;
      };

      expect(checkValue("x")).toBe(true);
      expect(checkValue(1)).toBe(true);
      expect(checkValue(undefined)).toBe(true);
      expect(checkValue(true)).toBe(false);
    });

    it("narrows to the full union for Or chains", () => {
      const val: unknown = 42;
      if (check.isStringOrNumberOrNullish(val)) {
        val satisfies string | number | null | undefined;
      }
    });
  });

  describe("invalid keys", () => {
    it("returns undefined when the key doesn't start with 'is'", () => {
      expect(check.hasString).toBeUndefined();
    });

    it("returns undefined for 'is' with no following type", () => {
      expect(check.is).toBeUndefined();
    });

    it("returns undefined for an unknown base type", () => {
      expect(check.isBanana).toBeUndefined();
    });

    it("returns undefined for an unknown connector", () => {
      expect(check.isBooleanXorUndefined).toBeUndefined();
    });

    it("returns undefined for a trailing connector with no following type", () => {
      expect(check.isBooleanOr).toBeUndefined();
    });

    it("returns undefined for a connector followed by an unknown type", () => {
      expect(check.isBooleanOrBanana).toBeUndefined();
    });

    it("returns undefined for non-string keys", () => {
      const key = Symbol("isBoolean");
      expect((check as Record<symbol, unknown>)[key]).toBeUndefined();
    });
  });

  describe("caching", () => {
    it("returns the same function instance on repeated access", () => {
      expect(check.isBooleanOrUndefined).toBe(check.isBooleanOrUndefined);
    });

    it("caches undefined results for invalid keys too", () => {
      expect(check.isBanana).toBe(check.isBanana);
    });
  });
});
