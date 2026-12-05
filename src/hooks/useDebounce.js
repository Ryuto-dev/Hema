import { useState, useEffect } from "react";

/**
 * Returns `value` after it has stopped changing for `delay` milliseconds.
 * Useful for keeping expensive filtering or requests off every keystroke.
 */
export function useDebounce(value, delay = 150) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
