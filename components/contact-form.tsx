"use client";

import { useState } from "react";
import type { SiteContent } from "@/lib/site";

type Status = { type: "idle" | "success" | "error"; message: string };

export function ContactForm({ content }: { content: SiteContent }) {
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const t = content.labels;
  const isAr = content.locale === "ar";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: "idle", message: "" });

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const pet = String(data.get("pet") || "").trim();
    const concern = String(data.get("concern") || "").trim();
    const area = String(data.get("area") || "").trim();
    const time = String(data.get("time") || "").trim();

    if (!name || !phone || !pet || !concern) {
      setStatus({ type: "error", message: t.formError });
      setSubmitting(false);
      return;
    }

    // No backend is connected yet. This creates a ready-to-send message.
    const message = isAr
      ? [
          `مرحبًا د. زين، أود حجز زيارة منزلية.`,
          `الاسم: ${name}`,
          `الهاتف: ${phone}`,
          `الحيوان الأليف: ${pet}`,
          `المنطقة: ${area || "غير محددة"}`,
          `الوقت المفضل: ${time || "غير محدد"}`,
          `المشكلة/الطلب: ${concern}`,
        ].join("\n")
      : [
          `Hello Dr. Zain, I would like to book a home visit.`,
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Pet: ${pet}`,
          `Area: ${area || "Not specified"}`,
          `Preferred time: ${time || "Not specified"}`,
          `Concern: ${concern}`,
        ].join("\n");

    try {
      await navigator.clipboard?.writeText(message);
      setStatus({ type: "success", message: t.formSuccess });
      form.reset();
    } catch {
      setStatus({ type: "success", message: t.formSuccessFallback });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="contact-panel" onSubmit={handleSubmit} aria-labelledby="booking-form-title">
      <p className="eyebrow">{t.formEyebrow}</p>
      <h3 id="booking-form-title">{t.formTitle}</h3>
      <p>{t.formIntro}</p>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">{t.nameLabel}</label>
          <input id="name" name="name" type="text" autoComplete="name" required placeholder={t.namePlaceholder} />
        </div>
        <div className="field">
          <label htmlFor="phone">{t.phoneLabel}</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required placeholder={content.phone} />
        </div>
        <div className="field">
          <label htmlFor="pet">{t.petLabel}</label>
          <input id="pet" name="pet" type="text" required placeholder={t.petPlaceholder} />
        </div>
        <div className="field">
          <label htmlFor="time">{t.timeLabel}</label>
          <input id="time" name="time" type="text" placeholder={t.timePlaceholder} />
        </div>
        <div className="field full">
          <label htmlFor="area">{t.areaLabel}</label>
          <input id="area" name="area" type="text" placeholder={content.serviceAreas} />
        </div>
        <div className="field full">
          <label htmlFor="concern">{t.concernLabel}</label>
          <textarea id="concern" name="concern" required placeholder={t.concernPlaceholder} />
        </div>
      </div>

      <p className="form-note">{t.formNote}</p>

      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting ? t.formSubmitting : t.formSubmit}
        </button>
        <a className="btn btn-secondary" href={content.whatsappHref} target="_blank" rel="noopener noreferrer">
          {t.whatsappInstead}
        </a>
      </div>

      {status.type !== "idle" && (
        <div className={`form-status ${status.type}`} role="status" aria-live="polite">
          {status.message}
        </div>
      )}
    </form>
  );
}
