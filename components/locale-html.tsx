"use client";

import { useEffect } from "react";

export function LocaleHtml({ lang, dir }: { lang: "ar" | "en"; dir: "rtl" | "ltr" }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);
  return null;
}
