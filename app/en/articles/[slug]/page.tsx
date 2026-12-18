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
import { siteEn } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "en");
  if (!article) return { title: "Article not found" };
  return buildMetadata(siteEn, "articles", article.title, article.excerpt, {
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

export default async function ArticleDetailPageEn({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "en");
  if (!article) notFound();

  const related = (await getPublishedArticles("en"))
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  const date = new Date(article.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const readMinutes = Math.max(2, Math.round(article.content.split(/\s+/).filter(Boolean).length / 180));
  const paths = getPaths("articles", slug);
  const currentPath = paths.currentPath("en");
  const schema = [
    getWebPageSchema(siteEn, `/en/articles/${slug}`, article.title, article.excerpt),
    getBreadcrumbSchema([
      { name: siteEn.labels.home, path: "/en" },
      { name: siteEn.labels.articles, path: "/en/articles" },
      { name: article.title, path: `/en/articles/${slug}` },
    ]),
    getArticleSchema(article, siteEn),
  ];

  return (
    <>
      <SelfCanonical currentPath={currentPath} arPath={paths.arPath} enPath={paths.enPath} />
      <LocaleHtml lang="en" dir="ltr" />
      <SiteHeader content={siteEn} />
      <main>
        <section className="page-hero article-hero">
          <div className="container">
            <div className="article-meta">
              {article.category ? <span className="pill">{article.category}</span> : null}
              <span>{siteEn.labels.publishedOn} {date}</span>
              <span>{readMinutes} {siteEn.labels.minutesRead}</span>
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
                <h3>{siteEn.labels.needHelpTitle}</h3>
                <p>{siteEn.labels.needHelpLead}</p>
                <div className="hero-actions" style={{ marginTop: "1rem" }}>
                  <a className="btn btn-primary" href={siteEn.phoneHref}>{siteEn.labels.callNow}</a>
                  <a className="btn btn-secondary" href={siteEn.whatsappHref} target="_blank" rel="noopener noreferrer">{siteEn.labels.whatsapp}</a>
                </div>
              </div>
              <div className="aside-card">
                <h3>{siteEn.labels.categoryLabel}</h3>
                <p>{article.category || "—"}</p>
                {article.tags.length > 0 ? (
                  <div className="tag-list" style={{ marginTop: "0.75rem" }}>
                    {article.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                ) : null}
              </div>
              <div className="aside-card">
                <h3>{siteEn.labels.adminTitle}</h3>
                <p>You can add or edit posts from the articles dashboard.</p>
                <p style={{ marginTop: "0.75rem" }}><Link href="/admin/articles">Open dashboard</Link></p>
              </div>
            </aside>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="section section-soft">
            <div className="container">
              <div className="section-heading">
                <p className="eyebrow">{siteEn.labels.articles}</p>
                <h2>{siteEn.labels.relatedArticles}</h2>
              </div>
              <div className="articles-grid">
                {related.map((item) => <ArticleCard key={item.id} article={item} content={siteEn} />)}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section">
          <div className="container">
            <Link className="btn btn-secondary" href="/en/articles">{siteEn.labels.backToArticles}</Link>
          </div>
        </section>
      </main>
      <SiteFooter content={siteEn} />
      <MobileCtaBar content={siteEn} />
      <SeoSchema data={schema} />
    </>
  );
}
