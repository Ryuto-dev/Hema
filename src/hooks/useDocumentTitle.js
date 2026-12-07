import { useEffect } from "react";

/**
 * Sets document.title and the <meta name="description"> for the current page.
 * The previous values are restored when the component unmounts.
 * Has no external dependencies.
 */
export function useDocumentTitle(title, description) {
  useEffect(() => {
    const previousTitle = document.title;
    let meta = document.querySelector('meta[name="description"]');
    const created = !meta;
    if (created) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    const previousDescription = meta.getAttribute("content");

    if (title !== undefined) document.title = title;
    if (description !== undefined) meta.setAttribute("content", description);

    return () => {
      document.title = previousTitle;
      if (created) {
        meta.remove();
      } else if (previousDescription !== null) {
        meta.setAttribute("content", previousDescription);
      }
    };
  }, [title, description]);
}
