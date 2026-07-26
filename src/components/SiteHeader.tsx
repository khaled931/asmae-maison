import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { siteContent } from "@/content/site";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";

const menuLabel: Record<Locale, string> = {
  fr: "Menu",
  en: "Menu",
  ar: "القائمة"
};

export function SiteHeader({ locale }: { locale: Locale }) {
  const content = siteContent[locale];
  const primaryNav = content.nav.filter((item) => item.href !== "/contact");

  return (
    <header className="site-header">
      <Link className="brand" href={localizedPath(locale, "/")} aria-label="Maison Asmae home">
        <span className="brand-mark" aria-hidden="true">MA</span>
        <span className="brand-copy">
          <strong>{content.brand.name}</strong>
          <small>{content.brand.descriptor}</small>
        </span>
      </Link>

      <nav className="site-nav" aria-label="Main navigation">
        {primaryNav.map((item) => (
          <Link key={item.href} href={localizedPath(locale, item.href)}>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <LocaleSwitcher locale={locale} />
        <ThemeToggle locale={locale} />
        <Link className="header-cta" href={localizedPath(locale, "/contact")}>
          {content.home.primaryCta}
        </Link>
        <details className="mobile-menu">
          <summary>{menuLabel[locale]}</summary>
          <div className="mobile-menu-panel">
            {content.nav.map((item) => (
              <Link key={item.href} href={localizedPath(locale, item.href)}>
                {item.label}
              </Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
