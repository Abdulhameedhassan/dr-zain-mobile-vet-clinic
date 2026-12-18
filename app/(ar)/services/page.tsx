import type { Metadata } from "next";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SelfCanonical } from "@/components/self-canonical";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ServicesPageContent } from "@/components/pages/services-page";
import { buildMetadata, getPaths, getBreadcrumbSchema, getServicesSchema, getWebPageSchema, getHowToSchema, getFaqSchema } from "@/lib/seo";
import { siteAr } from "@/lib/site";

export const metadata: Metadata = buildMetadata(
  siteAr,
  "services",
  "الخدمات",
  "تعرف على خدمات عيادة د. زين البيطرية المتنقلة، بما في ذلك الفحوصات، التطعيمات، زيارات المرض، والرعاية المنزلية للحيوانات الأليفة."
);

export default function ServicesPage() {
  const paths = getPaths("services");
  const currentPath = paths.currentPath("ar");

  const schema = [
    getWebPageSchema(siteAr, "/services", siteAr.labels.services, "خدمات العيادة البيطرية المتنقلة في الإسكندرية."),
    getBreadcrumbSchema([
      { name: siteAr.labels.home, path: "/" },
      { name: siteAr.labels.services, path: "/services" },
    ]),
    getServicesSchema(siteAr),
    getHowToSchema(siteAr),
    getFaqSchema(siteAr),
  ];
  return (
    <>
      <SelfCanonical currentPath={currentPath} arPath={paths.arPath} enPath={paths.enPath} />
      <LocaleHtml lang="ar" dir="rtl" />
      <SiteHeader content={siteAr} />
      <main>
        <ServicesPageContent content={siteAr} />
      </main>
      <SiteFooter content={siteAr} />
      <MobileCtaBar content={siteAr} />
      <SeoSchema data={schema} />
    </>
  );
}
