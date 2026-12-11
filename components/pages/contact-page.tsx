import { ContactForm } from "@/components/contact-form";
import type { SiteContent } from "@/lib/site";

export function ContactPageContent({ content }: { content: SiteContent }) {
  const c = content;
  const t = c.labels;
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.contact}</p>
          <h1>{t.bookPageTitle}</h1>
          <p>{t.bookPageLead}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={c.phoneHref}>{t.callNow}: {c.phone}</a>
            <a className="btn btn-secondary" href={c.whatsappHref} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-panel">
            <p className="eyebrow">{t.contactDetails}</p>
            <h3>{t.wereHere}</h3>
            <p>{t.contactIntro}</p>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="icon" aria-hidden="true">📞</div>
                <div>
                  <p className="label">{c.locale === "ar" ? "الهاتف" : "Phone"}</p>
                  <a className="value" href={c.phoneHref} style={{ direction: "ltr", unicodeBidi: "embed" }}>{c.phone}</a>
                </div>
              </div>
              <div className="contact-method">
                <div className="icon" aria-hidden="true">💬</div>
                <div>
                  <p className="label">{t.whatsapp}</p>
                  <a className="value" href={c.whatsappHref} target="_blank" rel="noopener noreferrer" style={{ direction: "ltr", unicodeBidi: "embed" }}>{c.whatsapp}</a>
                </div>
              </div>
              <div className="contact-method">
                <div className="icon" aria-hidden="true">✉️</div>
                <div>
                  <p className="label">{c.locale === "ar" ? "البريد الإلكتروني" : "Email"}</p>
                  <p className="value">{c.email}</p>
                </div>
              </div>
              <div className="contact-method">
                <div className="icon" aria-hidden="true">📍</div>
                <div>
                  <p className="label">{c.locale === "ar" ? "منطقة الخدمة" : "Service area"}</p>
                  <p className="value">{c.serviceAreas}</p>
                </div>
              </div>
              <div className="contact-method">
                <div className="icon" aria-hidden="true">🕒</div>
                <div>
                  <p className="label">{c.locale === "ar" ? "ساعات العمل" : "Hours"}</p>
                  <p className="value">{c.hours}</p>
                </div>
              </div>
            </div>

            <div className="emergency-note">
              <strong>{t.emergencyTitle}</strong> {t.emergencyText.replace(/^.*?:\s*/, "")}
            </div>
          </div>

          <div id="book">
            <ContactForm content={c} />
          </div>
        </div>
      </section>
    </>
  );
}
