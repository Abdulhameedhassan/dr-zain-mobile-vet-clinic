import type { Metadata } from "next";
import Link from "next/link";
import { LocaleHtml } from "@/components/locale-html";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteEn } from "@/lib/site";

export const metadata: Metadata = {
  title: "Offline",
  robots: { index: false, follow: false },
};

export default function OfflinePageEn() {
  return (
    <>
      <LocaleHtml lang="en" dir="ltr" />
      <SiteHeader content={siteEn} />
      <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">PWA</p>
            <h1>You are offline</h1>
            <p>No problem — try again when your connection is back. Some pages you visited before may still be available.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/en">Back to home</Link>
              <a className="btn btn-secondary" href={siteEn.phoneHref}>Call now</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter content={siteEn} />
    </>
  );
}
