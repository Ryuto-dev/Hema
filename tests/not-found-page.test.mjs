import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// NotFoundPage touches real DOM APIs: the meta robots tag, document.title
// (via useDocumentTitle), and React Router links. A compact fake DOM with
// meta-attribute-aware querySelector covers the soft-404 behavior (#231).

class FakeNode {
  constructor(nodeType, nodeName, text) {
    this.nodeType = nodeType;
    this.nodeName = nodeName.toUpperCase();
    this.childNodes = [];
    this.parentNode = null;
    this.attrs = {};
    this.style = {};
    this._text = text ?? "";
  }
  get textContent() {
    if (this.nodeType === 3) return this._text;
    return this.childNodes.map((c) => c.textContent).join("");
  }
  set textContent(v) {
    this.childNodes = [];
    if (v !== "") this.appendChild(new FakeNode(3, "#text", String(v)));
  }
  appendChild(child) {
    if (child.parentNode) child.parentNode.removeChild(child);
    child.parentNode = this;
    this.childNodes.push(child);
    return child;
  }
  removeChild(child) {
    this.childNodes = this.childNodes.filter((c) => c !== child);
    child.parentNode = null;
  }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return this.attrs[k] ?? null; }
  remove() {
    if (this.parentNode) this.parentNode.removeChild(this);
  }
  removeAttribute(k) { delete this.attrs[k]; }
  addEventListener() {}
  removeEventListener() {}
  get isConnected() { return true; }
  get ownerDocument() { return fakeDocument; }
  get document() { return fakeDocument; }
  get HTMLIFrameElement() { return globalThis.HTMLIFrameElement; }
}

const head = new FakeNode(1, "HEAD");
const fakeDocument = {
  nodeType: 9,
  title: "",
  head,
  activeElement: null,
  createElement: (t) => new FakeNode(1, t),
  createTextNode: (t) => new FakeNode(3, "#text", String(t)),
  addEventListener() {},
  removeEventListener() {},
  // Only the selector shapes the app actually uses are supported here.
  querySelector(selector) {
    // The engine matches bracketed attribute pairs; pass the selector through.
    if (/^(meta|link)\[/.test(selector)) {
      return this.head.querySelectorAll(selector)[0] ?? null;
    }
    return null;
  },
};
// Minimal attribute selector engine: [name="value"] pairs only.
fakeDocument.head.querySelectorAll = (sel) => {
  const pairs = [...sel.matchAll(/\[([^=\]]+)="([^"]*)"\]/g)].map((m) => [m[1], m[2]]);
  const out = [];
  const walk = (node) => {
    for (const c of node.childNodes) {
      if (pairs.every(([k, v]) => c.attrs[k] === v)) out.push(c);
      walk(c);
    }
  };
  walk(fakeDocument.head);
  return out;
};

globalThis.document = fakeDocument;
globalThis.window = globalThis;
Object.defineProperty(globalThis, "navigator", { value: { userAgent: "node" }, configurable: true, writable: true });
globalThis.HTMLIFrameElement = class {};
globalThis.matchMedia = () => ({ matches: true });
globalThis.requestAnimationFrame = (cb) => setTimeout(() => cb(performance.now()), 0);
globalThis.cancelAnimationFrame = (id) => clearTimeout(id);

const harness = `
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import NotFoundPage from "./src/pages/NotFoundPage.jsx";
export { createElement, createRoot, MemoryRouter, NotFoundPage };
`;

const { outputFiles } = await build({
  stdin: { contents: harness, resolveDir: root, loader: "js", sourcefile: "harness.jsx" },
  bundle: true,
  format: "esm",
  write: false,
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "silent",
});
const { createElement, createRoot, MemoryRouter, NotFoundPage } = await import(
  "data:text/javascript;base64," + Buffer.from(outputFiles[0].text).toString("base64")
);

const flushTasks = async () => {
  // Two passes so React's scheduler message and the passive effects it
  // schedules both land before the assertions.
  await new Promise((resolve) => setTimeout(resolve, 50));
  await new Promise((resolve) => setTimeout(resolve, 50));
};

function mount() {
  const container = new FakeNode(1, "DIV");
  const root2 = createRoot(container);
  root2.render(createElement(MemoryRouter, null, createElement(NotFoundPage)));
  return { container, root2, unmount: () => root2.unmount() };
}

const robotsMeta = () => fakeDocument.head.querySelectorAll('meta[name="robots"]')[0] ?? null;

test("mounting NotFoundPage sets meta robots to noindex, follow", async () => {
  fakeDocument.head.childNodes = [];
  const mounted = mount();
  await flushTasks();
const meta = robotsMeta();
  assert.ok(meta, "no robots meta was created");
  assert.equal(meta.getAttribute("content"), "noindex, follow");
  mounted.unmount();
});

test("unmounting removes a robots meta the page created", async () => {
  fakeDocument.head.childNodes = [];
  const mounted = mount();
  await flushTasks();
  mounted.unmount();
  assert.equal(robotsMeta(), null, "the robots meta was left behind");
});

test("a pre-existing robots meta is restored on unmount, not removed", async () => {
  fakeDocument.head.childNodes = [];
  const previous = new FakeNode(1, "META");
  previous.setAttribute("name", "robots");
  previous.setAttribute("content", "index, follow");
  fakeDocument.head.appendChild(previous);

  const mounted = mount();
  await flushTasks();
  assert.equal(robotsMeta().getAttribute("content"), "noindex, follow");
  mounted.unmount();
  assert.equal(robotsMeta().getAttribute("content"), "index, follow");
});

test("the quick blood-group links target /donors?group=<type>", async () => {
  fakeDocument.head.childNodes = [];
  const mounted = mount();
  await flushTasks();
  const links = [];
  const walk = (node) => {
    for (const c of node.childNodes) {
      if (c.attrs.href?.startsWith("/donors?group=")) links.push(c);
      walk(c);
    }
  };
  walk(mounted.container);
  const groups = links.map((l) => decodeURIComponent(l.attrs.href.split("=")[1]));
  assert.deepEqual(groups, ["O-", "O+", "A+", "B+", "AB+"]);
  mounted.unmount();
});
