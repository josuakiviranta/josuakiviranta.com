import Head from "next/head";
import { ARTICLES, type Article } from "./articles";
import { COPY, LANGS, type Lang } from "./prototype/homepageCopy";

// Absolute URLs for previews, canonical and language links; the apex domain
// redirects to www.
export const SITE_URL = "https://www.josuakiviranta.com";

export type PagePath = "/" | "/privacy" | "/finnish-elections-2027" | "/services-and-prices" | "/articles";

// Pages whose address is translated (owner, 2026-11-25): the page file's
// path is the English one; next.config.js rewrites the others to it.
const TRANSLATED: Partial<Record<PagePath, Record<Lang, string>>> = {
  "/finnish-elections-2027": { en: "/finnish-elections-2027", fi: "/eduskuntavaalit-2027", it: "/elezioni-finlandesi-2027" },
  "/services-and-prices": { en: "/services-and-prices", fi: "/palvelut-ja-hinnat", it: "/servizi-e-prezzi" },
  "/articles": { en: "/articles", fi: "/artikkelit", it: "/articoli" },
};

// The page's path in `lang` without the language prefix.
export const pageSlug = (lang: Lang, path: string) => TRANSLATED[path as PagePath]?.[lang] ?? path;

// The address of `path` in `lang`: English has no prefix.
export const localePath = (lang: Lang, path: string) => {
  const slug = pageSlug(lang, path);
  return lang === "en" ? slug : slug === "/" ? `/${lang}` : `/${lang}${slug}`;
};

// An article's address in `lang` (under the hub's translated path), or
// undefined when the article has no text in `lang` yet.
export const articlePath = (lang: Lang, article: Article) => {
  const t = article.text[lang];
  return t && `${localePath(lang, "/articles")}/${t.slug}`;
};

// The first screen's English words (owner, 2026-11-16) for link previews.
const SHARE_DESCRIPTION =
  "Before deciding, people ask AI. I help you show up in AI answers.";

// What search results and AI search summaries show: the name and the service
// in one line (ticket 20). EN the owner's (2026-11-25); FI and IT the agent's
// drafts.
const SEARCH_DESCRIPTION: Record<Lang, string> = {
  en: "Josua Kiviranta: helping companies and individuals show up in AI answers (GEO) and measuring visibility against competitors.",
  fi: "Josua Kiviranta: autan yrityksiä ja henkilöitä näkymään tekoälyn vastauksissa (GEO) ja mittaan näkyvyyttä kilpailijoihin verrattuna.",
  it: "Josua Kiviranta: aiuto aziende e persone a comparire nelle risposte dell’IA (GEO) e ne misuro la visibilità rispetto ai concorrenti.",
};

const OG_LOCALE: Record<Lang, string> = { en: "en_GB", fi: "fi_FI", it: "it_IT" };

// The services page's three prices as numbers, in the order of
// `visibility.sample.weekly.steps`, whose visible text they must match:
// € + VAT per hour (HUR) or per month (MON) (owner, 2026-11-26).
const PRICES = [
  { value: 90, unit: "HUR" },
  { value: 90, unit: "HUR" },
  { value: 190, unit: "MON" },
];

// The services and their prices, as the services page shows them.
const serviceData = (lang: Lang) => ({
  "@type": "Service",
  "@id": `${SITE_URL}${localePath(lang, "/services-and-prices")}#service`,
  name: COPY[lang].services.headTitle,
  serviceType: "GEO",
  provider: { "@id": `${SITE_URL}/#josua` },
  areaServed: "FI",
  offers: COPY[lang].visibility.sample.weekly.steps.map((step, i) => ({
    "@type": "Offer",
    name: step.title,
    description: step.body,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: PRICES[i].value,
      priceCurrency: "EUR",
      unitCode: PRICES[i].unit,
      valueAddedTaxIncluded: false,
    },
  })),
});

// Who is behind the site, as the page shows it (header, contact, footer),
// and on the services page the services.
const structuredData = (lang: Lang, path: PagePath, article?: Article) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#josua`,
      name: "Josua Kiviranta",
      jobTitle: COPY[lang].role.replace(/\.$/, ""),
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/profile-photo.jpg`,
      email: "josua.kiviranta@gmail.com",
      telephone: "+358415242441",
      sameAs: ["https://www.linkedin.com/in/josuakiviranta/"],
      worksFor: { "@id": `${SITE_URL}/#company` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#company`,
      name: "Sassosa Consulting",
      url: `${SITE_URL}/`,
      founder: { "@id": `${SITE_URL}/#josua` },
      identifier: { "@type": "PropertyValue", propertyID: "Y-tunnus", value: "3127895-3" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      name: "Josua Kiviranta",
      url: `${SITE_URL}/`,
      inLanguage: LANGS,
      publisher: { "@id": `${SITE_URL}/#josua` },
    },
    ...(path === "/services-and-prices" ? [serviceData(lang)] : []),
    ...(path === "/articles" && !article ? [hubData(lang)] : []),
    ...(article ? [articleData(lang, article)] : []),
  ],
});

