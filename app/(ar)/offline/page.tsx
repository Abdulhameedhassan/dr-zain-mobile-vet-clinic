import type { Metadata } from "next";
import Link from "next/link";
import { LocaleHtml } from "@/components/locale-html";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteAr } from "@/lib/site";

export const metadata: Metadata = {
  title: "بدون اتصال",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <>
      <LocaleHtml lang="ar" dir="rtl" />
      <SiteHeader content={siteAr} />
      <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">PWA</p>
            <h1>أنت غير متصل بالإنترنت</h1>
            <p>لا توجد مشكلة — يمكنك إعادة المحاولة عند عودة الاتصال. بعض الصفحات التي زرتها سابقًا قد تعمل بدون إنترنت.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/">العودة للرئيسية</Link>
              <a className="btn btn-secondary" href={siteAr.phoneHref}>اتصال مباشر</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter content={siteAr} />
    </>
  );
}
