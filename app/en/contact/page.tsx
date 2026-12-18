import type { Metadata } from "next";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SelfCanonical } from "@/components/self-canonical";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ContactPageContent } from "@/components/pages/contact-page";
import { buildMetadata } from "@/lib/seo";
import { getPaths, getBreadcrumbSchema } from "@/lib/seo";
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
    getBreadcrumbSchema([
      { name: siteEn.labels.home, path: "/en" },
      { name: siteEn.labels.contact, path: "/en/contact" },
    ]),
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
