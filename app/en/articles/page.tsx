import type { Metadata } from "next";
import { LocaleHtml } from "@/components/locale-html";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SelfCanonical } from "@/components/self-canonical";
import { SeoSchema } from "@/components/seo-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ArticleCard } from "@/components/article-card";
import { getPublishedArticles } from "@/lib/articles-store";
import { buildMetadata, getBreadcrumbSchema, getCollectionSchema, getPaths, getWebPageSchema } from "@/lib/seo";
import { siteEn } from "@/lib/site";

export const metadata: Metadata = buildMetadata(
  siteEn,
  "articles",
  "Veterinary Articles",
  "Articles and tips from Dr. Zain on caring for dogs and cats in Alexandria."
);

export const dynamic = "force-dynamic";

export default async function ArticlesPageEn() {
  const articles = await getPublishedArticles("en");
  const paths = getPaths("articles");
  const currentPath = paths.currentPath("en");
  const schema = [
    getWebPageSchema(siteEn, "/en/articles", "Veterinary Articles", siteEn.labels.articlesLead),
    getBreadcrumbSchema([
      { name: siteEn.labels.home, path: "/en" },
      { name: siteEn.labels.articles, path: "/en/articles" },
    ]),
    getCollectionSchema(siteEn, "/en/articles", "Veterinary Articles", articles),
  ];

  return (
    <>
      <SelfCanonical currentPath={currentPath} arPath={paths.arPath} enPath={paths.enPath} />
      <LocaleHtml lang="en" dir="ltr" />
      <SiteHeader content={siteEn} />
      <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">{siteEn.name}</p>
            <h1>{siteEn.labels.articlesTitle}</h1>
            <p>{siteEn.labels.articlesLead}</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            {articles.length === 0 ? (
              <div className="empty-state">{siteEn.labels.noArticles}</div>
            ) : (
              <div className="articles-grid">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} content={siteEn} featured={article.featured} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter content={siteEn} />
      <MobileCtaBar content={siteEn} />
      <SeoSchema data={schema} />
    </>
  );
}
