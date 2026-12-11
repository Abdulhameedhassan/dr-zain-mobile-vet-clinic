import Link from "next/link";
import Image from "next/image";
import type { SiteContent } from "@/lib/site";
import { localePath } from "@/lib/site";

export function AboutPageContent({ content }: { content: SiteContent }) {
  const c = content;
  const t = c.labels;
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.about}</p>
          <h1>{t.aboutPageTitle}</h1>
          <p>{t.aboutPageLead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="about-photo about-photo-real">
            <Image
              src="/images/clinic-photo.jpeg"
              alt={c.locale === "ar" ? "صورة عيادة د. زين البيطرية المتنقلة" : "Dr Zain Mobile Vet Clinic photo"}
              fill
              className="about-photo-image"
              sizes="(max-width: 1020px) 100vw, 40vw"
            />
            <div className="about-photo-caption">
              <strong>{c.doctor.name}</strong>
              <span>{c.doctor.credentials}</span>
            </div>
          </div>
          <div className="about-content">
            <p className="eyebrow">{t.meetDr}</p>
            <h2 style={{ fontFamily: c.locale === "ar" ? "var(--font-arabic), Tahoma, sans-serif" : "var(--font-heading), Georgia, serif", fontSize: "clamp(1.9rem,4vw,3rem)", lineHeight: c.locale === "ar" ? 1.35 : 1.15, marginBottom: "1rem", letterSpacing: c.locale === "ar" ? "0" : "-0.02em" }}>
              {t.aboutCtaTitle}
            </h2>
            <p>{c.doctor.bio}</p>
            <p>
              <strong>{c.locale === "ar" ? "المؤهلات:" : "Credentials:"}</strong> {c.doctor.credentials} {c.locale === "ar" ? "(يُؤكد قبل النشر)" : "(confirm before publishing)"}
              <br />
              <strong>{c.locale === "ar" ? "الخبرة:" : "Experience:"}</strong> {c.doctor.experience} {c.locale === "ar" ? "(يُؤكد قبل النشر)" : "(confirm before publishing)"}
            </p>
            <p>{c.locale === "ar" ? "سواء كان الأمر فحصًا دوريًا أو مشكلة تحتاج اهتمامًا، هدف د. زين هو جعل التجربة هادئة وواضحة لك ولحيوانك الأليف." : "Whether it's a routine checkup or a concern that needs attention, Dr. Zain's goal is to make the experience calm and clear for both you and your pet."}</p>
            <div className="hero-actions" style={{ marginBottom: 0 }}>
              <a className="btn btn-primary" href={`${localePath(c.locale, "/contact")}#book`}>{t.bookVisit}</a>
              <a className="btn btn-secondary" href={c.whatsappHref} target="_blank" rel="noopener noreferrer">{t.messageWhatsApp}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{t.approachEyebrow}</p>
            <h2>{t.approachTitle}</h2>
            <p>{t.approachLead}</p>
          </div>
          <div className="grid-3">
            {t.aboutValues.map((value) => (
              <article className="card" key={value.title}>
                <h3 style={{ marginBottom: "0.5rem", fontSize: "1.15rem" }}>{value.title}</h3>
                <p className="muted">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="area-banner">
            <div>
              <p className="eyebrow" style={{ color: "rgba(255,255,255,0.8)" }}>{c.locale === "ar" ? "نخدم مجتمعك" : "Serving your community"}</p>
              <h2>{c.locale === "ar" ? `نخدم بفخر ${c.serviceAreas}` : `Proudly serving ${c.serviceAreas}`}</h2>
              <p>{c.locale === "ar" ? "نحن هنا لجعل رعاية الحيوانات الأليفة أسهل وأقل توترًا. تواصل معنا لتأكيد منطقتك وتوفر المواعيد." : "We're here to make pet care more accessible and less stressful. Contact us to confirm your location and appointment availability."}</p>
            </div>
            <div className="area-actions">
              <Link className="btn btn-white" href={localePath(c.locale, "/contact")}>{t.contact}</Link>
              <Link className="btn btn-outline-white" href={localePath(c.locale, "/services")}>{t.services}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
