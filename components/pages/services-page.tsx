import Link from "next/link";
import type { SiteContent } from "@/lib/site";
import { localePath } from "@/lib/site";

export function ServicesPageContent({ content }: { content: SiteContent }) {
  const c = content;
  const t = c.labels;
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.servicesEyebrow}</p>
          <h1>{t.servicesPageTitle}</h1>
          <p>{t.servicesPageLead}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={`${localePath(c.locale, "/contact")}#book`}>{t.bookVisit}</a>
            <a className="btn btn-secondary" href={c.phoneHref}>{t.callNow}: {c.phone}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{t.whatWeOffer}</p>
            <h2>{t.allServicesTitle}</h2>
            <p>{t.allServicesLead}</p>
          </div>
          <div className="grid-3">
            {c.services.map((service) => (
              <article className="card service-card" key={service.title}>
                <div className="icon" aria-hidden="true">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
            {t.extraServices.map((service) => (
              <article className="card service-card" key={service.title}>
                <div className="icon" aria-hidden="true">✚</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
          <p className="muted mt-2" style={{ maxWidth: 760 }}>
            <strong>{t.noteLabel}</strong> {t.servicesNote}
          </p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{t.howItWorks}</p>
            <h2>{t.visitExpectTitle}</h2>
            <p>{t.visitExpectLead}</p>
          </div>
          <div className="steps-grid">
            {c.steps.map((step) => (
              <div className="step-card" key={step.number}>
                <div className="step-num" aria-hidden="true">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="area-banner">
            <div>
              <p className="eyebrow" style={{ color: "rgba(255,255,255,0.8)" }}>{t.needHelp}</p>
              <h2>{t.needHelpTitle}</h2>
              <p>{t.needHelpLead}</p>
              <div className="area-details">
                <span>📍 {t.serving} {c.serviceAreas}</span>
                <span>🕒 {c.hours}</span>
              </div>
            </div>
            <div className="area-actions">
              <Link className="btn btn-white" href={`${localePath(c.locale, "/contact")}#book`}>{t.requestVisit}</Link>
              <a className="btn btn-outline-white" href={c.whatsappHref} target="_blank" rel="noopener noreferrer">{t.messageWhatsApp}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
