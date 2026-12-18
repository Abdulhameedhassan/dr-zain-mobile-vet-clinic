import type { Metadata } from "next";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SelfCanonical } from "@/components/self-canonical";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { HomePageContent } from "@/components/pages/home-page";
import { buildMetadata, getPaths, getBreadcrumbSchema, getServicesSchema, getFaqSchema, getWebPageSchema, getHowToSchema } from "@/lib/seo";
import { siteAr } from "@/lib/site";

export const metadata: Metadata = buildMetadata(
  siteAr,
  "home",
  `${siteAr.name} | ${siteAr.tagline}`,
  siteAr.description
);

export default function Home() {
  const paths = getPaths("home");
  const currentPath = paths.currentPath("ar");

  const schema = [
    getWebPageSchema(siteAr, "/", siteAr.name, siteAr.description),
    getBreadcrumbSchema([{ name: siteAr.labels.home, path: "/" }]),
    getServicesSchema(siteAr),
    getFaqSchema(siteAr),
    getHowToSchema(siteAr),
  ];
  return (
    <>
      <SelfCanonical currentPath={currentPath} arPath={paths.arPath} enPath={paths.enPath} />
      <LocaleHtml lang="ar" dir="rtl" />
      <SiteHeader content={siteAr} />
      <main>
        <HomePageContent content={siteAr} />
      </main>
      <SiteFooter content={siteAr} />
      <MobileCtaBar content={siteAr} />
      <SeoSchema data={schema} />
    </>
  );
}
