"use client";

import { useEffect } from "react";

type Props = {
  currentPath: string;
  arPath: string;
  enPath: string;
};

/**
 * Makes the canonical point to the CURRENT URL at runtime.
 * No domain is hard-coded: whatever host/domain the site is served from,
 * the canonical becomes that exact page URL.
 */
export function SelfCanonical({ currentPath, arPath, enPath }: Props) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const origin = window.location.origin;

    const setLink = (rel: string, href: string, hreflang?: string) => {
      const langSelector = hreflang ? `[hreflang="${hreflang}"]` : "";
      let el = document.head.querySelector<HTMLLinkElement>(
        `link[rel="${rel}"]${langSelector}:not([data-seo])`
      );
      if (!el) {
        el = document.createElement("link");
        el.rel = rel;
        if (hreflang) el.setAttribute("hreflang", hreflang);
        el.setAttribute("data-seo", "true");
        document.head.appendChild(el);
      }
      el.setAttribute("href", `${origin}${href}`);
    };

    setLink("canonical", currentPath);
    setLink("alternate", arPath, "ar-SA");
    setLink("alternate", enPath, "en");
    setLink("alternate", arPath, "x-default");
  }, [currentPath, arPath, enPath]);

  return null;
}
