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
import { siteAr } from "@/lib/site";

export const metadata: Metadata = buildMetadata(
  siteAr,
  "articles",
  "مقالات بيطرية",
  "مقالات ونصائح من د. زين حول رعاية القطط والكلاب في الإسكندرية."
);

export const dynamic = "force-dynamic";

export default async function ArticlesPage() {
  const articles = await getPublishedArticles("ar");
  const paths = getPaths("articles");
  const currentPath = paths.currentPath("ar");
  const schema = [
    getWebPageSchema(siteAr, "/articles", "مقالات بيطرية", siteAr.labels.articlesLead),
    getBreadcrumbSchema([
      { name: siteAr.labels.home, path: "/" },
      { name: siteAr.labels.articles, path: "/articles" },
    ]),
    getCollectionSchema(siteAr, "/articles", "مقالات بيطرية", articles),
  ];

  return (
    <>
      <SelfCanonical currentPath={currentPath} arPath={paths.arPath} enPath={paths.enPath} />
      <LocaleHtml lang="ar" dir="rtl" />
      <SiteHeader content={siteAr} />
      <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">{siteAr.name}</p>
            <h1>{siteAr.labels.articlesTitle}</h1>
            <p>{siteAr.labels.articlesLead}</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            {articles.length === 0 ? (
              <div className="empty-state">{siteAr.labels.noArticles}</div>
            ) : (
              <div className="articles-grid">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} content={siteAr} featured={article.featured} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter content={siteAr} />
      <MobileCtaBar content={siteAr} />
      <SeoSchema data={schema} />
    </>
  );
}
