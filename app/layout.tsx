import type { Metadata } from "next";
import { Manrope, Source_Serif_4, Cairo } from "next/font/google";
import "./globals.css";
import { siteAr } from "@/lib/site";
import { getClinicSchema, getOrganizationSchema, getPersonSchema, getWebsiteSchema } from "@/lib/seo";
import { PwaRegister } from "@/components/pwa-register";

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const heading = Source_Serif_4({
  variable: "--font-heading",
  subsets: ["latin"],
});

const arabic = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: {
    default: `${siteAr.name} | ${siteAr.tagline}`,
    template: `%s | ${siteAr.name}`,
  },
  description: siteAr.description,
  applicationName: siteAr.name,
  manifest: "/manifest.webmanifest",
  keywords: [
    "طبيب بيطري متنقل",
    "زيارة بيطرية منزلية",
    "رعاية حيوانات أليفة",
    "د. زين",
    "mobile vet",
    "veterinary clinic",
  ],
  authors: [{ name: siteAr.doctor.name }],
  creator: siteAr.doctor.name,
  publisher: siteAr.name,
  verification: {
    google: "SOdLpfLl9M4MKmEQzt1p3tVql7swCe1yDUmRHaf-h8E",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/icons/icon-192.png"],
  },
  appleWebApp: {
    capable: true,
    title: siteAr.shortName,
    statusBarStyle: "default",
  },
  openGraph: {
    title: siteAr.name,
    description: siteAr.description,
    type: "website",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    siteName: siteAr.name,
    images: [{ url: "/images/clinic-photo.jpeg", alt: siteAr.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteAr.name,
    description: siteAr.description,
    images: ["/images/clinic-photo.jpeg"],
  },
};

export const viewport = {
  themeColor: "#0a8f98",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const clinicSchema = getClinicSchema(siteAr);
  const websiteSchema = getWebsiteSchema(siteAr);
  const organizationSchema = getOrganizationSchema(siteAr);
  const personSchema = getPersonSchema(siteAr);
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${body.variable} ${heading.variable} ${arabic.variable}`}>
        {children}
        <PwaRegister />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
