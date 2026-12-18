import Link from "next/link";
import Image from "next/image";
import type { SiteContent } from "@/lib/site";
import { localePath } from "@/lib/site";
import { InstallAppButton } from "@/components/install-app-button";
import { MobileNav } from "@/components/mobile-nav";

export function SiteHeader({ content }: { content: SiteContent }) {
  const otherLocale = content.locale === "ar" ? "en" : "ar";
  // We switch to the other locale home for simplicity/reliability.
  const switchHref = otherLocale === "en" ? "/en" : "/";
  const switchLabel = otherLocale === "en" ? "English" : "العربية";

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href={localePath(content.locale, "/")} aria-label={content.name}>
          <Image
            src="/images/logo.jpeg"
            alt={content.locale === "ar" ? "شعار عيادة د. زين البيطرية المتنقلة" : "Dr Zain Mobile Vet Clinic logo"}
            width={48}
            height={48}
            className="brand-logo"
            priority
          />
          <span className="brand-text">
            <strong>{content.name}</strong>
            <span>{content.labels.mobileCare}</span>
          </span>
        </Link>

        <nav className="nav" aria-label={content.locale === "ar" ? "التنقل الرئيسي" : "Primary"}>
          <ul className="nav-links">
            {content.nav.map((link) => (
              <li key={link.href}>
                <Link className="nav-link" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="header-actions">
            <a className="header-phone" href={content.phoneHref}>
              {content.labels.call}: {content.phone}
            </a>
            <Link className="lang-link" href={switchHref} hrefLang={otherLocale} lang={otherLocale}>
              {switchLabel}
            </Link>
            <InstallAppButton content={content} className="btn btn-secondary btn-small install-app-btn" />
            <a className="btn btn-primary" href={`${localePath(content.locale, "/contact")}#book`}>
              {content.labels.bookVisit}
            </a>
          </div>
        </nav>

        <div className="mobile-header-actions">
          <InstallAppButton content={content} className="btn btn-secondary btn-small install-app-btn" />
          <Link className="lang-link" href={switchHref} hrefLang={otherLocale} lang={otherLocale}>
            {switchLabel}
          </Link>
          <MobileNav content={content} />
        </div>
      </div>
    </header>
  );
}
