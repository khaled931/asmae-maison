import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { siteContent } from "@/content/site";

const conversationLabel: Record<Locale, string> = {
  fr: "Commencer une conversation",
  en: "Begin a conversation",
  ar: "ابدأ الحوار"
};

const navigationLabel: Record<Locale, string> = {
  fr: "Navigation",
  en: "Navigation",
  ar: "التنقل"
};

export function SiteFooter({ locale }: { locale: Locale }) {
  const content = siteContent[locale];

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <p className="footer-kicker">Maison Asmae</p>
          <h2>{content.footer.line}</h2>
          <p>{content.footer.note}</p>
        </div>

        <div className="footer-column">
          <p className="footer-heading">{navigationLabel[locale]}</p>
          <div className="footer-links">
            {content.nav.map((item) => (
              <Link key={item.href} href={localizedPath(locale, item.href)}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-column footer-conversation">
          <p className="footer-heading">{conversationLabel[locale]}</p>
          <p>{content.contact.intro}</p>
          <Link className="footer-link" href={localizedPath(locale, "/contact")}>
            {content.home.primaryCta} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <small>© {new Date().getFullYear()} Maison Asmae</small>
        <small>Paris · International</small>
      </div>
    </footer>
  );
}
