"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/lib/site";
import { InstallAppButton } from "@/components/install-app-button";

export function MobileNav({ content }: { content: SiteContent }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: MouseEvent | TouchEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
    };
  }, [open]);

  return (
    <div className="mobile-nav" ref={rootRef}>
      <button
        type="button"
        className="menu-btn"
        aria-label={content.labels.menu}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="menu-icon" aria-hidden="true">{open ? "×" : "☰"}</span>
      </button>

      {open ? (
        <div className="mobile-menu" id="mobile-menu">
          <ul className="mobile-menu-links">
            {content.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-actions">
            <InstallAppButton content={content} className="btn btn-secondary btn-block" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
