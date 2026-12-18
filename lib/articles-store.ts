import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { seedArticles, type Article } from "@/lib/articles";
import type { Locale } from "@/lib/site";

/**
 * On Vercel/serverless the project directory is read-only, so we use the
 * writable temp directory. Data there lasts only for the lifetime of the
 * serverless instance; seed articles are always available as a safe fallback.
 */
const isServerless = Boolean(process.env.VERCEL) || Boolean(process.env.NETLIFY);
const dataDir = isServerless
  ? path.join(os.tmpdir(), "dr-zain-articles")
  : path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "articles.json");

async function ensureStore() {
  try {
    await fs.access(dataFile);
    return;
  } catch {
    // create below
  }

  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(dataFile, JSON.stringify(seedArticles, null, 2), "utf8");
  } catch {
    // Read-only host: fall back to the in-memory seed articles.
  }
}

export async function readArticles(): Promise<Article[]> {
  await ensureStore();
  try {
    const raw = await fs.readFile(dataFile, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as Article[];
  } catch {
    // ignore and use seeds
  }
  return seedArticles;
}

export async function writeArticles(articles: Article[]) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(articles, null, 2), "utf8");
}

export async function getPublishedArticles(locale?: Locale): Promise<Article[]> {
  const articles = await readArticles();
  return articles
    .filter((article) => article.status === "published" && (!locale || article.locale === locale))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getArticleBySlug(slug: string, locale?: Locale): Promise<Article | undefined> {
  const articles = await readArticles();
  return articles.find(
    (article) => article.slug === slug && article.status === "published" && (!locale || article.locale === locale)
  );
}

export async function getArticleById(id: string): Promise<Article | undefined> {
  const articles = await readArticles();
  return articles.find((article) => article.id === id);
}
