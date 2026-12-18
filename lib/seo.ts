import type { Metadata } from "next";
import type { Article } from "@/lib/articles";
import type { Locale, SiteContent } from "@/lib/site";

type PageKey = "home" | "services" | "about" | "contact" | "articles";

const pathMap: Record<PageKey, { ar: string; en: string }> = {
  home: { ar: "/", en: "/en" },
  services: { ar: "/services", en: "/en/services" },
  about: { ar: "/about", en: "/en/about" },
  contact: { ar: "/contact", en: "/en/contact" },
  articles: { ar: "/articles", en: "/en/articles" },
};

type MetadataOptions = {
  slug?: string;
  type?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
  images?: string[];
};

export function pagePath(locale: Locale, page: PageKey) {
  return pathMap[page][locale];
}

export function getPaths(page: PageKey, slug?: string) {
  const suffix = slug ? `/${slug}` : "";
  return {
    currentPath: (locale: Locale) => `${pathMap[page][locale]}${suffix}`,
    arPath: `${pathMap[page].ar}${suffix}`,
    enPath: `${pathMap[page].en}${suffix}`,
  };
}

export function localePathFor(content: SiteContent, path: string) {
  return content.locale === "ar" ? path : `/en${path}`;
}

export function buildMetadata(
  content: SiteContent,
  page: PageKey,
  title: string,
  description: string,
  options: MetadataOptions = {}
): Metadata {
  const images = options.images?.length ? options.images : ["/images/clinic-photo.jpeg"];

  return {
    title,
    description,
    applicationName: content.name,
    manifest: "/manifest.webmanifest",
    keywords: [
      "طبيب بيطري متنقل",
      "زيارة بيطرية منزلية",
      "رعاية حيوانات أليفة",
      "الإسكندرية",
      "mobile vet",
      "veterinary clinic",
      "Alexandria",
    ],
    authors: [{ name: content.doctor.name }],
    creator: content.doctor.name,
    publisher: content.name,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      siteName: content.name,
      locale: content.locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: content.locale === "ar" ? ["en_US"] : ["ar_SA"],
      type: options.type === "article" ? "article" : "website",
      images: images.map((url) => ({ url, alt: title })),
      ...(options.type === "article"
        ? {
            publishedTime: options.publishedTime,
            authors: [content.doctor.name],
            tags: options.tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

function clinicId() {
  return "/#clinic";
}
function websiteId() {
  return "/#website";
}
function organizationId() {
  return "/#organization";
}
function doctorId() {
  return "/#doctor";
}

export function getOrganizationSchema(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(),
    name: content.name,
    alternateName: content.shortName,
    description: content.description,
    url: "/",
    logo: { "@type": "ImageObject", url: "/images/logo.jpeg" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: content.phone,
      contactType: "customer service",
      availableLanguage: ["Arabic", "English"],
    },
  };
}

export function getPersonSchema(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": doctorId(),
    name: content.doctor.name,
    jobTitle: content.locale === "ar" ? "طبيب بيطري متنقل" : "Mobile Veterinarian",
    description: content.doctor.bio,
    worksFor: { "@id": organizationId() },
    url: localePathFor(content, "/about"),
    image: "/images/clinic-photo.jpeg",
  };
}

export function getClinicSchema(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": ["VeterinaryCare", "MedicalClinic", "MedicalOrganization", "LocalBusiness"],
    "@id": clinicId(),
    name: content.name,
    alternateName: content.shortName,
    description: content.description,
    url: "/",
    image: "/images/clinic-photo.jpeg",
    logo: "/images/logo.jpeg",
    telephone: content.phone,
    email: content.email || undefined,
    areaServed: content.serviceAreas,
    location: { "@type": "Place", name: content.locale === "ar" ? "الإسكندرية، مصر" : "Alexandria, Egypt" },
    openingHours: "Mo-Su 00:00-23:59",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    priceRange: "$$",
    inLanguage: content.locale === "ar" ? "ar" : "en",
    availableLanguage: ["ar", "en"],
    medicalSpecialty: "Veterinary",
    founder: { "@type": "Person", name: content.doctor.name },
    employee: {
      "@type": "Person",
      name: content.doctor.name,
      jobTitle: content.locale === "ar" ? "طبيب بيطري" : "Veterinarian",
    },
    parentOrganization: { "@id": organizationId() },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: content.phone,
        availableLanguage: ["ar", "en"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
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

export function getWebPageSchema(content: SiteContent, path: string, name: string, description?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${path}#webpage`,
    url: path,
    name,
    description: description || content.description,
    isPartOf: { "@id": websiteId() },
    about: { "@id": clinicId() },
    inLanguage: content.locale === "ar" ? "ar" : "en",
    breadcrumb: { "@id": `${path}#breadcrumb` },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${items[items.length - 1]?.path || "/"}#breadcrumb`,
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
    "@id": `${localePathFor(content, "/services")}#services`,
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
          serviceUrl: localePathFor(content, "/contact"),
          availableLanguage: ["ar", "en"],
        },
      },
    })),
  };
}

export function getHowToSchema(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${localePathFor(content, "/services")}#how-to`,
    name: content.labels.howItWorksTitle,
    description: content.labels.howItWorksLead,
    step: content.steps.map((step) => ({
      "@type": "HowToStep",
      position: Number(step.number),
      name: step.title,
      text: step.description,
    })),
  };
}

export function getFaqSchema(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${localePathFor(content, "/")}#faq`,
    mainEntity: content.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function getContactSchema(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPoint",
    telephone: content.phone,
    contactType: "customer service",
    availableLanguage: ["Arabic", "English"],
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  };
}

export function getArticleSchema(article: Article, content: SiteContent) {
  const path = localePathFor(content, `/articles/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": ["BlogPosting", "Article"],
    "@id": `${path}#article`,
    headline: article.title,
    description: article.excerpt,
    articleBody: article.content,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    inLanguage: article.locale === "ar" ? "ar" : "en",
    author: { "@id": doctorId(), name: article.author },
    publisher: { "@id": clinicId(), name: content.name },
    mainEntityOfPage: { "@type": "WebPage", "@id": path },
    isPartOf: { "@id": websiteId() },
    keywords: article.tags.join(", "),
    articleSection: article.category,
    image: article.coverImage || "/images/clinic-photo.jpeg",
    about: { "@type": "MedicalOrganization", name: content.name },
  };
}

export function getCollectionSchema(
  content: SiteContent,
  path: string,
  name: string,
  articles: Article[]
) {
  return {
    "@context": "https://schema.org",
    "@type": ["CollectionPage", "Blog"],
    "@id": `${path}#collection`,
    url: path,
    name,
    description: content.labels.articlesLead,
    isPartOf: { "@id": websiteId() },
    inLanguage: content.locale === "ar" ? "ar" : "en",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: articles.length,
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: localePathFor(content, `/articles/${article.slug}`),
        name: article.title,
      })),
    },
  };
}
