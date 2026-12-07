import { test } from "node:test";
import assert from "node:assert/strict";
import { isSearchFocusShortcut, isTypingTarget, handleSearchEscape } from "../src/utils/searchShortcut.js";

const key = (k, mods = {}) => ({ key: k, ctrlKey: false, metaKey: false, shiftKey: false, altKey: false, ...mods });

test("/ focuses search", () => {
  assert.equal(isSearchFocusShortcut(key("/")), true);
});

test("Ctrl+K and Cmd+K focus search", () => {
  assert.equal(isSearchFocusShortcut(key("k", { ctrlKey: true })), true);
  assert.equal(isSearchFocusShortcut(key("K", { metaKey: true })), true);
});

test("Ctrl+Shift+K and Ctrl+Alt+K are left to the browser", () => {
  assert.equal(isSearchFocusShortcut(key("K", { ctrlKey: true, shiftKey: true })), false);
  assert.equal(isSearchFocusShortcut(key("k", { ctrlKey: true, altKey: true })), false);
});

test("plain k does not focus search", () => {
  assert.equal(isSearchFocusShortcut(key("k")), false);
});

test("typing targets are detected", () => {
  assert.equal(isTypingTarget({ tagName: "INPUT" }), true);
  assert.equal(isTypingTarget({ tagName: "TEXTAREA" }), true);
  assert.equal(isTypingTarget({ tagName: "DIV", isContentEditable: true }), true);
  assert.equal(isTypingTarget({ tagName: "BUTTON" }), false);
  assert.equal(isTypingTarget(null), false);
});

test("Escape clears a non-empty query without blurring", () => {
  let cleared = 0;
  let blurred = 0;
  const event = { key: "Escape", currentTarget: { blur: () => blurred++ } };
  assert.equal(handleSearchEscape(event, "Delhi", () => cleared++), true);
  assert.equal(cleared, 1);
  assert.equal(blurred, 0);
});

test("Escape blurs the input when the query is empty", () => {
  let cleared = 0;
  let blurred = 0;
  const event = { key: "Escape", currentTarget: { blur: () => blurred++ } };
  assert.equal(handleSearchEscape(event, "", () => cleared++), true);
  assert.equal(cleared, 0);
  assert.equal(blurred, 1);
});

test("other keys are ignored by the Escape handler", () => {
  const event = { key: "a", currentTarget: { blur: () => assert.fail("should not blur") } };
  assert.equal(handleSearchEscape(event, "x", () => assert.fail("should not clear")), false);
});
