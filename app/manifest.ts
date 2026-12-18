import type { MetadataRoute } from "next";
import { siteAr } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteAr.name,
    short_name: "Dr Zain Vet",
    description: siteAr.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fbfcfd",
    theme_color: "#0a8f98",
    lang: "ar",
    dir: "rtl",
    categories: ["medical", "health", "veterinary"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
