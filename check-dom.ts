import check from "./check";
import type { CheckDOM } from "./types/check";

// Same underlying Proxy as `check` (every checker, DOM included, is
// registered there already) - this just exposes it under a narrower type so
// DOM Or-chains (isNodeOrElement, areHTMLOrSVG, etc) get precise type-guard
// narrowing without growing Check's own combinatorial type domain.
const checkDOM = check as unknown as CheckDOM;

export default checkDOM;
