import type { Metadata } from "next";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SelfCanonical } from "@/components/self-canonical";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ContactPageContent } from "@/components/pages/contact-page";
import { buildMetadata, getPaths, getBreadcrumbSchema, getWebPageSchema, getContactSchema, getFaqSchema } from "@/lib/seo";
import { siteAr } from "@/lib/site";

export const metadata: Metadata = buildMetadata(
  siteAr,
  "contact",
  "تواصل واحجز زيارة",
  "تواصل مع عيادة د. زين البيطرية المتنقلة لحجز زيارة منزلية. اتصل أو راسلنا عبر واتساب أو أرسل طلب حجز."
);

export default function ContactPage() {
  const paths = getPaths("contact");
  const currentPath = paths.currentPath("ar");

  const schema = [
    getWebPageSchema(siteAr, "/contact", siteAr.labels.contact, "تواصل مع د. زين للحجز في الإسكندرية 24/7."),
    getBreadcrumbSchema([
      { name: siteAr.labels.home, path: "/" },
      { name: siteAr.labels.contact, path: "/contact" },
    ]),
    getContactSchema(siteAr),
    getFaqSchema(siteAr),
  ];
  return (
    <>
      <SelfCanonical currentPath={currentPath} arPath={paths.arPath} enPath={paths.enPath} />
      <LocaleHtml lang="ar" dir="rtl" />
      <SiteHeader content={siteAr} />
      <main>
        <ContactPageContent content={siteAr} />
      </main>
      <SiteFooter content={siteAr} />
      <MobileCtaBar content={siteAr} />
      <SeoSchema data={schema} />
    </>
  );
}
