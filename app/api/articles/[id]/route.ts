import { NextResponse, type NextRequest } from "next/server";
import { isAdminRequest, unauthorizedResponse } from "@/lib/admin-auth";
import type { Article } from "@/lib/articles";
import { readArticles, writeArticles } from "@/lib/articles-store";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, context: Context) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  const { id } = await context.params;
  const body = (await request.json().catch(() => null)) as Partial<Article> | null;
  if (!body) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  const articles = await readArticles();
  const index = articles.findIndex((article) => article.id === id);
  if (index === -1) return NextResponse.json({ error: "Article not found" }, { status: 404 });

  const current = articles[index];
  const updated: Article = {
    ...current,
    ...body,
    id: current.id,
    locale: body.locale === "en" ? "en" : body.locale === "ar" ? "ar" : current.locale,
    status: body.status === "draft" ? "draft" : "published",
    tags: Array.isArray(body.tags) ? body.tags.filter(Boolean) : current.tags,
    title: body.title?.trim() || current.title,
    slug: body.slug?.trim() || current.slug,
  };

  const duplicate = articles.some(
    (article) => article.id !== id && article.slug === updated.slug && article.locale === updated.locale
  );
  if (duplicate) {
    return NextResponse.json({ error: "A post with this slug already exists for this language" }, { status: 409 });
  }

  articles[index] = updated;
  await writeArticles(articles);
  return NextResponse.json({ article: updated });
}

export async function DELETE(request: NextRequest, context: Context) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  const { id } = await context.params;
  const articles = await readArticles();
  const next = articles.filter((article) => article.id !== id);
  if (next.length === articles.length) return NextResponse.json({ error: "Article not found" }, { status: 404 });

  await writeArticles(next);
  return NextResponse.json({ ok: true });
}
