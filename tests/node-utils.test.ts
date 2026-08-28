import { describe, expect, it } from "vitest";
import {
  areFalsy,
  areStrings,
  capitalizeFirstLetter,
  generateId,
  parseBoolean,
  parseBooleanOpen,
  parseBooleanStrict,
  parseNumber,
  toClassName,
  trimAll,
} from "../index";
import trimLower from "../trim-lower";

describe("general utility behavior", () => {
  it("validates falsy collections", () => {
    expect(areFalsy([0, "", false, null, undefined, NaN])).toBe(true);
    expect(areFalsy([0, "ok"])).toBe(false);
  });

  it("validates string collections", () => {
    expect(areStrings(["a", "b", "c"])).toBe(true);
    expect(areStrings(["a", 1, "c"])).toBe(false);
  });

  it("capitalizes the first letter", () => {
    expect(capitalizeFirstLetter("hello")).toBe("Hello");
  });

  it("parses numbers", () => {
    expect(parseNumber("42")).toBe(42);
    expect(parseNumber("  10n ")).toBe(10);
    expect(Number.isNaN(parseNumber("nope"))).toBe(true);
  });

  it("parses booleans", () => {
    expect(parseBoolean(" yes ")).toBe(true);
    expect(parseBoolean("off")).toBe(false);
    expect(parseBoolean("unknown")).toBe(false);

    expect(parseBooleanOpen("unknown")).toBe(true);
    expect(parseBooleanOpen("   ")).toBe(false);

    expect(parseBooleanStrict("true")).toBe(true);
    expect(parseBooleanStrict("TRUE")).toBe(false);
  });

  it("builds class name strings", () => {
    expect(toClassName("one", ["two", "   three   "], false, "")).toBe(
      "one two three",
    );
  });

  it("trims all whitespace runs", () => {
    expect(trimAll("  a\n\t  b   c  ")).toBe("a b c");
    expect(trimLower("  HeLLo  ")).toBe("hello");
  });

  it("generates base36-ish ids", () => {
    const id = generateId();
    expect(id.length).toBeGreaterThan(0);
    expect(id).toMatch(/^[a-z0-9]+$/);
  });
});
