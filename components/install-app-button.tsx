"use client";

import { useEffect, useState } from "react";
import type { SiteContent } from "@/lib/site";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export function InstallAppButton({
  content,
  className = "btn btn-secondary",
}: {
  content: SiteContent;
  className?: string;
}) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true ||
      window.matchMedia("(display-mode: window-controls-overlay)").matches;

    if (isStandalone || localStorage.getItem("pwa_installed") === "true") {
      setInstalled(true);
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };

    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
      localStorage.setItem("pwa_installed", "true");
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const onClick = async () => {
    if (installed) return;

    if (deferred) {
      try {
        await deferred.prompt();
        const choice = await deferred.userChoice;
        if (choice.outcome === "accepted") {
          setInstalled(true);
          localStorage.setItem("pwa_installed", "true");
        }
      } catch {
        // fallback
      }
      setDeferred(null);
      return;
    }

    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIos) {
      window.alert(content.labels.installAppIos);
      return;
    }

    window.alert(content.labels.installAppReady);
  };

  // Do not render until mounted to avoid hydration mismatch, and hide if already installed.
  if (!mounted || installed) return null;

  return (
    <button type="button" className={className} onClick={onClick} aria-label={content.labels.installApp}>
      <span aria-hidden="true" style={{ marginInlineEnd: "0.4rem" }}>⬇</span>
      {content.labels.installApp}
    </button>
  );
}