// The hub's list of articles in `lang`.
const hubData = (lang: Lang) => ({
  "@type": "CollectionPage",
  "@id": `${SITE_URL}${localePath(lang, "/articles")}#hub`,
  name: COPY[lang].articles.headTitle,
  inLanguage: lang,
  url: `${SITE_URL}${localePath(lang, "/articles")}`,
  description: COPY[lang].articles.headDescription,
  isPartOf: { "@id": `${SITE_URL}/#site` },
  hasPart: ARTICLES.filter((a) => a.text[lang] || a.text.fi).map((a) => ({ "@id": `${SITE_URL}${articlePath(a.text[lang] ? lang : "fi", a)}#article` })),
});

// One article as Google's Article structured data describes it: the
// headline, dates and author match the visible page (ticket 26).
const articleData = (lang: Lang, article: Article) => {
  const t = article.text[lang]!;
  const url = `${SITE_URL}${articlePath(lang, article)}`;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: t.title,
    description: t.description,
    inLanguage: lang,
    datePublished: `${article.published}T08:00:00+02:00`,
    dateModified: `${article.modified}T08:00:00+02:00`,
    author: { "@id": `${SITE_URL}/#josua` },
    publisher: { "@id": `${SITE_URL}/#josua` },
    image: `${SITE_URL}/og-card.png`,
    mainEntityOfPage: url,
    isPartOf: { "@id": `${SITE_URL}/#site` },
  };
};

/* The head of every page: title, descriptions, the icons, the address of
   this page and its other languages, link previews and structured data.
   An article (under "/articles") has its own title, description and
   addresses, only in the languages it is written in. */
export const SiteHead = ({ lang, path, article }: { lang: Lang; path: PagePath; article?: Article }) => {
  const c = COPY[lang];
  const role = c.role.replace(/\.$/, "");
  // A page's own title opens with its frame words (page-writing rules).
  const title = {
    "/": `Josua Kiviranta — ${role}`,
    "/privacy": `${c.privacy.title} — Josua Kiviranta`,
    "/finnish-elections-2027": `${c.elections.headTitle} — Josua Kiviranta`,
    "/services-and-prices": `${c.services.headTitle} — Josua Kiviranta`,
    "/articles": `${c.articles.headTitle} — Josua Kiviranta`,
  }[path];
  const description = { "/": SEARCH_DESCRIPTION[lang], "/privacy": c.privacy.intro, "/finnish-elections-2027": c.elections.lead, "/services-and-prices": c.services.lead, "/articles": c.articles.headDescription }[path];
  const t = article?.text[lang];
  // Each language's address of this page; an article only where written.
  const addresses = LANGS.flatMap((l) => {
    const a = article ? articlePath(l, article) : localePath(l, path);
    return a ? [{ lang: l, url: `${SITE_URL}${a}` }] : [];
  });
  const url = addresses.find((a) => a.lang === lang)!.url;
  const fallback = addresses.find((a) => a.lang === "en") ?? addresses[0];
  return (
    <Head>
      <title>{t ? `${t.title} — Josua Kiviranta` : title}</title>
      <meta name="description" content={t ? t.description : description} />
      {/* The privacy notice stays out of search results, so a search for the
          name or the service returns the sales pages (owner, 2026-11-26). */}
      {path === "/privacy" && <meta name="robots" content="noindex, follow" />}
      <link rel="canonical" href={url} />
      {addresses.map((a) => (
        <link key={a.lang} rel="alternate" hrefLang={a.lang} href={a.url} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={fallback.url} />
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      {/* Link previews (LinkedIn, WhatsApp, Slack, iMessage). The card is
          built from og/card.html by og/generate-card.sh, in English. */}
      <meta property="og:type" content={t ? "article" : "website"} />
      {/* AI answers label their links with the site name (eduskuntaan #36). */}
      <meta property="og:site_name" content="Josua Kiviranta" />
      <meta property="og:locale" content={OG_LOCALE[lang]} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={t ? t.title : "Josua Kiviranta"} />
      <meta property="og:description" content={t ? t.description : SHARE_DESCRIPTION} />
      <meta property="og:image" content={`${SITE_URL}/og-card.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="The top of josuakiviranta.com: Josua Kiviranta, GEO and branding for AI. Before deciding, people ask AI."
      />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang, path, article)) }} />
    </Head>
  );
};
