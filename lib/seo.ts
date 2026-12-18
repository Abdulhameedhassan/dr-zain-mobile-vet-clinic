import type { Metadata } from "next";
import type { SiteContent } from "@/lib/site";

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

export function getPaths(page: PageKey) {
  return {
    currentPath: (locale: "ar" | "en") => pathMap[page][locale],
    arPath: pathMap[page].ar,
    enPath: pathMap[page].en,
  };
}

export function buildMetadata(content: SiteContent, page: PageKey, title: string, description: string): Metadata {
  const paths = pathMap[page];

  return {
    title,
    description,
    applicationName: content.name,
    manifest: "/manifest.webmanifest",
    keywords: [
      "طبيب بيطري متنقل",
      "زيارة بيطرية منزلية",
      "رعاية حيوانات أليفة",
      "mobile vet",
      "veterinary clinic",
    ],
    authors: [{ name: content.doctor.name }],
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
      siteName: content.name,
      locale: content.locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: content.locale === "ar" ? ["en_US"] : ["ar_SA"],
      type: "website",
      images: [{ url: "/images/clinic-photo.jpeg", alt: content.name }],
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
  return "/#clinic";
}
function websiteId() {
  return "/#website";
}

export function getClinicSchema(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": ["VeterinaryCare", "LocalBusiness", "MedicalClinic"],
    "@id": clinicId(),
    name: content.name,
    alternateName: content.shortName,
    description: content.description,
    url: "/",
    image: "/images/clinic-photo.jpeg",
    logo: "/images/logo.jpeg",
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
    url: "/",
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
      item: item.path,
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
          serviceUrl: content.locale === "ar" ? "/contact" : "/en/contact",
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
