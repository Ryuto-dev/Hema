// Pure helpers for the DonorsPage city search keyboard shortcuts.

// "/" or Ctrl+K / Cmd+K. Shift or Alt with Ctrl/Cmd is left to the browser (e.g. Ctrl+Shift+K opens the console).
export function isSearchFocusShortcut(event) {
  if (event.key === "/") return true;
  const key = typeof event.key === "string" ? event.key.toLowerCase() : "";
  return (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && key === "k";
}

// True when the focused element already accepts typing, so shortcuts must not steal keys.
export function isTypingTarget(element) {
  const tag = element?.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || Boolean(element?.isContentEditable);
}

// Escape clears a non-empty query, otherwise blurs the input. Returns true when the key was handled.
export function handleSearchEscape(event, query, clearQuery) {
  if (event.key !== "Escape") return false;
  if (query) {
    clearQuery();
  } else {
    event.currentTarget.blur();
  }
  return true;
}
