import Link from "next/link";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import type { SiteContent } from "@/lib/site";
import { localePath } from "@/lib/site";

export function HomePageContent({ content }: { content: SiteContent }) {
  const c = content;
  const t = c.labels;
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t.homeHeroEyebrow}</p>
            <h1>{t.homeHeroTitle}</h1>
            <p className="lead">{t.homeHeroLead}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={`${localePath(c.locale, "/contact")}#book`}>
                {t.bookVisit}
              </a>
              <a className="btn btn-secondary" href={c.phoneHref}>
                {t.callNow}: {c.phone}
              </a>
              <a className="btn btn-ghost" href={c.whatsappHref} target="_blank" rel="noopener noreferrer">
                {t.whatsapp}
              </a>
            </div>
            <div className="hero-trust" aria-label={t.homeHeroEyebrow}>
              <span><span className="dot" aria-hidden="true" />{t.heroTrust1}</span>
              <span><span className="dot" aria-hidden="true" />{t.heroTrust2}</span>
              <span><span className="dot" aria-hidden="true" />{t.heroTrust3} {c.serviceAreas}</span>
            </div>
          </div>

          <div className="hero-card" aria-label={t.homeCardTitle}>
            <div className="hero-visual">
              <Image
                src="/images/clinic-photo.jpeg"
                alt={c.locale === "ar" ? "صورة من عيادة د. زين البيطرية المتنقلة" : "Dr Zain Mobile Vet Clinic photo"}
                fill
                className="hero-visual-image"
                sizes="(max-width: 1020px) 100vw, 40vw"
                priority
              />
              <div className="hero-visual-overlay">
                <span className="hero-card-badge" style={{ marginBottom: 0 }}>
                  <span aria-hidden="true">🐾</span> {t.homeCardBadge}
                </span>
              </div>
            </div>
            <h2>{t.homeCardTitle}</h2>
            <p>{t.homeCardText}</p>
            <ul className="hero-card-list">
              <li>
                <span className="icon" aria-hidden="true">✓</span>
                <span><strong>{c.locale === "ar" ? "مريح:" : "Convenient:"}</strong> {t.homeCardConvenient.replace(/^مريح:\s*|^Convenient:\s*/, "")}</span>
              </li>
              <li>
                <span className="icon" aria-hidden="true">✓</span>
                <span><strong>{c.locale === "ar" ? "شخصي:" : "Personal:"}</strong> {t.homeCardPersonal.replace(/^شخصي:\s*|^Personal:\s*/, "")}</span>
              </li>
              <li>
                <span className="icon" aria-hidden="true">✓</span>
                <span><strong>{c.locale === "ar" ? "محلي:" : "Local:"}</strong> {c.hours}. {c.responseTime}</span>
              </li>
            </ul>
            <div className="hero-card-note">
              <strong>{t.emergencyTitle}</strong> {t.emergencyText.replace(/^.*?:\s*/, "")}
            </div>
          </div>
        </div>
      </section>

      <div className="trust-bar">
        <div className="container trust-grid">
          <div className="trust-item">
            <div className="trust-icon" aria-hidden="true">🏡</div>
            <div>
              <h3>{t.trustHomeTitle}</h3>
              <p>{t.trustHomeText}</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon" aria-hidden="true">🩺</div>
            <div>
              <h3>{t.trustProTitle}</h3>
              <p>{t.trustProText}</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon" aria-hidden="true">💬</div>
            <div>
              <h3>{t.trustClearTitle}</h3>
              <p>{t.trustClearText}</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon" aria-hidden="true">📍</div>
            <div>
              <h3>{t.trustLocalTitle}</h3>
              <p>{t.trustLocalText} {c.serviceAreas}.</p>
            </div>
          </div>
        </div>
      </div>

      <section className="section" id="services">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{t.servicesEyebrow}</p>
            <h2>{t.servicesTitle}</h2>
            <p>{t.servicesLead}</p>
          </div>
          <div className="grid-3">
            {c.services.map((service) => (
              <article className="card service-card" key={service.title}>
                <div className="icon" aria-hidden="true">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-2">
            <Link className="btn btn-secondary" href={localePath(c.locale, "/services")}>
              {t.viewServices}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft" id="how-it-works">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{t.howItWorks}</p>
            <h2>{t.howItWorksTitle}</h2>
            <p>{t.howItWorksLead}</p>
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

      <section className="section" id="about">
        <div className="container about-grid">
          <div className="about-photo">
            <div className="about-photo-placeholder">
              <div>
                <span className="paw" aria-hidden="true">🐾</span>
                <p>
                  {c.locale === "ar" ? "أضف صورة ودودة للدكتور زين مع حيوان أليف." : "Add a warm photo of Dr. Zain with a pet."}
                  <br />
                  <small>{c.locale === "ar" ? "(مساحة صورة مؤقتة)" : "(Placeholder image area)"}</small>
                </p>
              </div>
            </div>
            <div className="about-photo-caption">
              <strong>{c.doctor.name}</strong>
              <span>{c.doctor.credentials}</span>
            </div>
          </div>
          <div className="about-content">
            <p className="eyebrow">{t.aboutEyebrow}</p>
            <h2 style={{ fontFamily: c.locale === "ar" ? "var(--font-arabic), Tahoma, sans-serif" : "var(--font-heading), Georgia, serif", fontSize: "clamp(1.9rem,4vw,3rem)", lineHeight: c.locale === "ar" ? 1.35 : 1.15, marginBottom: "1rem", letterSpacing: c.locale === "ar" ? "0" : "-0.02em" }}>
              {t.aboutTitle}
            </h2>
            <p>{c.doctor.bio}</p>
            <p>{c.locale === "ar" ? "الرعاية المتنقلة تعني أن حيوانك الأليف يحصل على الاهتمام في مكان مألوف، مع توتر أقل ووقت أكبر. كما تمنحك فرصة لطرح الأسئلة وفهم الخطة بوضوح." : "Mobile care means your pet gets attention in a familiar space, with less rushing and less fear. It also means you get time to ask questions and understand the plan."}</p>
            <ul className="about-points">
              {(c.locale === "ar"
                ? ["تعامل لطيف ونهج يضع الحيوان الأليف أولًا.", "إرشاد صادق وخطوات تالية واضحة.", "زيارات مريحة للعائلات المشغولة والحيوانات القلقة."]
                : ["Gentle handling and a pet-first approach.", "Honest guidance and clear next steps.", "Convenient visits for busy families and anxious pets."]
              ).map((point) => (
                <li key={point}><span className="check" aria-hidden="true">✓</span><span>{point}</span></li>
              ))}
            </ul>
            <Link className="btn btn-secondary" href={localePath(c.locale, "/about")}>
              {t.learnMore}
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="area-banner">
            <div>
              <p className="eyebrow" style={{ color: "rgba(255,255,255,0.8)" }}>{t.areaEyebrow}</p>
              <h2>{t.areaTitlePrefix} {c.serviceAreas}</h2>
              <p>{t.areaLead}</p>
              <div className="area-details">
                <span>📍 {c.serviceAreas}</span>
                <span>🕒 {c.hours}</span>
                <span style={{ direction: "ltr", unicodeBidi: "embed" }}>📞 {c.phone}</span>
              </div>
            </div>
            <div className="area-actions">
              <a className="btn btn-white" href={`${localePath(c.locale, "/contact")}#book`}>{t.bookVisit}</a>
              <a className="btn btn-outline-white" href={c.whatsappHref} target="_blank" rel="noopener noreferrer">{t.messageWhatsApp}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft" id="testimonials">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{t.reviewsEyebrow}</p>
            <h2>{t.reviewsTitle}</h2>
            <p>{t.reviewsLead}</p>
          </div>
          <div className="grid-3">
            {c.testimonials.map((item) => (
              <article className="card testimonial-card" key={item.name + item.quote.slice(0, 10)}>
                <div className="quote-mark" aria-hidden="true">“</div>
                <blockquote>{item.quote}</blockquote>
                <p className="name">{item.name}</p>
                <p className="detail">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2>{t.faqTitle}</h2>
            <p>{t.faqLead}</p>
          </div>
          <div className="faq-list">
            {c.faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft" id="contact">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{t.contact}</p>
            <h2>{c.locale === "ar" ? "جاهز لحجز زيارة منزلية؟" : "Ready to book a home visit?"}</h2>
            <p>{c.locale === "ar" ? "أخبرنا عن حيوانك الأليف وسنساعدك في الخطوة التالية. للحالات الطارئة، يرجى التواصل مع مستشفى طوارئ بيطري." : "Tell us about your pet and we'll help you plan the next step. For emergencies, please call a 24/7 animal hospital."}</p>
          </div>
          <div className="contact-grid">
            <div className="contact-panel">
              <h3>{t.getInTouch}</h3>
              <p>{t.wereHere}</p>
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
        </div>
      </section>
    </>
  );
}
