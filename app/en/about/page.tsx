import type { Metadata } from "next";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AboutPageContent } from "@/components/pages/about-page";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { siteEn } from "@/lib/site";

export const metadata: Metadata = buildMetadata(
  siteEn,
  "about",
  "About",
  "Learn about Dr. Zain and the caring, convenient mobile veterinary clinic service built to make pet care easier at home."
);

export default function AboutEn() {
  const schema = [
    getBreadcrumbSchema([
      { name: siteEn.labels.home, path: "/en" },
      { name: siteEn.labels.about, path: "/en/about" },
    ]),
  ];
  return (
    <>
      <LocaleHtml lang="en" dir="ltr" />
      <SiteHeader content={siteEn} />
      <main>
        <AboutPageContent content={siteEn} />
      </main>
      <SiteFooter content={siteEn} />
      <MobileCtaBar content={siteEn} />
      <SeoSchema data={schema} />
    </>
  );
}
