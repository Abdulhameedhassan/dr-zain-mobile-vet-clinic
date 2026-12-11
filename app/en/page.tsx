import type { Metadata } from "next";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { HomePageContent } from "@/components/pages/home-page";
import { buildMetadata, getBreadcrumbSchema, getFaqSchema, getServicesSchema } from "@/lib/seo";
import { siteEn } from "@/lib/site";

export const metadata: Metadata = buildMetadata(
  siteEn,
  "home",
  `${siteEn.name} | ${siteEn.tagline}`,
  siteEn.description
);

export default function HomeEn() {
  const schema = [
    getBreadcrumbSchema([{ name: siteEn.labels.home, path: "/en" }]),
    getServicesSchema(siteEn),
    getFaqSchema(siteEn),
  ];
  return (
    <>
      <LocaleHtml lang="en" dir="ltr" />
      <SiteHeader content={siteEn} />
      <main>
        <HomePageContent content={siteEn} />
      </main>
      <SiteFooter content={siteEn} />
      <MobileCtaBar content={siteEn} />
      <SeoSchema data={schema} />
    </>
  );
}
