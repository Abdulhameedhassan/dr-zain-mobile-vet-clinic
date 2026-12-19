import { NextResponse, type NextRequest } from "next/server";
import { isAdminRequest, unauthorizedResponse } from "@/lib/admin-auth";
import { newArticleId, type Article } from "@/lib/articles";
import { readArticles, writeArticles } from "@/lib/articles-store";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const adminMode = request.nextUrl.searchParams.get("admin") === "1";

  if (adminMode && !isAdminRequest(request)) return unauthorizedResponse();

  const locale = request.nextUrl.searchParams.get("locale");
  const articles = await readArticles();
  const filtered = adminMode
    ? articles
    : articles.filter(
        (article) =>
          article.status === "published" && (!locale || article.locale === locale)
      );

  return NextResponse.json(
    { articles: filtered },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  const body = (await request.json().catch(() => null)) as Partial<Article> | null;
  if (!body || !body.title?.trim() || !body.slug?.trim()) {
    return NextResponse.json({ error: "title and slug are required" }, { status: 400 });
  }

  const articles = await readArticles();
  const article: Article = {
    id: newArticleId(),
    group: body.group?.trim() || body.slug.trim(),
    slug: body.slug.trim(),
    locale: body.locale === "en" ? "en" : "ar",
    title: body.title.trim(),
    excerpt: body.excerpt?.trim() || "",
    content: body.content?.trim() || "",
    category: body.category?.trim() || "",
    tags: Array.isArray(body.tags) ? body.tags.filter(Boolean) : [],
    author: body.author?.trim() || "Dr. Zain",
    publishedAt: body.publishedAt || new Date().toISOString().slice(0, 10),
    updatedAt: body.updatedAt,
    coverImage: body.coverImage?.trim() || undefined,
    featured: Boolean(body.featured),
    status: body.status === "draft" ? "draft" : "published",
  };

  if (articles.some((item) => item.slug === article.slug && item.locale === article.locale)) {
    return NextResponse.json({ error: "A post with this slug already exists for this language" }, { status: 409 });
  }

  articles.push(article);
  await writeArticles(articles);
  return NextResponse.json({ article }, { status: 201 });
}
