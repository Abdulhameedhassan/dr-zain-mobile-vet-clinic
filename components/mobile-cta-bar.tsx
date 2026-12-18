import type { SiteContent } from "@/lib/site";
import { InstallAppButton } from "@/components/install-app-button";

export function MobileCtaBar({ content }: { content: SiteContent }) {
  return (
    <div className="mobile-cta-bar" aria-label={content.labels.quickContact}>
      <InstallAppButton content={content} className="btn btn-secondary" />
      <a className="btn btn-secondary" href={content.phoneHref}>
        {content.labels.call}
      </a>
      <a className="btn btn-primary" href={content.whatsappHref} target="_blank" rel="noopener noreferrer">
        {content.labels.whatsapp}
      </a>
    </div>
  );
}
