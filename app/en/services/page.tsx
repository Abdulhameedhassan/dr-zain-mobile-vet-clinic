import type { Metadata } from "next";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SelfCanonical } from "@/components/self-canonical";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ServicesPageContent } from "@/components/pages/services-page";
import { buildMetadata, getPaths, getBreadcrumbSchema, getServicesSchema, getWebPageSchema, getHowToSchema, getFaqSchema } from "@/lib/seo";
import { siteEn } from "@/lib/site";

export const metadata: Metadata = buildMetadata(
  siteEn,
  "services",
  "Services",
  "Explore mobile veterinary services from Dr Zain Mobile Vet Clinic, including wellness exams, vaccinations, sick visits, and home-based pet care."
);

export default function ServicesEn() {
  const paths = getPaths("services");
  const currentPath = paths.currentPath("en");

  const schema = [
    getWebPageSchema(siteEn, "/en/services", siteEn.labels.services, "Mobile veterinary services in Alexandria."),
    getBreadcrumbSchema([
      { name: siteEn.labels.home, path: "/en" },
      { name: siteEn.labels.services, path: "/en/services" },
    ]),
    getServicesSchema(siteEn),
    getHowToSchema(siteEn),
    getFaqSchema(siteEn),
  ];
  return (
    <>
      <SelfCanonical currentPath={currentPath} arPath={paths.arPath} enPath={paths.enPath} />
      <LocaleHtml lang="en" dir="ltr" />
      <SiteHeader content={siteEn} />
      <main>
        <ServicesPageContent content={siteEn} />
      </main>
      <SiteFooter content={siteEn} />
      <MobileCtaBar content={siteEn} />
      <SeoSchema data={schema} />
    </>
  );
}
