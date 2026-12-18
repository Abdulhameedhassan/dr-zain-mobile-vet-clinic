import Link from "next/link";
import type { Article } from "@/lib/articles";
import type { SiteContent } from "@/lib/site";

export function ArticleCard({
  article,
  content,
  featured = false,
}: {
  article: Article;
  content: SiteContent;
  featured?: boolean;
}) {
  const href = content.locale === "ar" ? `/articles/${article.slug}` : `/en/articles/${article.slug}`;
  const date = new Date(article.publishedAt).toLocaleDateString(
    content.locale === "ar" ? "ar-EG" : "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <article className={`article-card ${featured ? "article-card-featured" : ""}`}>
      <div className="article-meta">
        {article.category ? <span className="pill">{article.category}</span> : null}
        <span>{date}</span>
      </div>
      <h3>
        <Link href={href}>{article.title}</Link>
      </h3>
      <p>{article.excerpt}</p>
      <Link className="read-more" href={href}>
        {content.labels.readArticle} {content.locale === "ar" ? "←" : "→"}
      </Link>
    </article>
  );
}
