import type { Metadata } from "next";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SelfCanonical } from "@/components/self-canonical";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AboutPageContent } from "@/components/pages/about-page";
import { buildMetadata, getPaths, getBreadcrumbSchema, getWebPageSchema, getPersonSchema } from "@/lib/seo";
import { siteAr } from "@/lib/site";

export const metadata: Metadata = buildMetadata(
  siteAr,
  "about",
  "من نحن",
  "تعرف على د. زين وخدمة العيادة البيطرية المتنقلة التي تهدف إلى جعل العناية بحيوانك الأليف أسهل وأكثر راحة في المنزل."
);

export default function AboutPage() {
  const paths = getPaths("about");
  const currentPath = paths.currentPath("ar");

  const schema = [
    getWebPageSchema(siteAr, "/about", siteAr.labels.about, siteAr.doctor.bio),
    getBreadcrumbSchema([
      { name: siteAr.labels.home, path: "/" },
      { name: siteAr.labels.about, path: "/about" },
    ]),
    getPersonSchema(siteAr),
  ];
  return (
    <>
      <SelfCanonical currentPath={currentPath} arPath={paths.arPath} enPath={paths.enPath} />
      <LocaleHtml lang="ar" dir="rtl" />
      <SiteHeader content={siteAr} />
      <main>
        <AboutPageContent content={siteAr} />
      </main>
      <SiteFooter content={siteAr} />
      <MobileCtaBar content={siteAr} />
      <SeoSchema data={schema} />
    </>
  );
}
