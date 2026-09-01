import { describe, expect, it } from "vitest";
import checkDOM from "../check-dom";

describe("checkDOM", () => {
  describe("single-type predicates", () => {
    it("isNode", () => {
      expect(checkDOM.isNode(document.createElement("div"))).toBe(true);
      expect(checkDOM.isNode({})).toBe(false);
    });

    it("isElement", () => {
      expect(checkDOM.isElement(document.createElement("div"))).toBe(true);
      expect(checkDOM.isElement(document.createTextNode("x"))).toBe(false);
    });

    it("isHTML", () => {
      expect(checkDOM.isHTML(document.createElement("div"))).toBe(true);
      expect(
        checkDOM.isHTML(
          document.createElementNS("http://www.w3.org/2000/svg", "svg"),
        ),
      ).toBe(false);
    });

    it("isSVG", () => {
      expect(
        checkDOM.isSVG(
          document.createElementNS("http://www.w3.org/2000/svg", "svg"),
        ),
      ).toBe(true);
      expect(checkDOM.isSVG(document.createElement("div"))).toBe(false);
    });

    it("isInput", () => {
      expect(checkDOM.isInput(document.createElement("input"))).toBe(true);
      expect(checkDOM.isInput(document.createElement("div"))).toBe(false);
    });

    it("isDialog", () => {
      expect(checkDOM.isDialog(document.createElement("dialog"))).toBe(true);
      expect(checkDOM.isDialog(document.createElement("div"))).toBe(false);
    });

    it("isFile", () => {
      expect(checkDOM.isFile(new File(["x"], "x.txt"))).toBe(true);
      expect(checkDOM.isFile({})).toBe(false);
    });

    it("isFormControl", () => {
      expect(checkDOM.isFormControl(document.createElement("input"))).toBe(
        true,
      );
      expect(checkDOM.isFormControl(document.createElement("button"))).toBe(
        true,
      );
      expect(checkDOM.isFormControl(document.createElement("div"))).toBe(false);
    });

    it("isInputType", () => {
      expect(checkDOM.isInputType(document.createElement("input"))).toBe(true);
      expect(checkDOM.isInputType(document.createElement("option"))).toBe(true);
      expect(checkDOM.isInputType(document.createElement("div"))).toBe(false);
    });
  });

  describe("Or chains", () => {
    it("isElementOrDialog", () => {
      expect(checkDOM.isElementOrDialog(document.createElement("div"))).toBe(
        true,
      );
      expect(checkDOM.isElementOrDialog(document.createElement("dialog"))).toBe(
        true,
      );
      expect(checkDOM.isElementOrDialog({})).toBe(false);
    });
  });

  describe("'are' multi-value predicates", () => {
    it("checks a single type against every item in an iterable", () => {
      expect(
        checkDOM.areNode([
          document.createElement("div"),
          document.createElement("span"),
        ]),
      ).toBe(true);
      expect(checkDOM.areNode([document.createElement("div"), {}])).toBe(false);
      expect(checkDOM.areNode([])).toBe(true);
    });

    it("tolerates a pluralized type name", () => {
      expect(
        checkDOM.areElements([
          document.createElement("div"),
          document.createElement("span"),
        ]),
      ).toBe(true);
      expect(
        checkDOM.areElementsOrDialogs([
          document.createElement("div"),
          document.createElement("dialog"),
        ]),
      ).toBe(true);
    });
  });
});
