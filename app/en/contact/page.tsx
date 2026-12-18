import type { Metadata } from "next";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SelfCanonical } from "@/components/self-canonical";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ContactPageContent } from "@/components/pages/contact-page";
import { buildMetadata, getPaths, getBreadcrumbSchema, getWebPageSchema, getContactSchema, getFaqSchema } from "@/lib/seo";
import { siteEn } from "@/lib/site";

export const metadata: Metadata = buildMetadata(
  siteEn,
  "contact",
  "Contact & Book a Visit",
  "Contact Dr Zain Mobile Vet Clinic to book a home vet visit. Call, WhatsApp, or send a booking request."
);

export default function ContactEn() {
  const paths = getPaths("contact");
  const currentPath = paths.currentPath("en");

  const schema = [
    getWebPageSchema(siteEn, "/en/contact", siteEn.labels.contact, "Contact Dr. Zain for 24/7 mobile vet booking in Alexandria."),
    getBreadcrumbSchema([
      { name: siteEn.labels.home, path: "/en" },
      { name: siteEn.labels.contact, path: "/en/contact" },
    ]),
    getContactSchema(siteEn),
    getFaqSchema(siteEn),
  ];
  return (
    <>
      <SelfCanonical currentPath={currentPath} arPath={paths.arPath} enPath={paths.enPath} />
      <LocaleHtml lang="en" dir="ltr" />
      <SiteHeader content={siteEn} />
      <main>
        <ContactPageContent content={siteEn} />
      </main>
      <SiteFooter content={siteEn} />
      <MobileCtaBar content={siteEn} />
      <SeoSchema data={schema} />
    </>
  );
}
