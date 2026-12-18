import Link from "next/link";
import Image from "next/image";
import type { SiteContent } from "@/lib/site";
import { localePath } from "@/lib/site";

export function SiteFooter({ content }: { content: SiteContent }) {
  const c = content;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" href={localePath(c.locale, "/")} aria-label={c.name}>
              <Image
                src="/images/logo.jpeg"
                alt={c.locale === "ar" ? "شعار عيادة د. زين البيطرية المتنقلة" : "Dr Zain Mobile Vet Clinic logo"}
                width={48}
                height={48}
                className="brand-logo"
              />
              <span className="brand-text">
                <strong style={{ color: "#fff" }}>{c.name}</strong>
                <span style={{ color: "#b9c9c3" }}>{c.labels.footerTagline}</span>
              </span>
            </Link>
            <p>{c.description}</p>
          </div>

          <div className="footer-col">
            <h3>{c.labels.footerPages}</h3>
            <ul className="footer-links">
              {c.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>{c.labels.footerContact}</h3>
            <ul className="footer-links">
              <li>
                <a href={c.phoneHref}>{c.phone}</a>
              </li>
              <li>
                <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer">
                  {c.labels.whatsapp}: {c.whatsapp}
                </a>
              </li>
              {c.email ? (
                <li>
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                </li>
              ) : null}
            </ul>
          </div>

          <div className="footer-col">
            <h3>{c.labels.footerArea}</h3>
            <ul className="footer-links">
              <li>
                <span>{c.serviceAreas}</span>
              </li>
              <li>
                <span>{c.hours}</span>
              </li>
              <li>
                <span>{c.labels.notEmergency}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {c.name}. {c.labels.rights}</p>
          <p>
            <span>{c.labels.medicalNote}</span>
          </p>
          <p>
            <Link href="/admin/articles">{c.labels.adminTitle}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
