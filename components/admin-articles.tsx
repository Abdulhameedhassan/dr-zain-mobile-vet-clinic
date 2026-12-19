"use client";

import { useEffect, useMemo, useState } from "react";
import type { Article, ArticleStatus } from "@/lib/articles";

type Draft = {
  id?: string;
  group: string;
  slug: string;
  locale: "ar" | "en";
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string;
  author: string;
  publishedAt: string;
  coverImage: string;
  featured: boolean;
  status: ArticleStatus;
};

const emptyDraft = (): Draft => ({
  group: "",
  slug: "",
  locale: "ar",
  title: "",
  excerpt: "",
  content: "",
  category: "",
  tags: "",
  author: "د. زين",
  publishedAt: new Date().toISOString().slice(0, 10),
  coverImage: "",
  featured: false,
  status: "published",
});

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"`]/g, "")
    .replace(/[^a-z0-9\u0600-\u06FF\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function AdminArticles() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [articles, setArticles] = useState<Article[]>([]);
  const [draft, setDraft] = useState<Draft>(emptyDraft());
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "err" | ""; text: string }>({ kind: "", text: "" });
  const [cacheStatus, setCacheStatus] = useState("");

  useEffect(() => {
    const saved = sessionStorage.getItem("admin_password") || "";
    if (saved) {
      setPassword(saved);
      void load(saved);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load(pass = password) {
    setLoading(true);
    setStatus({ kind: "", text: "" });
    try {
      const res = await fetch(`/api/articles?admin=1&t=${Date.now()}`, {
        headers: { "x-admin-password": pass },
        cache: "no-store",
      });
      const data = (await res.json()) as { articles?: Article[]; error?: string };
      if (!res.ok) throw new Error(data.error || "فشل تسجيل الدخول");
      setArticles(data.articles || []);
      setAuthed(true);
      sessionStorage.setItem("admin_password", pass);
    } catch (error) {
      setAuthed(false);
      setStatus({ kind: "err", text: error instanceof Error ? error.message : "حدث خطأ" });
    } finally {
      setLoading(false);
    }
  }

  function startEdit(article: Article) {
    setDraft({
      id: article.id,
      group: article.group,
      slug: article.slug,
      locale: article.locale,
      title: article.title,
      excerpt: article.excerpt,
      content: article.content,
      category: article.category,
      tags: article.tags.join(", "),
      author: article.author,
      publishedAt: article.publishedAt,
      coverImage: article.coverImage || "",
      featured: Boolean(article.featured),
      status: article.status,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save() {
    setLoading(true);
    setStatus({ kind: "", text: "" });
    try {
      const payload = {
        ...draft,
        group: draft.group || draft.slug,
        tags: draft.tags.split(",").map((t) => t.trim()).filter(Boolean),
      };
      const url = draft.id ? `/api/articles/${draft.id}` : "/api/articles";
      const method = draft.id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", "x-admin-password": password },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "تعذر الحفظ");
      setStatus({ kind: "ok", text: draft.id ? "تم تحديث المقال." : "تم نشر المقال." });
      setDraft(emptyDraft());
      await load(password);
    } catch (error) {
      setStatus({ kind: "err", text: error instanceof Error ? error.message : "حدث خطأ" });
    } finally {
      setLoading(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("حذف هذا المقال؟")) return;
    setLoading(true);
    setStatus({ kind: "", text: "" });
    try {
      const res = await fetch(`/api/articles/${id}`, {
        method: "DELETE",
        headers: { "x-admin-password": password },
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "تعذر الحذف");
      if (draft.id === id) setDraft(emptyDraft());
      setStatus({ kind: "ok", text: "تم حذف المقال." });
      await load(password);
    } catch (error) {
      setStatus({ kind: "err", text: error instanceof Error ? error.message : "حدث خطأ" });
    } finally {
      setLoading(false);
    }
  }

  async function clearAppCache() {
    if (!confirm("سيتم مسح كاش المتصفح/التطبيق وإعادة تحميل الصفحة. متابعة؟")) return;

    setCacheStatus("جارٍ مسح الكاش...");
    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      }
      if ("serviceWorker" in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((registration) => registration.unregister()));
      }
      setCacheStatus("تم مسح الكاش ✅ جارٍ إعادة التحميل...");
      setTimeout(() => window.location.reload(), 700);
    } catch {
      setCacheStatus("تعذر مسح الكاش. جرّب من إعدادات المتصفح.");
    }
  }

  const sorted = useMemo(
    () => [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [articles]
  );

  return (
    <main className="admin-wrap">
      <div className="container">
        <div className="admin-top">
          <div>
            <p className="eyebrow">Dr Zain Vet Clinic</p>
            <h1>لوحة نشر المقالات</h1>
            <p>أضف مقالات عربية/إنجليزية، عدّلها، أو احذفها. المقالات المنشورة تظهر مباشرة في صفحة المقالات.</p>
          </div>
          {authed ? (
            <button className="btn btn-secondary btn-small" onClick={() => { sessionStorage.removeItem("admin_password"); setAuthed(false); setArticles([]); }}>
              تسجيل خروج
            </button>
          ) : null}
        </div>

        {!authed ? (
          <div className="admin-panel">
            <h2>تسجيل الدخول</h2>
            <div className="admin-form" style={{ maxWidth: 420 }}>
              <div className="field">
                <label htmlFor="admin-pass">كلمة مرور اللوحة</label>
                <input id="admin-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password" />
              </div>
              <div className="admin-actions">
                <button className="btn btn-primary" onClick={() => void load()} disabled={loading || !password}>
                  {loading ? "جارٍ الدخول..." : "دخول"}
                </button>
                {status.text ? <span className={`status-msg ${status.kind}`}>{status.text}</span> : null}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="admin-panel">
              <h2>أدوات الكاش</h2>
              <p style={{ color: "var(--muted)", marginBottom: "0.9rem" }}>
                استخدم هذا الزر لو التطبيق بيعرض نسخة قديمة من الموقع أو من لوحة التحكم. سيتم مسح كاش هذا الجهاز فقط، ثم إعادة تحميل الصفحة.
              </p>
              <div className="admin-actions">
                <button className="btn btn-secondary" type="button" onClick={() => void clearAppCache()}>
                  مسح كاش التطبيق
                </button>
                {cacheStatus ? <span className="status-msg ok">{cacheStatus}</span> : null}
              </div>
            </div>

            <div className="admin-panel">
              <h2>{draft.id ? "تعديل مقال" : "مقال جديد"}</h2>
              <div className="admin-form">
                <div className="admin-row">
                  <div className="field">
                    <label htmlFor="title">العنوان *</label>
                    <input id="title" value={draft.title} onChange={(e) => {
                      const title = e.target.value;
                      setDraft((d) => ({ ...d, title, slug: d.id ? d.slug : (d.locale === "en" ? slugify(title) : d.slug), group: d.id ? d.group : (d.group || slugify(title) || d.slug) }));
                    }} />
                  </div>
                  <div className="field">
                    <label htmlFor="slug">Slug (رابط المقال) *</label>
                    <input id="slug" value={draft.slug} onChange={(e) => setDraft((d) => ({ ...d, slug: slugify(e.target.value) }))} placeholder="home-vet-visit-preparation" dir="ltr" />
                    <span className="field-hint">يُستخدم في الرابط: /articles/your-slug (يفضل حروف إنجليزية وأرقام وشرطات).</span>
                  </div>
                </div>

                <div className="admin-row-3">
                  <div className="field">
                    <label htmlFor="locale">اللغة</label>
                    <select id="locale" value={draft.locale} onChange={(e) => setDraft((d) => ({ ...d, locale: e.target.value as "ar" | "en" }))}>
                      <option value="ar">العربية</option>
                      <option value="en">English</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="status">الحالة</label>
                    <select id="status" value={draft.status} onChange={(e) => setDraft((d) => ({ ...d, status: e.target.value as ArticleStatus }))}>
                      <option value="published">منشور</option>
                      <option value="draft">مسودة</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="date">تاريخ النشر</label>
                    <input id="date" type="date" value={draft.publishedAt} onChange={(e) => setDraft((d) => ({ ...d, publishedAt: e.target.value }))} />
                  </div>
                </div>

                <div className="admin-row">
                  <div className="field">
                    <label htmlFor="category">التصنيف</label>
                    <input id="category" value={draft.category} onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value }))} placeholder="صحة القطط" />
                  </div>
                  <div className="field">
                    <label htmlFor="author">الكاتب</label>
                    <input id="author" value={draft.author} onChange={(e) => setDraft((d) => ({ ...d, author: e.target.value }))} />
                  </div>
                </div>

                <div className="admin-row">
                  <div className="field">
                    <label htmlFor="group">Group (لربط العربي بالإنجليزي)</label>
                    <input id="group" value={draft.group} onChange={(e) => setDraft((d) => ({ ...d, group: e.target.value }))} placeholder="home-visit-prep" dir="ltr" />
                    <span className="field-hint">اختياري: نفس القيمة للمقال العربي والإنجليزي لتجميع النسختين.</span>
                  </div>
                  <div className="field">
                    <label htmlFor="tags">وسوم (مفصولة بفاصلة)</label>
                    <input id="tags" value={draft.tags} onChange={(e) => setDraft((d) => ({ ...d, tags: e.target.value }))} placeholder="قطط, تطعيمات, إسكندرية" />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="excerpt">ملخص قصير *</label>
                  <textarea id="excerpt" style={{ minHeight: 90 }} value={draft.excerpt} onChange={(e) => setDraft((d) => ({ ...d, excerpt: e.target.value }))} />
                </div>

                <div className="field">
                  <label htmlFor="content">محتوى المقال *</label>
                  <textarea id="content" value={draft.content} onChange={(e) => setDraft((d) => ({ ...d, content: e.target.value }))} placeholder={"اكتب الفقرة الأولى...\n\n## عنوان قسم\nنص القسم..."} />
                  <span className="field-hint">اكتب نصًا عاديًا. سطر يبدأ بـ <code>## </code> يتحول لعنوان قسم. اترك سطرًا فارغًا بين الفقرات.</span>
                </div>

                <div className="admin-row">
                  <div className="field">
                    <label htmlFor="cover">صورة الغلاف (رابط/مسار اختياري)</label>
                    <input id="cover" value={draft.coverImage} onChange={(e) => setDraft((d) => ({ ...d, coverImage: e.target.value }))} placeholder="/images/clinic-photo.jpeg" dir="ltr" />
                  </div>
                  <div className="field" style={{ justifyContent: "flex-end" }}>
                    <label style={{ display: "flex", gap: "0.6rem", alignItems: "center", fontWeight: 600 }}>
                      <input type="checkbox" checked={draft.featured} onChange={(e) => setDraft((d) => ({ ...d, featured: e.target.checked }))} />
                      مقال مميز
                    </label>
                  </div>
                </div>

                <div className="admin-actions">
                  <button className="btn btn-primary" onClick={() => void save()} disabled={loading || !draft.title || !draft.slug}>
                    {loading ? "جارٍ الحفظ..." : draft.id ? "حفظ التعديل" : "نشر المقال"}
                  </button>
                  {draft.id ? <button className="btn btn-secondary" onClick={() => setDraft(emptyDraft())}>إلغاء التعديل</button> : null}
                  {status.text ? <span className={`status-msg ${status.kind}`}>{status.text}</span> : null}
                </div>
              </div>
            </div>

            <div className="admin-panel">
              <h2>المقالات ({sorted.length})</h2>
              <div className="articles-admin-list">
                {sorted.map((article) => (
                  <div className="admin-article-row" key={article.id}>
                    <div>
                      <h3>{article.title}</h3>
                      <div className="meta">
                        <span className={`badge-status ${article.status === "published" ? "badge-published" : "badge-draft"}`}>
                          {article.status === "published" ? "منشور" : "مسودة"}
                        </span>
                        <span>{article.locale.toUpperCase()}</span>
                        <span>{article.category || "بدون تصنيف"}</span>
                        <span>{article.publishedAt}</span>
                        <span dir="ltr">/{article.locale === "en" ? "en/" : ""}articles/{article.slug}</span>
                      </div>
                    </div>
                    <div className="row-actions">
                      <button className="btn btn-secondary btn-small" onClick={() => startEdit(article)}>تعديل</button>
                      <button className="btn btn-danger btn-small" onClick={() => void remove(article.id)}>حذف</button>
                    </div>
                  </div>
                ))}
                {sorted.length === 0 ? <p className="status-msg">لا توجد مقالات بعد.</p> : null}
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
