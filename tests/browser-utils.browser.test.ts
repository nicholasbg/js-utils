import { describe, expect, it } from "vitest";
import {
  isDialog,
  isElement,
  isFile,
  isFormControl,
  isHTML,
  isInput,
  isInputType,
} from "../check";
import {
  canQuery,
  queryElements,
  queryHTMLElements,
  queryInputElements,
  queryInputTypeElements,
} from "../index";

describe("browser utility behavior", () => {
  it("queries DOM elements with inclusive support", () => {
    document.body.innerHTML = `
      <div id="root" class="target">
        <span class="target">text</span>
        <svg class="target"></svg>
      </div>
    `;

    const root = document.getElementById("root") as HTMLElement;
    const all = queryElements(".target", root);

    expect(all.length).toBe(3);
    expect(all.some((el) => el === root)).toBe(true);

    const htmlOnly = queryHTMLElements(".target", root);
    expect(htmlOnly.length).toBe(2);
  });

  it("queries input and input-type elements", () => {
    document.body.innerHTML = `
      <div id="scope">
        <input class="field" />
        <button class="field"></button>
        <select class="field"><option class="field"></option></select>
        <textarea class="field"></textarea>
        <fieldset class="field"></fieldset>
        <optgroup class="field"></optgroup>
      </div>
    `;

    const scope = document.getElementById("scope") as HTMLElement;

    expect(queryInputElements(".field", scope).length).toBe(1);
    expect(queryInputTypeElements(".field", scope).length).toBe(7);
  });

  it("checks DOM type guards", () => {
    const input = document.createElement("input");
    const dialog = document.createElement("dialog");

    expect(isElement(input)).toBe(true);
    expect(isHTML(input)).toBe(true);
    expect(isInput(input)).toBe(true);
    expect(isFormControl(input)).toBe(true);
    expect(isInputType(input)).toBe(true);
    expect(isDialog(dialog)).toBe(true);

    const frag = document.createDocumentFragment();
    expect(canQuery(frag)).toBe(true);
  });

  it("checks file type guard", () => {
    const file = new File(["hello"], "test.txt", { type: "text/plain" });
    expect(isFile(file)).toBe(true);
    expect(isFile({ name: "fake" })).toBe(false);
  });
});
