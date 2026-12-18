import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SelfCanonical } from "@/components/self-canonical";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ArticleCard } from "@/components/article-card";
import { getArticleBySlug, getPublishedArticles } from "@/lib/articles-store";
import { buildMetadata, getArticleSchema, getBreadcrumbSchema, getPaths, getWebPageSchema } from "@/lib/seo";
import { siteAr } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "ar");
  if (!article) return { title: "مقال غير موجود" };
  return buildMetadata(siteAr, "articles", article.title, article.excerpt, {
    slug,
    type: "article",
    publishedTime: article.publishedAt,
    tags: article.tags,
    images: article.coverImage ? [article.coverImage] : undefined,
  });
}

function renderContent(content: string) {
  return content.split(/\n{2,}/).map((block, index) => {
    const trimmed = block.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith("## ")) return <h2 key={index}>{trimmed.slice(3)}</h2>;
    return <p key={index}>{trimmed}</p>;
  });
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "ar");
  if (!article) notFound();

  const related = (await getPublishedArticles("ar"))
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  const date = new Date(article.publishedAt).toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const readMinutes = Math.max(2, Math.round(article.content.split(/\s+/).filter(Boolean).length / 180));
  const paths = getPaths("articles", slug);
  const currentPath = paths.currentPath("ar");
  const schema = [
    getWebPageSchema(siteAr, `/articles/${slug}`, article.title, article.excerpt),
    getBreadcrumbSchema([
      { name: siteAr.labels.home, path: "/" },
      { name: siteAr.labels.articles, path: "/articles" },
      { name: article.title, path: `/articles/${slug}` },
    ]),
    getArticleSchema(article, siteAr),
  ];

  return (
    <>
      <SelfCanonical currentPath={currentPath} arPath={paths.arPath} enPath={paths.enPath} />
      <LocaleHtml lang="ar" dir="rtl" />
      <SiteHeader content={siteAr} />
      <main>
        <section className="page-hero article-hero">
          <div className="container">
            <div className="article-meta">
              {article.category ? <span className="pill">{article.category}</span> : null}
              <span>{siteAr.labels.publishedOn} {date}</span>
              <span>{readMinutes} {siteAr.labels.minutesRead}</span>
            </div>
            <h1>{article.title}</h1>
            <p>{article.excerpt}</p>
          </div>
        </section>

        <section className="section">
          <div className="container article-layout">
            <article className="article-prose">{renderContent(article.content)}</article>
            <aside className="article-aside">
              <div className="aside-card">
                <h3>{siteAr.labels.needHelpTitle}</h3>
                <p>{siteAr.labels.needHelpLead}</p>
                <div className="hero-actions" style={{ marginTop: "1rem" }}>
                  <a className="btn btn-primary" href={siteAr.phoneHref}>{siteAr.labels.callNow}</a>
                  <a className="btn btn-secondary" href={siteAr.whatsappHref} target="_blank" rel="noopener noreferrer">{siteAr.labels.whatsapp}</a>
                </div>
              </div>
              <div className="aside-card">
                <h3>{siteAr.labels.categoryLabel}</h3>
                <p>{article.category || "—"}</p>
                {article.tags.length > 0 ? (
                  <div className="tag-list" style={{ marginTop: "0.75rem" }}>
                    {article.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                ) : null}
              </div>
              <div className="aside-card">
                <h3>{siteAr.labels.adminTitle}</h3>
                <p>يمكنك إضافة مقال جديد أو تعديل المقالات من لوحة النشر.</p>
                <p style={{ marginTop: "0.75rem" }}><Link href="/admin/articles">فتح لوحة النشر</Link></p>
              </div>
            </aside>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="section section-soft">
            <div className="container">
              <div className="section-heading">
                <p className="eyebrow">{siteAr.labels.articles}</p>
                <h2>{siteAr.labels.relatedArticles}</h2>
              </div>
              <div className="articles-grid">
                {related.map((item) => <ArticleCard key={item.id} article={item} content={siteAr} />)}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section">
          <div className="container">
            <Link className="btn btn-secondary" href="/articles">{siteAr.labels.backToArticles}</Link>
          </div>
        </section>
      </main>
      <SiteFooter content={siteAr} />
      <MobileCtaBar content={siteAr} />
      <SeoSchema data={schema} />
    </>
  );
}
