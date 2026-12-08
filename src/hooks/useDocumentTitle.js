import { useEffect } from "react";

const SITE_URL = "https://hema-blood.vercel.app";

/**
 * Sets document.title and the <meta name="description"> for the current page.
 * When a route path is passed, also keeps <link rel="canonical"> and
 * <meta property="og:url"> in sync so search engines and social previews see
 * the actual route instead of the site root. The previous values are restored
 * when the component unmounts. Has no external dependencies.
 */
export function useDocumentTitle(title, description, routePath) {
  useEffect(() => {
    if (typeof document === "undefined") return;
    const previousTitle = document.title;
    if (title !== undefined) document.title = title;

    if (typeof document.querySelector !== "function" || !document.head) {
      return () => {
        document.title = previousTitle;
      };
    }

    let meta = document.querySelector('meta[name="description"]');
    const created = !meta;
    if (created) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    const previousDescription = meta.getAttribute("content");

    if (description !== undefined) meta.setAttribute("content", description);

    // Canonical + og:url follow the route (#229). Guarded for the headless
    // Node tests, and the original values are restored on unmount so a page
    // that mounts without a routePath puts the site root back.
    let canonical = null;
    let canonicalCreated = false;
    let previousCanonical = null;
    let ogUrl = null;
    let ogUrlCreated = false;
    let previousOgUrl = null;
    if (routePath !== undefined && typeof document.querySelector === "function" && document.head) {
      canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) previousCanonical = canonical.getAttribute("href");
      ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) previousOgUrl = ogUrl.getAttribute("content");
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
        canonicalCreated = true;
      }
      if (!ogUrl) {
        ogUrl = document.createElement("meta");
        ogUrl.setAttribute("property", "og:url");
        document.head.appendChild(ogUrl);
        ogUrlCreated = true;
      }
      const url = `${SITE_URL}${routePath === "" ? "/" : routePath}`;
      canonical.setAttribute("href", url);
      ogUrl.setAttribute("content", url);
    }

    return () => {
      document.title = previousTitle;
      if (created) {
        meta.remove();
      } else if (previousDescription !== null) {
        meta.setAttribute("content", previousDescription);
      }
      if (canonicalCreated) {
        canonical.remove();
      } else if (canonical && previousCanonical !== null) {
        canonical.setAttribute("href", previousCanonical);
      }
      if (ogUrlCreated) {
        ogUrl.remove();
      } else if (ogUrl && previousOgUrl !== null) {
        ogUrl.setAttribute("content", previousOgUrl);
      }
    };
  }, [title, description, routePath]);
}
