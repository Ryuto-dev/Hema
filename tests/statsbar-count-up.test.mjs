// Regression test: StatsBar numbers must count up from 0 when the component mounts.
// Bundles StatsBar with esbuild and renders it into a minimal fake DOM, with
// requestAnimationFrame and performance.now driven manually by the test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const harness = `
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import StatsBar from "./src/components/StatsBar.jsx";
export { createElement, createRoot, StatsBar };
`;

const { outputFiles } = await build({
  stdin: { contents: harness, resolveDir: root, loader: "js" },
  bundle: true,
  format: "esm",
  write: false,
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "silent",
});
const { createElement, createRoot, StatsBar } = await import(
  "data:text/javascript;base64," + Buffer.from(outputFiles[0].text).toString("base64")
);

// ---- minimal fake DOM -------------------------------------------------------
class FakeNode {
  constructor(nodeType, nodeName, text) {
    this.nodeType = nodeType;
    this.nodeName = nodeName;
    this.childNodes = [];
    this.parentNode = null;
    this.listeners = {};
    this._text = text;
    this.attrs = {};
    this.style = {};
  }
  get nodeValue() {
    return this._text;
  }
  set nodeValue(v) {
    this._text = String(v);
  }
  get textContent() {
    if (this.nodeType === 3) return this._text;
    return this.childNodes.map((c) => c.textContent).join("");
  }
  set textContent(v) {
    this.childNodes = [];
    if (v !== "") this.appendChild(new FakeNode(3, "#text", String(v)));
  }
  get firstChild() {
    return this.childNodes[0] ?? null;
  }
  get ownerDocument() {
    return fakeDocument;
  }
  get document() {
    return fakeDocument;
  }
  get HTMLIFrameElement() {
    return globalThis.HTMLIFrameElement;
  }
  get isConnected() {
    return true;
  }
  appendChild(child) {
    if (child.parentNode) child.parentNode.removeChild(child);
    child.parentNode = this;
    this.childNodes.push(child);
    return child;
  }
  insertBefore(child, ref) {
    if (child.parentNode) child.parentNode.removeChild(child);
    child.parentNode = this;
    const i = this.childNodes.indexOf(ref);
    if (i < 0) this.childNodes.push(child);
    else this.childNodes.splice(i, 0, child);
    return child;
  }
  removeChild(child) {
    this.childNodes = this.childNodes.filter((c) => c !== child);
    child.parentNode = null;
    return child;
  }
  setAttribute(k, v) {
    this.attrs[k] = String(v);
  }
  removeAttribute(k) {
    delete this.attrs[k];
  }
  addEventListener(type, fn) {
    (this.listeners[type] ??= []).push(fn);
  }
  removeEventListener() {}
}
const fakeDocument = {
  nodeType: 9,
  activeElement: null,
  defaultView: null,
  createElement: (t) => new FakeNode(1, t.toUpperCase()),
  // React renders SVG elements (the Lucide icons) through createElementNS.
  createElementNS: (ns, t) => new FakeNode(1, t.toUpperCase()),
  createTextNode: (t) => new FakeNode(3, "#text", String(t)),
  addEventListener() {},
  removeEventListener() {},
};
fakeDocument.defaultView = globalThis;

// ---- controlled clock and animation frames ----------------------------------
let clock = 1000;
let nextFrameId = 1;
const pendingFrames = new Map();
const flushTasks = () => new Promise((resolve) => setTimeout(resolve, 50));

function runFrameAt(time) {
  clock = time;
  const callbacks = [...pendingFrames.values()];
  pendingFrames.clear();
  for (const cb of callbacks) cb(time);
}

globalThis.window = globalThis;
globalThis.HTMLIFrameElement = class {};
globalThis.document = fakeDocument;
Object.defineProperty(globalThis, "navigator", {
  value: { userAgent: "node" },
  configurable: true,
  writable: true,
});
let reducedMotion = false;
globalThis.matchMedia = () => ({ matches: reducedMotion });
globalThis.requestAnimationFrame = (cb) => {
  const id = nextFrameId++;
  pendingFrames.set(id, cb);
  return id;
};
globalThis.cancelAnimationFrame = (id) => pendingFrames.delete(id);
Object.defineProperty(globalThis, "performance", {
  value: { now: () => clock },
  configurable: true,
  writable: true,
});

// stats-grid > stat-card > stat-value (the first card is "Registered Donors")
function readTotal(container) {
  return container.childNodes[0].childNodes[0].childNodes[0].textContent;
}

test("StatsBar counts up from 0 to the value on mount", async () => {
  const container = fakeDocument.createElement("div");
  const reactRoot = createRoot(container);
  clock = 1000;
  reactRoot.render(createElement(StatsBar, { total: 100, available: 5, bloodGroups: 8 }));
  await flushTasks();

  assert.ok(
    pendingFrames.size > 0,
    "count-up did not start on mount: no animation frame was requested",
  );

  const seen = [];
  for (const elapsed of [125, 250, 375, 500, 625]) {
    runFrameAt(1000 + elapsed);
    await flushTasks();
    seen.push(readTotal(container));
  }

  assert.ok(
    seen.some((v) => Number(v) > 0 && Number(v) < 100),
    `expected intermediate values during the count-up, saw ${JSON.stringify(seen)}`,
  );
  assert.equal(seen.at(-1), "100", `expected final value 100, saw ${JSON.stringify(seen)}`);

  reactRoot.unmount();
});

test("StatsBar keeps its display in sync when reduced motion is toggled off", async () => {
  const container = fakeDocument.createElement("div");
  const reactRoot = createRoot(container);
  reducedMotion = true;

  reactRoot.render(createElement(StatsBar, { total: 100, available: 5, bloodGroups: 8 }));
  await flushTasks();
  assert.equal(readTotal(container), "100", "reduced motion should render the value immediately");

  reducedMotion = false;
  reactRoot.render(createElement(StatsBar, { total: 100, available: 5, bloodGroups: 8 }));
  await flushTasks();
  runFrameAt(clock + 16);
  await flushTasks();
  assert.equal(readTotal(container), "100", "disabling reduced motion must not reset the value");

  reactRoot.unmount();
  reducedMotion = false;
});
