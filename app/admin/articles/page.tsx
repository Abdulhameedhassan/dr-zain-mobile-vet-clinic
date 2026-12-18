import type { Metadata } from "next";
import { AdminArticles } from "@/components/admin-articles";

export const metadata: Metadata = {
  title: "لوحة نشر المقالات | Dr Zain Vet Clinic",
  robots: { index: false, follow: false },
};

export default function AdminArticlesPage() {
  return <AdminArticles />;
}
