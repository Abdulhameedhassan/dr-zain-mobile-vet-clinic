import type { Metadata } from "next";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AboutPageContent } from "@/components/pages/about-page";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { siteAr } from "@/lib/site";

export const metadata: Metadata = buildMetadata(
  siteAr,
  "about",
  "من نحن",
  "تعرف على د. زين وخدمة العيادة البيطرية المتنقلة التي تهدف إلى جعل العناية بحيوانك الأليف أسهل وأكثر راحة في المنزل."
);

export default function AboutPage() {
  const schema = [
    getBreadcrumbSchema([
      { name: siteAr.labels.home, path: "/" },
      { name: siteAr.labels.about, path: "/about" },
    ]),
  ];
  return (
    <>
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
