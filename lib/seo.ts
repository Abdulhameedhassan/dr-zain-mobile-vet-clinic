import type { Metadata } from "next";
import { siteUrl, type SiteContent } from "@/lib/site";

type PageKey = "home" | "services" | "about" | "contact";

const pathMap: Record<PageKey, { ar: string; en: string }> = {
  home: { ar: "/", en: "/en" },
  services: { ar: "/services", en: "/en/services" },
  about: { ar: "/about", en: "/en/about" },
  contact: { ar: "/contact", en: "/en/contact" },
};

export function pagePath(locale: "ar" | "en", page: PageKey) {
  return pathMap[page][locale];
}

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function buildMetadata(content: SiteContent, page: PageKey, title: string, description: string): Metadata {
  const arPath = pathMap[page].ar;
  const enPath = pathMap[page].en;
  const currentPath = content.locale === "ar" ? arPath : enPath;
  const url = absoluteUrl(currentPath);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: absoluteUrl(currentPath),
      languages: {
        "ar-SA": absoluteUrl(arPath),
        en: absoluteUrl(enPath),
        "x-default": absoluteUrl(arPath),
      },
    },
    authors: [{ name: content.doctor.name, url: siteUrl }],
    creator: content.doctor.name,
    publisher: content.name,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: content.name,
      locale: content.locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: content.locale === "ar" ? ["en_US"] : ["ar_SA"],
      type: "website",
      images: [{ url: "/images/clinic-photo.jpeg", width: 1254, height: 1254, alt: content.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/clinic-photo.jpeg"],
    },
  };
}

function clinicId() {
  return `${siteUrl}/#clinic`;
}
function websiteId() {
  return `${siteUrl}/#website`;
}

export function getClinicSchema(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": ["VeterinaryCare", "LocalBusiness", "MedicalClinic"],
    "@id": clinicId(),
    name: content.name,
    alternateName: content.shortName,
    description: content.description,
    url: siteUrl,
    image: absoluteUrl("/images/clinic-photo.jpeg"),
    logo: absoluteUrl("/images/logo.jpeg"),
    telephone: content.phone,
    email: content.email,
    areaServed: content.serviceAreas,
    openingHours: content.hours,
    priceRange: "$$",
    inLanguage: content.locale === "ar" ? "ar" : "en",
    availableLanguage: ["ar", "en"],
    medicalSpecialty: "Veterinary",
    founder: { "@type": "Person", name: content.doctor.name },
    employee: { "@type": "Person", name: content.doctor.name, jobTitle: content.locale === "ar" ? "طبيب بيطري" : "Veterinarian" },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: content.phone,
        availableLanguage: ["ar", "en"],
      },
    ],
    sameAs: [content.whatsappHref],
  };
}

export function getWebsiteSchema(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(),
    url: siteUrl,
    name: content.name,
    description: content.description,
    inLanguage: content.locale === "ar" ? "ar" : "en",
    publisher: { "@id": clinicId() },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getServicesSchema(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: content.locale === "ar" ? "خدمات العيادة البيطرية المتنقلة" : "Mobile veterinary services",
    itemListElement: content.services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: { "@id": clinicId() },
        areaServed: content.serviceAreas,
        serviceType: "Veterinary Care",
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: absoluteUrl(content.locale === "ar" ? "/contact" : "/en/contact"),
          availableLanguage: ["ar", "en"],
        },
      },
    })),
  };
}

export function getFaqSchema(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
