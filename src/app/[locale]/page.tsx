import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { journalPosts, siteContent } from "@/content/site";

const labels: Record<Locale, {
  pillarsEyebrow: string;
  programmesEyebrow: string;
  programmesLink: string;
  corporateLink: string;
  lettersLink: string;
  finalEyebrow: string;
  finalTitle: string;
  finalBody: string;
  manifesto: string[];
}> = {
  fr: {
    pillarsEyebrow: "Domaines de conseil",
    programmesEyebrow: "Programmes signature",
    programmesLink: "Découvrir les programmes",
    corporateLink: "Explorer Maison Asmae Corporate",
    lettersLink: "Lire toutes les lettres",
    finalEyebrow: "Consultation privée",
    finalTitle: "Transformer la connaissance des codes en présence naturelle.",
    finalBody: "Chaque accompagnement commence par une conversation confidentielle sur votre contexte, vos ambitions et les environnements que vous souhaitez mieux comprendre.",
    manifesto: ["Discrétion", "Générosité", "Excellence", "Intelligence culturelle"]
  },
  en: {
    pillarsEyebrow: "Advisory domains",
    programmesEyebrow: "Signature programmes",
    programmesLink: "Discover the programmes",
    corporateLink: "Explore Maison Asmae Corporate",
    lettersLink: "Read all letters",
    finalEyebrow: "Private consultation",
    finalTitle: "Turn knowledge of the codes into natural presence.",
    finalBody: "Every engagement begins with a confidential conversation about your context, ambitions and the environments you want to navigate with greater fluency.",
    manifesto: ["Discretion", "Generosity", "Excellence", "Cultural intelligence"]
  },
  ar: {
    pillarsEyebrow: "مجالات الاستشارة",
    programmesEyebrow: "البرامج المميزة",
    programmesLink: "اكتشف البرامج",
    corporateLink: "اكتشف خدمات Maison Asmae للشركات",
    lettersLink: "اقرأ جميع الرسائل",
    finalEyebrow: "استشارة خاصة",
    finalTitle: "حوّل معرفة الرموز إلى حضور طبيعي وواثق.",
    finalBody: "تبدأ كل مرافقة بحوار سري حول سياقك وطموحاتك والبيئات التي ترغب في التعامل معها بطلاقة أكبر.",
    manifesto: ["الخصوصية", "الكرم", "التميّز", "الذكاء الثقافي"]
  }
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  return {
    title: siteContent[locale].meta.title,
    description: siteContent[locale].meta.description
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = siteContent[locale];
  const copy = labels[locale];
  const posts = journalPosts[locale].slice(0, 2);

  return (
    <>
      <section className="hero luxury-hero">
        <div className="hero-copy">
          <p className="eyebrow">{content.home.eyebrow}</p>
          <h1>{content.home.title}</h1>
          <p className="hero-intro">{content.home.intro}</p>
          <div className="cta-row">
            <Link className="button primary" href={localizedPath(locale, "/contact")}>
              {content.home.primaryCta}
            </Link>
            <Link className="button secondary" href={localizedPath(locale, "/programmes")}>
              {content.home.secondaryCta}
            </Link>
          </div>
        </div>

        <div className="hero-visual" aria-label="Maison Asmae identity">
          <div className="hero-arch">
            <span className="hero-monogram">MA</span>
            <span className="hero-visual-line" />
            <p>{content.brand.descriptor}</p>
          </div>
          <div className="hero-caption">
            <span>Paris</span>
            <span>Art de vivre</span>
            <span>International</span>
          </div>
        </div>
      </section>

      <section className="manifesto-strip" aria-label="Maison Asmae values">
        {copy.manifesto.map((item, index) => (
          <div key={item} className="manifesto-item">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{item}</strong>
          </div>
        ))}
      </section>

      <section className="split-section maison-introduction">
        <div>
          <p className="eyebrow">Maison Asmae</p>
          <h2>{content.home.promiseTitle}</h2>
        </div>
        <div className="editorial-copy">
          <p>{content.home.promiseBody}</p>
          <div className="editorial-rule" aria-hidden="true" />
          <p>{content.home.signatureBody}</p>
        </div>
      </section>

      <section className="section-block">
        <div className="section-title">
          <div>
            <p className="eyebrow">{copy.pillarsEyebrow}</p>
            <h2>{content.home.pillarsTitle}</h2>
          </div>
          <p>{content.services.intro}</p>
        </div>

        <div className="pillar-grid">
          {content.home.pillars.map((pillar, index) => (
            <article className="pillar-card" key={pillar.title}>
              <span className="pillar-number">0{index + 1}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="programmes-section">
        <div className="section-title programmes-heading">
          <div>
            <p className="eyebrow">{copy.programmesEyebrow}</p>
            <h2>{content.programmes.title}</h2>
          </div>
          <p>{content.programmes.intro}</p>
        </div>

        <div className="programme-list">
          {content.programmes.items.map((programme, index) => (
            <article className="programme-row" key={programme.slug}>
              <span className="programme-index">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="programme-audience">{programme.audience}</p>
                <h3>{programme.title}</h3>
              </div>
              <p>{programme.description}</p>
            </article>
          ))}
        </div>

        <Link className="text-link" href={localizedPath(locale, "/programmes")}>
          {copy.programmesLink} <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <section className="corporate-feature">
        <div className="corporate-intro">
          <p className="eyebrow">{content.corporate.eyebrow}</p>
          <h2>{content.corporate.title}</h2>
          <p>{content.corporate.intro}</p>
          <Link className="button light" href={localizedPath(locale, "/corporate")}>
            {copy.corporateLink}
          </Link>
        </div>
        <div className="corporate-lists">
          <div>
            <p className="list-heading">{content.corporate.clientsTitle}</p>
            <ul>
              {content.corporate.clients.map((client) => <li key={client}>{client}</li>)}
            </ul>
          </div>
          <div>
            <p className="list-heading">{content.corporate.servicesTitle}</p>
            <ul>
              {content.corporate.services.map((service) => <li key={service}>{service}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="letters-preview section-block">
        <div className="section-title">
          <div>
            <p className="eyebrow">{content.letters.eyebrow}</p>
            <h2>{content.letters.title}</h2>
          </div>
          <p>{content.letters.intro}</p>
        </div>

        <div className="letters-grid">
          {posts.map((post, index) => (
            <Link className="letter-card" key={post.slug} href={localizedPath(locale, `/letters/${post.slug}`)}>
              <span className="letter-number">0{index + 1}</span>
              <div className="journal-meta">
                <span>{post.category}</span>
                <span>{post.readingTime}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <span className="letter-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>

        <Link className="text-link" href={localizedPath(locale, "/letters")}>
          {copy.lettersLink} <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <section className="final-cta">
        <p className="eyebrow">{copy.finalEyebrow}</p>
        <h2>{copy.finalTitle}</h2>
        <p>{copy.finalBody}</p>
        <Link className="button primary" href={localizedPath(locale, "/contact")}>
          {content.home.primaryCta}
        </Link>
      </section>
    </>
  );
}
