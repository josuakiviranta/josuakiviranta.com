/* PROTOTYPE (2026-11-09): layout B3 ("problem first") for the brand plan.
   Owner's notes: keep the current site's map,
   simplicity and text size. Open at /, /fi or /it (was ?lang=); the
   earlier layouts B1 and B2 and the comparison switches were removed at
   the clean-up (owner, 2026-11-16). */

import Link from "next/link";
import { useRouter } from "next/router";
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { MAP_ASPECT, MAP_PINS } from "../officeMapLabels";
import { COPY, LANGS, type Copy, type Lang, type OfferCopy } from "./homepageCopy";
import { ARTICLES, type Article, type ArticleText } from "../articles";
import { pageSlug } from "../SiteHead";

const PHONE = { display: "+358 41 524 2441", href: "tel:+358415242441" };
/* The owner's Google Calendar booking page (owner, 2026-11-12). */
const BOOKING = "https://calendar.app.google/vQtX41PcY1mnrfJZ6";

/* On an article, the other language's article, or that language's hub
   while the article is not written in it. */
const LangSwitch = ({ lang, article }: { lang: Lang; article?: Article }) => {
  const router = useRouter();
  const to = (l: Lang) => {
    const t = article?.text[l];
    if (t) router.replace({ pathname: "/articles/[slug]", query: { slug: t.slug } }, `${pageSlug(l, "/articles")}/${t.slug}`, { locale: l, scroll: false });
    else if (article) router.replace("/articles", pageSlug(l, "/articles"), { locale: l, scroll: false });
    else router.replace({ pathname: router.pathname, query: router.query }, pageSlug(l, router.pathname), { locale: l, scroll: false });
  };
  return (
    <div className="text-small tracking-[0.08em]">
      {LANGS.map((l, i) => (
        <span key={l}>
          {i > 0 && <span className="mx-1.5 text-muted">·</span>}
          <button
            data-track="lang"
            data-track-place={l}
            // The same page in the other language's address ("/fi", "/fi/privacy",
            // "/fi/eduskuntavaalit-2027"), where the reader is.
            onClick={() => to(l)}
            className={l === lang ? "font-strong" : "text-muted hover:text-ink"}
          >
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
};

/* Josua's photo, cropped to its box with the face kept in view; one photo
   everywhere, profile-photo.jpg (owner, 2026-11-15; was josua-photo.jpg). */
const Photo = ({ className = "" }: { className?: string }) => (
  <img
    src="/profile-photo.jpg"
    alt="Josua Kiviranta"
    className={`object-cover object-[50%_35%] ${className}`}
  />
);

/* Yhteystiedot's map in the page's graphics style (owner picked B on a
   throwaway ?page=map, 2026-11-15, with Finland and Italy light grey
   rather than striped): public/office-map-outline.png, made from
   public/office-map.png, is white with the coast as a thin grey line and
   Finland and Italy filled #d9d9d9. Each office gets a black caps label
   with a thin grey line to its ink pin, like the long tail's; the line is
   shorter on a phone's small map. */
const OFFICES = (c: Copy) => {
  const [north, south] = c.places.split(" – ");
  return [
    { name: north, x: MAP_PINS[1].left, y: MAP_PINS[1].top, down: true },
    { name: south, x: MAP_PINS[0].left, y: MAP_PINS[0].top, down: false },
  ];
};
const MapPins = ({ c }: { c: Copy }) => (
  <>
    {OFFICES(c).map((o) => (
      <Fragment key={o.name}>
        <span
          aria-hidden="true"
          className="absolute w-px bg-line"
          style={{ left: `${o.x}%`, top: o.down ? `${o.y}%` : `calc(${o.y}% - var(--line))`, height: "var(--line)" }}
        />
        <span
          className="absolute whitespace-nowrap pl-2 type-caps text-ink"
          style={{
            left: `${o.x}%`,
            top: o.down ? `calc(${o.y}% + var(--line))` : `calc(${o.y}% - var(--line))`,
            transform: `translate(-0.5rem, ${o.down ? "0" : "-100%"})`,
          }}
        >
          {o.name}
        </span>
        <span
          aria-hidden="true"
          className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper bg-ink"
          style={{ left: `${o.x}%`, top: `${o.y}%` }}
        />
      </Fragment>
    ))}
  </>
);
const OfficeMapOutline = ({ c }: { c: Copy }) => (
  <figure className="relative w-full [--line:1.25rem] sm:[--line:2.5rem]" style={{ aspectRatio: `${MAP_ASPECT}` }}>
    <img src="/office-map-outline.png" alt="" className="image-mono absolute inset-0 h-full w-full" />
    <MapPins c={c} />
  </figure>
);
const Dashes = ({ items }: { items: ReactNode[] }) => (
  <ul className="dashes">
    {items.map((it, i) => (
      <li key={i}>{it}</li>
    ))}
  </ul>
);

const backgroundItems = (c: Copy) => [
  ...c.background,
  <>
    “{c.quote.text}”<span className="block italic">{c.quote.source}</span>
  </>,
];

/* The facts without a link, on one line: "Helsinki – Firenze · Y-tunnus
   3127895-3 · Sassosa Consulting". */
const placesLine = (c: Copy) =>
  c.facts
    .filter((f) => !f.href)
    .map((f, i) => (i === 0 ? f.value : `${f.label} ${f.value}`))
    .join(" · ");

/* `places`: B3 also shows the place and the business ID here, moved from
   Yhteystiedot (owner, 2026-11-15). */
const Footer = ({ c, places, close }: { c: Copy; places?: boolean; close?: boolean }) => (
  <footer className={`${close ? "mt-8" : "mt-20"} border-t border-ink pt-5 text-small text-muted`}>
    {/* One line, the places before the year (owner, 2026-11-15). */}
    <p>Josua Kiviranta · {c.role.replace(/\.$/, "")} · {places && `${placesLine(c)} · `}© 2026</p>
    {/* Its own legal part: the privacy notice and the AI Code of Conduct,
        one PDF in EN, FI and IT built by coc/generate-pdf.sh (owner,
        2026-11-25). */}
    <p className="mt-2 flex flex-wrap gap-x-2">
      <span className="whitespace-nowrap uppercase tracking-[0.12em]">{c.legal}</span>
      <span>·</span>
      {/* The privacy notice's own address in this language (ticket 20). */}
      <Link href="/privacy">
        <a className="whitespace-nowrap underline underline-offset-2 hover:text-ink">{c.privacyLink}</a>
      </Link>
      <span>·</span>
      <a href="/ai-code-of-conduct.pdf" target="_blank" rel="noopener" data-track="code-of-conduct-pdf" className="whitespace-nowrap underline underline-offset-2 hover:text-ink">{c.codeOfConduct}</a>
    </p>
  </footer>
);

/* A full-width band with no hairline (owner, 2026-11-10). Elections 2027,
   Background and the case are their own pages (?page=background,
   ?page=case), linked from nothing since 2026-11-16. */
const Band = ({ children, tight, id, className = "" }: { children: ReactNode; tight?: boolean; id?: string; className?: string }) => (
  <section id={id} className={`${tight ? "py-10" : "py-14"} ${className}`}>{children}</section>
);

const PAGES = ["home", "background", "case", "privacy", "elections", "services", "articles", "article"] as const;
/* The pages with their own address (pages/privacy.tsx,
   pages/finnish-elections-2027.tsx, pages/services-and-prices.tsx,
   pages/articles/index.tsx, pages/articles/[slug].tsx). */
type Route = "privacy" | "elections" | "services" | "articles" | "article";
type Page = (typeof PAGES)[number];

/* The page shown: the privacy notice has its own address (`route`); the
   unlinked background and case pages are still views of Home chosen by
   ?page=. */
const usePage = (route?: Route) => {
  const router = useRouter();
  const page: Page = route ?? ((["background", "case"] as readonly string[]).includes(router.query.page as string) ? (router.query.page as Page) : "home");
  // Drop what an old address's redirect left in the query (?lang=, ?page=privacy).
  useEffect(() => {
    const { lang, page: p, ...rest } = router.query;
    if (lang !== undefined || (p !== undefined && page !== p)) {
      router.replace({ pathname: router.pathname, query: page === "home" || route ? rest : { ...rest, page } }, undefined, { shallow: true, scroll: false });
    }
  }, [router.isReady]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = (p: Page) => {
    const { page: _drop, ...rest } = router.query;
    if (route) router.push({ pathname: "/", query: p === "home" ? {} : { page: p } });
    else router.replace({ query: p === "home" ? rest : { ...rest, page: p } }, undefined, { shallow: true });
    window.scrollTo(0, 0);
  };
  return { page, go };
};

/* The screen height for holds and thresholds. On touch screens it is read
   again only when the width changes (turning the phone): phone browsers show
   and hide their address bar while scrolling, which changes innerHeight by
   about 80 px and resized every hold under the reader, so the page jumped
   (2026-11-16). */
let screenW = 0;
let screenH = 0;
const screenHeight = () => {
  if (!window.matchMedia("(pointer: coarse)").matches) return window.innerHeight;
  if (window.innerWidth !== screenW) {
    screenW = window.innerWidth;
    screenH = window.innerHeight;
  }
  return screenH;
};

/* Layout effects only run in the browser; the server render skips them. */
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* False in the server's HTML and the first browser render, then true. Parts
   drawn only for the eye wait for it, so crawlers, which run no JavaScript,
   read each text once and in its finished state (ticket 20). */
const useMounted = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
};

/* True once the reader has scrolled past most of the first screen. */
const useScrolledPast = (share = 0.6) => {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const update = () => setPast(window.scrollY > share * screenHeight());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [share]);
  return past;
};

/* The offer's section's anchor. */
const SERVICES_ID = "palvelut-ja-hinnat";

/* A nav link to one of the site's own pages, grey until hovered and navy,
   underlined, on that page itself (owner, 2026-11-25/26). A click counts as
   `track` × `place` (nav, menu). */
const PageNav = ({ path, label, track, lang, current, place, className }: { path: string; label: string; track: string; lang: Lang; current: boolean; place: string; className: string }) => (
  <Link href={path} as={pageSlug(lang, path)} scroll={false}>
    <a data-track={track} data-track-place={place} aria-current={current ? "page" : undefined} className={`${className} ${current ? "text-ink underline underline-offset-4" : "text-muted hover:text-ink"}`}>
      {label}
    </a>
  </Link>
);

/* The nav's links: the elections page, services and prices (owner,
   2026-11-26), then the articles (ticket 26, owner 2026-11-26). */
const NavLinks = ({ c, lang, page, place, className }: { c: Copy; lang: Lang; page: Page; place: string; className: string }) => (
  <>
    <PageNav path="/finnish-elections-2027" label={c.navElectionsPage} track="elections-page" lang={lang} current={page === "elections"} place={place} className={className} />
    <PageNav path="/services-and-prices" label={c.navServicesPage} track="services-page" lang={lang} current={page === "services"} place={place} className={className} />
    <PageNav path="/articles" label={c.navArticlesPage} track="articles-page" lang={lang} current={page === "articles" || page === "article"} place={place} className={className} />
  </>
);

const B3Header = ({ c, lang, page, go, article }: { c: Copy; lang: Lang; page: Page; go: (p: Page) => void; article?: Article }) => {
  // On phones, once scrolled, one compact row: photo, name, languages; the
  // role comes back at the top (owner, 2026-11-14). The nav sits behind a
  // burger button on phones (owner, 2026-11-16).
  const compact = useScrolledPast();
  const phoneHide = compact ? "hidden sm:block" : "block";
  const [menu, setMenu] = useState(false);
  // The compact row keeps the full header's room as a bottom margin, so the
  // page under it does not move up when it shrinks (2026-11-16: the page
  // jumped 38 px, and Chrome's scroll anchoring then moved back under the
  // threshold, so the header flipped between sizes).
  const ref = useRef<HTMLElement>(null);
  const full = useRef(0);
  const [room, setRoom] = useState(0);
  useBrowserLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!compact) {
      full.current = el.offsetHeight;
      setRoom(0);
    } else setRoom(Math.max(0, full.current - el.offsetHeight));
  }, [compact]);
  return (
  /* Sticky while scrolling (owner, 2026-11-13); white so content passes under it.
     `data-b3-header`: Pinned centres held sections in the space below it. */
  <header
    ref={ref}
    data-b3-header
    style={{ marginBottom: room }}
    className={`sticky top-0 z-30 -mx-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 bg-paper px-5 sm:-mx-8 sm:px-8 sm:py-6 ${compact ? "py-3" : "py-6"}`}
  >
    <button onClick={() => go("home")} className="flex items-center gap-3 text-left">
      <Photo className={`shrink-0 rounded-full sm:h-11 sm:w-11 sm:text-[0.45em] ${compact ? "h-8 w-8 text-[0.35em]" : "h-11 w-11 text-[0.45em]"}`} />
      <span className="leading-tight">
        <span className="block font-strong">Josua Kiviranta</span>
        <span className={`${phoneHide} text-small text-muted`}>{c.role.replace(/\.$/, "")}</span>
      </span>
    </button>
    <div className="flex items-center gap-6">
      {/* The elections page and services and prices (owner, 2026-11-26; was
          the elections page alone, 2026-11-25; "Palvelut" to the offer,
          2026-11-16; "Tausta" hidden, its page kept). */}
      <nav className="hidden gap-6 text-nav sm:flex">
        <NavLinks c={c} lang={lang} page={page} place="nav" className="" />
      </nav>
      {/* On phones the languages move into the menu, so the header keeps
          one row (2026-11-16). */}
      <div className="hidden sm:block">
        <LangSwitch lang={lang} article={article} />
      </div>
      <button onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu" className="-mr-1 p-1 sm:hidden">
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
          {menu ? (
            <path d="M5 5 L17 17 M17 5 L5 17" className="stroke-ink" strokeWidth="1.6" />
          ) : (
            <path d="M3 6 H19 M3 11 H19 M3 16 H19" className="stroke-ink" strokeWidth="1.6" />
          )}
        </svg>
      </button>
    </div>
    {menu && (
      <nav className="absolute inset-x-0 top-full border-b border-rule bg-paper px-5 pb-5 pt-2 sm:hidden">
        <NavLinks c={c} lang={lang} page={page} place="menu" className="block py-2 type-sub" />
        <div className="mt-3">
          <LangSwitch lang={lang} article={article} />
        </div>
      </nav>
    )}
  </header>
  );
};

const Caps = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  // Bigger, every caps text the same (owner, 2026-11-15; was 0.72em).
  <span className={`type-caps text-muted ${className}`}>{children}</span>
);

/* The MP case's link on the first screen, hidden (owner, 2026-11-16); its
   page stays at ?page=case. */
const SHOW_CASE = false;

/* The references under the first screen, the "logo strip" (owner, 2026-11-10):
   small caps label over the Haka-Wood logo, which is not a link; with
   SHOW_CASE a thin line and the MP case's link beside it. */
const RefSection = ({ c, go }: { c: Copy; go: (p: Page) => void }) => {
  const logoClient = c.clients.find((cl) => cl.logo);
  const caseClient = c.clients.find((cl) => cl.findings);
  const logo = logoClient?.logo ? (
    <img src={logoClient.logo.src} alt={logoClient.name} style={{ height: "1.5em" }} className="logo-mono w-auto shrink-0" />
  ) : null;
  return (
    <section className="pt-14 align-page">
      <Caps>{c.clientsHeading}</Caps>
      {SHOW_CASE && caseClient ? (
        // Equal side columns keep the divider exactly under the label.
        <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-x-5 sm:gap-x-8">
          <div className="flex justify-end">{logo}</div>
          <span aria-hidden="true" className="h-8 w-px bg-rule" />
          <div className="flex justify-start">
            <button onClick={() => go("case")} className="group text-left">
              <span className="block type-display leading-tight">{caseClient.name}</span>
              <span className="block text-small text-muted">
                <span className="tabular-nums">{caseClient.year}</span> · <span className="group-hover:underline">{c.caseStudy.cardLink}</span>
              </span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex justify-page">{logo}</div>
      )}
    </section>
  );
};

/* `lines` (owner, 2026-11-10): hairlines above and below the steps, like the
   MYÖS list; between the steps a vertical hairline on wide screens (each step
   after the first gets 2rem padding left of its line), a horizontal one on
   phones. The vertical lines run into the horizontal ones. */
/* `items` replaces the shared steps; `twoDigit` sets "01" on its own line
   over the title (the service page's next step, owner 2026-11-12). */
/* The first call's three topics, laid out like the first screen's
   references: no rules above or below, a short thin line between the items
   (owner, 2026-11-14). Phones stack them without lines. */
const B3Steps = ({ items }: { items: { title: string; body: string; price?: string }[] }) => (
  <div className="flex flex-col gap-4 sm:grid sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-start sm:gap-x-8">
    {items.map((s, i) => (
      <Fragment key={s.title}>
        {i > 0 && <span aria-hidden="true" className="hidden h-8 w-px self-center bg-rule sm:block" />}
        <div className="flex flex-col sm:self-stretch">
          {/* Phones put the number beside the title, so held pieces fit
              the screen (owner, 2026-11-16). */}
          <div className="flex items-baseline justify-page gap-[0.5em] sm:block">
            <div className="text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</div>
            <div className="type-h3 sm:mt-1">{s.title}</div>
          </div>
          <p className="mt-1 leading-snug">{s.body}</p>
          {/* The offer's steps carry their price, on one shared line on wide
              screens (owner, 2026-11-15). */}
          {/* Bold (owner, 2026-11-26). */}
          {s.price && <p className="mt-2 whitespace-nowrap font-strong tabular-nums sm:mt-auto sm:pt-2">{s.price}</p>}
        </div>
      </Fragment>
    ))}
  </div>
);

const B3Home = ({ c, go }: { c: Copy; go: (p: Page) => void }) => {
  return (
  <>
    {/* First screen (owner, 2026-11-10): headline, offer, phone and the
        references as one group, centred in the space under the navbar. */}
    <div className="flex min-h-[calc(100svh-9rem)] flex-col justify-center py-16">
      <section className="align-page">
        {/* Bigger (owner, 2026-11-13; was 2.3em). */}
        <h1 className="mx-page max-w-[44rem] type-h1">{c.problem}</h1>
        <p className="mx-page mt-4 max-w-[32rem] text-lead">{c.offer}</p>
        {/* The free conversation in place of the phone link (owner, 2026-11-15). */}
        <a href={BOOKING} target="_blank" rel="noopener noreferrer" data-track="book-call" data-track-place="first-screen" className="btn-primary mt-5">
          {c.visibility.request?.label}&nbsp;→
        </a>
      </section>

      {/* Named, dated proof right under the promise. */}
      <RefSection c={c} go={go} />
    </div>
    <VisibilitySection c={c} />

    {/* No padding under the map, so the footer starts right under it
        (owner, 2026-11-16). */}
    <Band className="!pb-0">
      <ContactCentred c={c} />
    </Band>
  </>
  );
};

/* Yhteystiedot in the sales section's style (owner picked B on a throwaway
   ?page=contact, 2026-11-15; was the photo beside a list of facts): a
   centred header at 2.1em, the photo, the facts with a link as caps labels
   over their values split by thin vertical lines, then the map at the
   sales section's width. The other facts are in the footer (owner,
   2026-11-15). */
// The visit counter's name for a contact link (components/VisitCounter.tsx).
const contactKind = (href?: string) =>
  href?.startsWith("tel:") ? "phone" : href?.startsWith("mailto:") ? "email" : href?.includes("linkedin") ? "linkedin" : "other";

const ContactCentred = ({ c, photo = true }: { c: Copy; photo?: boolean }) => {
  const links = c.facts.filter((f) => f.href);
  return (
    <section data-track-section="contact" className="align-page">
      <h2 className="type-h2">{c.contactHeading}</h2>
      {photo && <Photo className="mx-page mt-10 aspect-[4/5] w-40" />}
      <div className="mt-10 flex flex-col items-page gap-5 sm:flex-row sm:items-start sm:justify-page sm:gap-x-8">
        {links.map((f, i) => (
          <Fragment key={f.label}>
            {i > 0 && <span aria-hidden="true" className="hidden h-8 w-px self-center bg-rule sm:block" />}
            <div className="flex flex-col items-page">
              <Caps>{f.label}</Caps>
              <a className="doc-link mt-1 whitespace-nowrap" href={f.href} data-track="contact" data-track-place={contactKind(f.href)}>
                {f.value}
              </a>
            </div>
          </Fragment>
        ))}
      </div>
      <div className="mx-page mt-12 w-text">
        <OfficeMapOutline c={c} />
      </div>
    </section>
  );
};


/* The privacy notice (/privacy, /fi/privacy, /it/privacy), linked from the footer's legal part;
   short paragraphs led by a bold heading, as on ylonenconsulting.com
   (owner, 2026-11-25). */
const B3Privacy = ({ c }: { c: Copy }) => (
  <article className="max-w-[40rem] space-y-5 pt-12 pb-8 leading-relaxed">
    <h1 className="mb-8 type-title">{c.privacy.title}</h1>
    <p>{c.privacy.intro}</p>
    {c.privacy.sections.map((s) => (
      <p key={s.heading}>
        <strong>{s.heading}.</strong> {s.text}
      </p>
    ))}
    <div className="pt-4">
      <h2 className="mb-2 type-display text-lead">{c.privacy.party.heading}</h2>
      {c.privacy.party.lines.map((l) => <p key={l}>{l}</p>)}
    </div>
  </article>
);

const B3Background = ({ c }: { c: Copy }) => (
  <section className="pt-12 pb-8">
    <h1 className="mb-8 type-title">{c.backgroundHeading}</h1>
    <div className="max-w-[40rem]"><Dashes items={backgroundItems(c)} /></div>
  </section>
);

/* Marks a section whose facts the owner has not supplied yet. */
const Pending = ({ label, text }: { label: string; text: string }) => (
  <p className="border border-dashed border-rule px-4 py-3 italic text-muted">
    {label}: {text}
  </p>
);

/* Case-page prose (owner, 2026-11-11): a blank line starts a new paragraph. */
const Prose = ({ text }: { text: string }) => (
  <div className="space-y-4 leading-relaxed">
    {text.split("\n\n").map((t) => <p key={t}>{t}</p>)}
  </div>
);

/* Section heading on the case and service pages. */
const PageH2 = ({ children }: { children: ReactNode }) => (
  <h2 className="mt-12 mb-4 type-sub">{children}</h2>
);

/* The offer block (owner, 2026-11-11): a dark block with the question, a line
   under it, price and length, and two buttons. Price and length show a
   placeholder until they are set. */
const Offer = ({ c, offer, centred }: { c: Copy; offer: OfferCopy; centred?: boolean }) => {
  const email = c.facts.find((f) => f.href?.startsWith("mailto:"));
  return (
    <section className={`mt-14 bg-ink px-6 py-8 text-paper sm:px-10 sm:py-10 ${centred ? "text-center" : ""}`}>
      <p className="type-display text-[1.5em] leading-tight">{offer.cta}</p>
      <p className="mt-2 text-paper/75">{offer.urgency}</p>
      {offer.terms.length > 0 ? (
        <dl className={`mt-6 grid gap-x-6 gap-y-1 ${centred ? "mx-auto w-fit grid-cols-[auto_auto] text-left" : "grid-cols-[auto_1fr]"}`}>
          {offer.terms.map((t) => (
            <div key={t.label} className="contents">
              <dt className="text-paper/60">{t.label}</dt>
              <dd className="whitespace-nowrap font-strong tabular-nums">{t.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mt-6 border border-dashed border-paper/40 px-4 py-3 italic text-paper/60">{offer.termsPending}</p>
      )}
      {offer.assurance && <p className="mt-4 text-paper/75">{offer.assurance}</p>}
      {offer.request ? (
        <div className={`mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 ${centred ? "justify-center" : ""}`}>
          <a href={BOOKING} target="_blank" rel="noopener noreferrer" data-track="book-call" data-track-place="case" className="bg-paper px-5 py-3 font-strong text-ink hover:bg-paper/90">
            {offer.request.label}&nbsp;→
          </a>
          <a href={PHONE.href} className="text-paper/75 underline underline-offset-4 hover:text-paper">
            {offer.callLabel} {PHONE.display}
          </a>
        </div>
      ) : (
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={PHONE.href} className="bg-paper px-5 py-3 font-strong text-ink hover:bg-paper/90">
            {offer.callLabel} {PHONE.display} →
          </a>
          {email && (
            <a href={email.href} className="border border-paper/60 px-5 py-3 hover:border-paper">
              {offer.emailLabel} →
            </a>
          )}
        </div>
      )}
    </section>
  );
};


/* Measured in a Helsinki Round (18–19.11.2026) over the 78 Candidates with
   an own website and at least one talking point. `combined`: mentions per
   Candidate, OpenAI and Claude joined, sorted high to low. */
const MEASURED = {
  combined: [90.36, 70, 58.45, 57, 53.18, 51.64, 51, 43, 39.36, 38.55, 36.55, 31.27, 30.36, 29.09, 22.55, 21.91, 20.73, 18.82, 18, 16.09, 15.82, 14.64, 14.64, 13.55, 13.27, 13, 12.91, 12.82, 12.55, 12.45, 12, 10.64, 10.55, 10.36, 10.18, 10.18, 9.82, 9.55, 9.36, 9.27, 8.82, 8.82, 8.64, 8.36, 8.36, 8.27, 8.18, 8, 7.82, 7.73, 7.55, 7.45, 7.18, 6.73, 6.27, 6, 6, 5.82, 5.82, 5.82, 5.82, 5.73, 4.91, 4.91, 4.82, 4.73, 3.36, 2.82, 2.18, 1.36, 1.27, 1.18, 1.09, 0.91, 0.45, ...Array(3).fill(0)],
};

/* Keeps a number and its "%" (with any case ending), and any two words
   joined by a no-break space, on one line; the font draws no-break spaces
   too wide, so the pair gets an ordinary one. */
const KeepPct = ({ text }: { text: string }) => (
  <>{text.split(/(\d+ %\S*|\S+\u00a0\S+)/).map((t, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{t.replace("\u00a0", " ")}</span> : t))}</>
);

type M = Copy["visibility"]["measured"];
/* Thin columns, one per name, sorted by mentions (owner, 2026-11-12: show
   how the mentions land per player); `shade` gives each column's fill class. */
const Spread = ({ counts, className = "h-14", shade }: { counts: number[]; className?: string; shade: (i: number) => string }) => {
  const max = Math.max(...counts);
  const w = 4.5;
  const gap = 1;
  const h = 48;
  return (
    <svg viewBox={`0 0 ${counts.length * (w + gap)} ${h + 2}`} preserveAspectRatio="none" className={`block w-full ${className}`} aria-hidden>
      {counts.map((x, i) => {
        // Every column to scale (owner, 2026-11-19), never under 1 px, the
        // height of a never-named column (owner, 2026-11-12); the graph is
        // 96–112 px (h-24, sm:h-28) for 50 units, so 0.5 units ≈ 1 px.
        const bh = Math.max(0.5, (x / max) * h);
        return (
          <rect
            key={i}
            x={i * (w + gap)}
            y={h + 2 - bh}
            width={w}
            height={bh}
            className={`transition-[fill] duration-150 motion-reduce:transition-none ${shade(i)}`}
          />
        );
      })}
    </svg>
  );
};


/* The answers per AI behind `MEASURED.combined`. */
const PAGE_ANSWERS = 422;
/* The long tail, drawn as an idea, not data (owner, 2026-11-12: explain
   simply how players get named, one smooth long-tail curve; the measured
   numbers go into the case study under it). */
/* Where the curve's animation ends in its hold: before the study box under
   the curve rises into view in the hold's last part (owner, 2026-11-13). */
const TAIL_DONE = 0.86;

const TailCurve = ({ m, p }: { m: M; p: number }) => {
  const W = 600;
  const H = 200;
  const y = (x: number) => H - 8 - (H - 16) / (1 + (x / 70) ** 2.2);
  const pts = Array.from({ length: 121 }, (_, i) => [(i / 120) * W, y((i / 120) * W)] as const);
  const line = pts.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
  // Players as dots: one at the top, the rest evenly along the tail (owner,
  // 2026-11-12). HTML, not SVG, so the stretched viewBox keeps them round.
  const dots = [6, ...Array.from({ length: 6 }, (_, i) => W * (0.16 + (i * 0.8) / 5))];
  // The stripes on the long tail, its arrow and "Useimmat vaihtoehdot
  // mainitaan harvoin" show from the start (owner, 2026-11-14). As `p` (the
  // section's hold) runs, the stripes slide on to the head, between the
  // first two dots, and a second arrow draws to it with its words, the
  // first staying, all by `TAIL_DONE`. Scrolling back undoes it.
  const [x0, x1] = [dots[0], dots[1]];
  const area = `M${x0},${H} ${pts.filter(([px]) => px >= x0).map(([px, py]) => `L${px.toFixed(1)},${py.toFixed(1)}`).join(" ")} L${W},${H} Z`;
  // The second arrow and its words move with the stripes (owner, 2026-11-14).
  const slide = seg(p, 0.1, TAIL_DONE);
  const clipX = x1 + slide * (x0 - x1);
  const clipW = W - x1 + slide * (x1 - x0 - (W - x1));
  // Each label sits over its area, a thin vertical line dropping from it to
  // touch the curve, in place of the arrows (owner picked C of three on
  // ?page=arrows, 2026-11-15; no ring at the end). `tx`: where the line
  // meets the curve; `low`: the words' bottom edge, where the line starts.
  const labels = [
    { tx: 230, low: 148, draw: 1, words: 1, text: m.tail.most },
    { tx: 80, low: 80, draw: seg(p, 0.1, 0.7), words: seg(p, 0.2, TAIL_DONE), text: m.tail.here },
  ] as const;
  return (
    <figure className="text-left text-muted">
      {/* Axis words in black, spelled out; "Harvat" / "Useimmat" dropped (owner, 2026-11-13). */}
      {/* "↑": up means more mentions (owner, 2026-11-13). */}
      {/* Grey like the election example's axis (owner, 2026-11-15; was black). */}
      {/* Grey caps (owner, 2026-11-16; were plain words). */}
      <span className="block type-caps">↑ {m.tail.y}</span>
      <div className="relative mt-1">
        {/* Taller on phones so the two wrapped labels have room (2026-11-14; 17.5 rem since the caps grew, 2026-11-15). */}
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-[17.5rem] w-full sm:h-auto" preserveAspectRatio="none" aria-hidden>
          <defs>
            <pattern id="tail-stripes" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="9" className="stroke-ink" strokeWidth="2.5" />
            </pattern>
            <clipPath id="tail-reveal">
              <rect
                x={clipX}
                y="0"
                width={clipW}
                height={H}
                style={{ transformBox: "fill-box", transformOrigin: "right", transform: "scaleX(1)" }}
              />
            </clipPath>
          </defs>
          <path d={area} fill="url(#tail-stripes)" clipPath="url(#tail-reveal)" />
          {/* The line grey, ink only over the striped area, moving with it
              (owner, 2026-11-15). */}
          <path d={line} fill="none" className="stroke-faint" strokeWidth={2} vectorEffect="non-scaling-stroke" />
          <path d={line} fill="none" className="stroke-ink" strokeWidth={2} vectorEffect="non-scaling-stroke" clipPath="url(#tail-reveal)" />
          {labels.map((a) => (
            <path
              key={a.text}
              d={`M${a.tx},${a.low + 3} L${a.tx},${y(a.tx)}`}
              pathLength={1}
              fill="none"
              className="stroke-line"
              strokeWidth={0.9}
              strokeDasharray="1"
              style={{ strokeDashoffset: 1 - a.draw }}
            />
          ))}
        </svg>
        {labels.map((a) => (
          <span
            key={a.text}
            /* Plain text at the body's size, in ink (owner, 2026-11-16;
               were black caps); both wrap. */
            className="absolute max-w-[55%] pl-2 leading-snug text-ink sm:max-w-[50%]"
            style={{ left: `${(a.tx / W) * 100}%`, top: `${(a.low / H) * 100}%`, transform: "translate(-0.5rem, -100%)", opacity: a.words }}
          >
            {a.text}
          </span>
        ))}
        {dots.map((x) => (
          <span
            key={x}
            className={`absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${x >= clipX - 1 && x <= clipX + clipW + 1 ? "bg-ink" : "bg-faint"}`}
            style={{ left: `${(x / W) * 100}%`, top: `${(y(x) / H) * 100}%` }}
          />
        ))}
      </div>
      {/* Words at both ends (owner, 2026-11-14; was one line on the right). */}
      <div className="flex justify-between border-t border-faint pt-2 type-caps">
        <span>{m.tail.left}</span>
        <span>{m.tail.right}</span>
      </div>
    </figure>
  );
};

/* The gap between the sales section's blocks: the same white space as
   between the home page's sections, offer to Yhteystiedot (owner, 2026-11-13). */
const SECTION_GAP = "mt-[10rem] sm:mt-[13rem]";

/* Holds its content still, centred on the screen, for `length` screen
   heights of scrolling, and passes how far through that hold the reader is,
   0 to 1; then the page moves on. Each animation plays while its section
   holds, forwards and back (owner, 2026-11-13: the page stops at a section
   until its animation has finished). With reduced motion progress is 1 at
   once and nothing holds. */
/* `align`: when given, sets the held content's top from progress itself,
   given `centre` (the top that centres a part of height h whose top sits
   `off` below the content's top); the hold then still ends at progress 1. */
type Centre = (h: number, off?: number) => number;
const Pinned = ({ length, align, children }: { length: number; align?: (p: number, centre: Centre) => number; children: (p: number) => ReactNode }) => {
  const alignRef = useRef(align);
  alignRef.current = align;
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState({ p: 0, top: 0, h: 0, hold: 0, moving: false });
  // The top at the moment the hold starts: progress is measured from it, so
  // content that grows while held (the study box) does not move it.
  const start = useRef(0);
  useEffect(() => {
    const o = outer.current;
    const el = inner.current;
    if (!o || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSt({ p: 1, top: 0, h: 0, hold: 0, moving: false });
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = screenHeight();
      const h = el.offsetHeight;
      // Centred in the space below the sticky header.
      const head = (document.querySelector("[data-b3-header]") as HTMLElement | null)?.offsetHeight ?? 0;
      const room = vh - head;
      const centre: Centre = (ch, off = 0) => (ch <= room - 32 ? head + (room - ch) / 2 : vh - ch - 16) - off;
      // Taller than that space (short phones), it starts with its top under
      // the header and moves up while held until its bottom shows, so every
      // line is seen (owner, 2026-11-16).
      const slide = h > room - 32 ? (p: number) => head + 16 + p * (vh - h - 32 - head) : undefined;
      const fit = slide ?? alignRef.current;
      const top0 = fit ? fit(0, centre) : centre(h);
      const hold = length * vh;
      const at = o.getBoundingClientRect().top;
      if (!start.current || start.current - at <= 0) start.current = top0;
      const p = seg(start.current - at, 0, hold);
      const top = fit ? fit(p, centre) : top0;
      // Moving up while held would stretch the hold; shorten it by as much.
      setSt({ p, top, h, hold: hold - (start.current - top), moving: !!fit });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Content that grows while held (a box opening) moves `align`'s top.
    const grow = new ResizeObserver(onScroll);
    grow.observe(el);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      grow.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [length]);
  return (
    <div ref={outer} style={st.hold ? { height: st.h + st.hold } : undefined}>
      <div ref={inner} className={st.hold ? `sticky ${st.moving ? "" : "transition-[top] duration-500 ease-out"}` : undefined} style={st.hold ? { top: st.top } : undefined}>
        {children(st.p)}
      </div>
    </div>
  );
};

/* The part of progress `p` between `a` and `b`, as 0 to 1. */
const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

/* The election box's body (owner, 2026-11-14), as `p` runs 0 to 1: the
   sentence, the 78 grey columns over "78 ehdokasta" and the squares at 0;
   a stop; then one ink column slides from the least mentioned Candidate
   on the right to the most mentioned on the left. The columns it has
   passed turn a darker grey; the sentence and the squares show the ink
   column's own mentions per 100 answers. No arrows. */
const StudyBody = ({ m, p }: { m: M; p: number }) => {
  const counts = MEASURED.combined;
  const n = counts.length;
  const pos = (n - 1) * (1 - seg(p, 0.15, 0.85));
  const at = Math.round(pos);
  const per100 = (v: number) => (v / PAGE_ANSWERS) * 100;
  const mounted = useMounted();
  // The typical Candidate: the median of all of them.
  const mid = (n - 1) / 2;
  const typical = per100((counts[Math.floor(mid)] + counts[Math.ceil(mid)]) / 2);
  return (
    <figure className="space-y-3">
      {/* A quiet caps label like the other sections' (owner, 2026-11-15;
          was a sentence at 1.1em). 1.25 rem over the graph. */}
      {/* In ink, unlike the quiet labels (owner, 2026-11-15). */}
      {/* Plain text (owner, 2026-11-16; was a black caps label). */}
      <p className="leading-snug">
        <KeepPct text={m.study.intro.replace("{n}", String(ASKED))} />
      </p>
      <div className="pt-2">
        <Spread counts={counts} className="h-24 sm:h-28" shade={(i) => (i < at ? "fill-faint" : i === at ? "fill-ink" : "fill-passed")} />
        {/* Grey caps like the long tail's axis words (owner, 2026-11-16). */}
        <div className="mt-1 border-t border-faint pt-2 text-center"><Caps>{m.study.players.replace("{n}", String(n))}</Caps></div>
      </div>
      {/* The ink column waits on the last place through the stop, so the
          sentence always names a place (owner, 2026-11-14). */}
      {/* The server's HTML names place 1, not place 78's "0 kertaa"
          (ticket 20). */}
      <AvgRow m={m} rank={(mounted ? at : 0) + 1} v={per100(counts[mounted ? at : 0])} max={per100(counts[0])}>
        {/* What the slide shows (owner, 2026-11-19): the typical Candidate as
            soon as the ink column reaches the middle place; then, once it
            reaches place 1, how many times the typical. Between the live
            sentence and its squares, "{x} kertaa useammin" first (owner,
            2026-11-26; was under the squares, typical first). Each line opens
            its own room as it fades in, pushing the lines under it down, one
            line spacing apart (owner, 2026-11-26). */}
        <div className="tabular-nums leading-snug">
          <Reveal f={seg(p, 0.86, 0.95)}>
            <p className="pt-2">
              <Bolded text={m.own.first.replace("{x}", String(Math.round(per100(counts[0]) / typical)))} />
            </p>
          </Reveal>
          <Reveal f={seg(mid + 0.5 - pos, 0, 1.5)}>
            <p className="pt-2">
              <Bolded text={m.own.typical.replace("{n}", String(Math.round(typical)))} />
            </p>
          </Reveal>
        </div>
      </AvgRow>
    </figure>
  );
};

/* Its content at `f` (0 to 1) of its height and opacity, so it opens its
   own room as it appears and closes it again when scrolled back. */
const Reveal = ({ f, children }: { f: number; children: ReactNode }) => {
  const inner = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  useBrowserLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const measure = () => setH(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="overflow-hidden" style={{ height: h ? f * h : f ? undefined : 0, opacity: f }}>
      <div ref={inner}>{children}</div>
    </div>
  );
};

/* Text with its **…** spans in bold. */
const Bolded = ({ text }: { text: string }) => (
  <>{text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}</>
);

/* One ink square per mention in 100 answers (`v`), a fraction filling part
   of a square; the row fills left to right as the ink column slides, up to
   place 1's `max` (owner, 2026-11-19: the gap shows in the row's length;
   was 10 grey squares filled in ink). One sentence over it says the same,
   its number following the animation; no label, count or key (owner,
   2026-11-14). */
const AvgRow = ({ m, rank, v, max, children }: { m: M; rank: number; v: number; max: number; children?: ReactNode }) => {
  const n = Math.round(v);
  const fill: Record<string, string> = { "{rank}": String(rank), "{n}": String(n) };
  return (
    <div className="space-y-3 pt-4 sm:pt-6">
      {/* The body's size like all plain text (owner, 2026-11-16); the place
          and the count bold (owner, 2026-11-15). */}
      {/* The lines under it (`children`) follow at their own spacing. */}
      <div>
        <p className="tabular-nums leading-snug">
          {(n === 0 ? m.own.liveZero : n === 1 ? m.own.liveOne : m.own.live).split(/(\{rank\}|\{n\})/).map((part, i) => (part in fill ? <b key={i}>{fill[part]}</b> : part))}
        </p>
        {children}
      </div>
      {/* 24 px squares as before (owner, 2026-11-19); 12 px on phones so
          place 1's row fits 360 px screens. The row is as wide as place 1's
          ink, its last square cut to the fraction, so place 1's full row
          ends centred (owner, 2026-11-19). */}
      <div className="mx-page flex w-fit gap-[2px] [--sq:12px] sm:gap-[3px] sm:[--sq:24px]">
        {Array.from({ length: Math.ceil(max) }, (_, i) => (
          <span key={i} className="relative h-[var(--sq)]" style={{ width: `calc(var(--sq) * ${Math.min(1, max - i)})` }}>
            <span className="absolute inset-y-0 left-0 bg-ink" style={{ width: `${(Math.min(1, Math.max(0, v - i)) / Math.min(1, max - i)) * 100}%` }} />
          </span>
        ))}
      </div>
    </div>
  );
};

/* The threat over the long-tail curve, then our own measurement of one
   field, the election example, as its own section (owner, 2026-11-15). */
const Measured = ({ c }: { c: Copy }) => {
  const m = c.visibility.measured;
  // Two sections since 2026-11-15 (owner; the curve and the election box were
  // held as one piece): the curve held while it animates, then the election
  // example under its own big header, held while its ink column slides.
  return (
    <>
      <section data-track-section="long-tail">
        <Pinned length={STUDY.curve}>
          {(p) => (
            <>
              {/* The threat as the long-tail section's header (owner, 2026-11-13). */}
              <h2 className="type-h2">{c.visibility.summary}</h2>
              <div className="mt-8">
                <TailCurve m={m} p={Math.min(1, (p * STUDY.curve) / STUDY.curveAnim)} />
              </div>
            </>
          )}
        </Pinned>
      </section>

      {/* Close under the curve (owner, 2026-11-26; was SECTION_GAP): it rises
          under the still curve, then pushes it up and holds centred. */}
      <section data-track-section="election" className="mt-12 sm:mt-16">
        <Pinned length={STUDY.body}>
          {(p) => (
            <>
              {/* Its own header, the size of the others (owner, 2026-11-15;
                  was the title of a box that opened under the curve). */}
              <h2 className="type-h2">{m.study.title}</h2>
              <div className="mt-6 sm:mt-10">
                <StudyBody m={m} p={p} />
              </div>
            </>
          )}
        </Pinned>
      </section>
    </>
  );
};

/* The two held pieces' lengths in screen heights: the curve's hold, its
   timeline within it (done at TAIL_DONE of it) and the still part after it,
   while the election example rises under the curve (owner, 2026-11-26);
   and the election example's slide (StudyBody). */
const STUDY = {
  curve: 0.8,
  curveAnim: 0.7,
  body: 1.5,
} as const;

/* The questions behind `MEASURED.combined`, each asked in 2 wordings, so
   `PAGE_ANSWERS` answers per AI. The election example's "{n} kysymystä"
   (owner, 2026-11-15; 2026-11-19: "keep it simple"). */
const ASKED = 211;

/* The weekly example (owner, 2026-11-15: tie it to the election example):
   the rivals are places 1–3 of `MEASURED.combined` and "Sinä" place 24,
   each per 100 answers like the election example, rounded (owner,
   2026-11-26: "Näkyvyytesi 100 vastauksessa"; was out of 211).
   `questions`: per square, 0 = not named, n = named (its place among the
   names, no longer shown); the last row follows a "⋮". */
const per100 = (i: number) => Math.round((MEASURED.combined[i] / PAGE_ANSWERS) * 100);
const SAMPLE = {
  answers: 100,
  top: [per100(0), per100(1), per100(2)],
  you: { rank: 24, count: per100(23) },
  questions: [
    [0, 0, 0, 0],
    [1, 4, 2, 2],
    [0, 2, 0, 0],
  ],
};

/* What a measurement looks like, under the offer's three steps on the
   services page (owner, 2026-11-26; was on Home): held while its bars draw
   one by one, then the questions' named squares turn ink. Each bar is its
   count out of `SAMPLE.answers` (owner, 2026-11-13). */
const Sample = ({ c }: { c: Copy }) => {
  const s = c.visibility.sample;
  const rows = SAMPLE.top.length + 1;
  const Row = ({ rank, name, count, you, grow }: { rank: number; name: string; count: number; you?: boolean; grow: number }) => (
    <li className={`grid grid-cols-[2.2rem_minmax(0,7rem)_1fr_2.5rem] items-center gap-3 px-2 py-1 transition-colors duration-150 motion-reduce:transition-none ${you ? "font-strong" : ""} ${you && grow > 0 ? "bg-rule/50" : ""}`}>
      <span className="tabular-nums text-muted">{rank}.</span>
      <span className="truncate">{name}</span>
      <span className="h-2 bg-faint">
        <span className="block h-2 bg-ink" style={{ width: `${(count / SAMPLE.answers) * 100 * grow}%` }} />
      </span>
      <span className="text-right tabular-nums">{count}</span>
    </li>
  );
  const Dots = () => <li className="px-2 text-muted">⋮</li>;
  const hits = SAMPLE.questions.flat().filter(Boolean).length;
  return (
    <>
      {/* The weekly example as its own section like the election example,
          the whole report open before its animations start (owner,
          2026-11-15; was a box that rose under the steps and opened). */}
      <section data-track-section="weekly">
        <Pinned length={WEEKLY_HOLD}>
          {(p) => {
            // The bars, the topics' squares, then the instructions one by one.
            const p1 = seg(p, 0.1, 0.35);
            const p2 = seg(p, 0.4, 0.7);
            const p3 = seg(p, 0.75, 0.97);
            let k = 0;
            return (
              <>
              <h2 className="type-h2">{s.label}</h2>
              {/* A thin line on each side, so the body reads as a report
                  (owner, 2026-11-15). */}
              <div className="mt-8 border-x border-rule px-3 sm:mt-14 sm:px-6">
                <figure>
                  {/* Black caps (owner, 2026-11-15; was a grey line). */}
                  <Caps className="block !text-ink">{s.basis.replace("{n}", String(SAMPLE.answers))}</Caps>
                  <ol className="mt-4 text-left">
                    {SAMPLE.top.map((n, i) => (
                      <Row key={i} rank={i + 1} name={s.rivals[i]} count={n} grow={seg(p1, i / rows, (i + 1) / rows)} />
                    ))}
                    <Dots />
                    <Row rank={SAMPLE.you.rank} name={s.you} count={SAMPLE.you.count} you grow={seg(p1, (rows - 1) / rows, 1)} />
                    <Dots />
                  </ol>
                    <div className="pt-4 sm:pt-12">
                      {/* Black caps (owner, 2026-11-15; was a bold line). */}
                      <Caps className="block !text-ink">{s.ask}</Caps>
                      {/* Each sentence on its own line (owner, 2026-11-15). */}
                      <p className="mt-2 leading-snug text-muted">
                        {s.legend.split(/(?<=\.) /).map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                      <ul className="mt-4 space-y-2 text-left">
                        {SAMPLE.questions.map((qs, i) => {
                          const named = qs.some(Boolean);
                          // The first unnamed row gets "Ei mainintaa"; the
                          // other rows get no label ("Sinut mainittiin {n}.
                          // nimenä" dropped, owner 2026-11-26).
                          const first = !named && SAMPLE.questions.findIndex((q) => !q.some(Boolean)) === i;
                          const label = first ? { sq: 0, text: s.none, draw: seg(p2, 0, 0.2), words: seg(p2, 0.15, 0.3) } : null;
                          return (
                            <Fragment key={i}>
                              {/* "⋮" before the last row, "Aihe 100" (owner, 2026-11-15; 211 until 2026-11-26). */}
                              {i > 0 && i === SAMPLE.questions.length - 1 && <li className="text-muted">⋮</li>}
                              <li>
                                {/* Labels like the long tail's: plain black text over
                                    their square, a thin grey line dropping
                                    to touch it, no arrows (owner, 2026-11-15; plain text, 2026-11-16). */}
                                {label && (
                                  <div className="relative h-[2.25rem]">
                                    <span
                                      className="absolute bottom-[0.9rem] right-0 pl-2 leading-snug text-ink sm:right-auto sm:whitespace-nowrap"
                                      style={{ left: `calc(${label.sq} * (1.25rem + 3px) + 0.625rem - 0.5rem)`, opacity: label.words }}
                                    >
                                      {label.text}
                                    </span>
                                    <span
                                      className="absolute bottom-0 h-[0.75rem] w-px origin-top bg-line"
                                      style={{ left: `calc(${label.sq} * (1.25rem + 3px) + 0.625rem)`, transform: `scaleY(${label.draw})` }}
                                    />
                                  </div>
                                )}
                                {/* The squares and the topic on one row (owner, 2026-11-15);
                                    the squares carry no numbers (owner, 2026-11-26). */}
                                <div className="flex items-center gap-[3px]">
                                  {qs.map((h, j) => {
                                    const ink = h > 0 && p2 >= 0.3 + (++k / hits) * 0.6;
                                    return (
                                      <span
                                        key={j}
                                        className={`h-5 w-5 transition-colors duration-150 motion-reduce:transition-none ${ink ? "bg-ink" : "bg-faint"}`}
                                      />
                                    );
                                  })}
                                  <span className="ml-3">{s.questions[i]}</span>
                                  <span className="ml-auto tabular-nums">
                                    {qs.filter(Boolean).length}/{qs.length}
                                  </span>
                                </div>
                              </li>
                            </Fragment>
                          );
                        })}
                      </ul>
                    </div>
                    {/* The instructions as the report's third part, after
                        the measures (owner, 2026-11-26, picked "A" on a
                        throwaway switch; was a list under the report),
                        then a grey note on who can carry them out. */}
                    <div className="pt-8 sm:pt-12">
                      <Caps className="block leading-relaxed !text-ink">{s.guide.lead}</Caps>
                      <ol className="mt-4 space-y-2 text-left">
                        {s.guide.items.map((it, i) => (
                          <li key={it} className="flex items-baseline gap-3" style={{ opacity: seg(p3, i / 5, (i + 1.5) / 5) }}>
                            <span className="w-6 shrink-0 tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                            <span>{it}</span>
                          </li>
                        ))}
                      </ol>
                      <p className="mt-4 leading-snug text-muted" style={{ opacity: seg(p3, 0.8, 1) }}>{s.guide.note}</p>
                    </div>
                </figure>
              </div>
              </>
            );
          }}
        </Pinned>
        {/* What comes with the report, before the button (owner,
            2026-11-17), as far from the report as the button was (owner,
            2026-11-16). */}
        {/* The do-it-for-you line before the button, as on the elections
            page (owner, 2026-11-26). */}
        <p className="mt-12 max-w-[34rem] leading-snug sm:mt-20"><KeepPct text={s.guide.doForYou} /></p>
        {/* The free conversation again once the reader has seen the
            prices and the report (owner, 2026-11-15). */}
        <BookButton offer={c.visibility} place="weekly" />
      </section>
    </>
  );
};

/* The offer's steps, held while their label fills: the main page's priced
   steps, or the elections page's own `lead`, `label` and `steps` with
   `below` (its price, the do-it-for-you line and the button) under the
   held piece. */
const OfferSection = ({ c, lead, label, steps, below }: { c: Copy; lead?: string; label?: string; steps?: { title: string; body: string; price?: string }[]; below?: ReactNode }) => {
  const s = c.visibility.sample;
  return (
    <section id={SERVICES_ID} data-track-section="offer" className={SECTION_GAP}>
      <Pinned length={OFFER_HOLD}>
        {(p) => (
          <>
            <h2 className="type-h2">{lead ?? s.weekly.lead}</h2>
            {/* The label turns black from right to left while the steps
                hold (owner, 2026-11-15). */}
            <div className="mt-4 mb-4 sm:mt-14 sm:mb-5">
              <FillCaps f={seg(p, OFFER_FILL[0], OFFER_FILL[1])}>{label ?? s.weekly.label}</FillCaps>
            </div>
            <B3Steps items={steps ?? s.weekly.steps} />
          </>
        )}
      </Pinned>
      {below}
    </section>
  );
};

/* The weekly example's hold in screen heights: its bars draw, then its
   squares and labels, then the instructions (1.6 since they joined the
   report, 2026-11-26; was 1.2). */
const WEEKLY_HOLD = 1.6;

/* The next step's hold in screen heights while its header fills black
   (owner, 2026-11-16; the label filled before, now it is black at once). */
const NEXT_HOLD = 0.7;

/* The offer's hold in screen heights, the long tail's length. */
const OFFER_HOLD = 0.7;
/* When the offer's label fills (was 0.1–0.85; later, 2026-11-16). */
const OFFER_FILL = [0.35, 0.9] as const;

/* A grey caps label whose ink fills in from its right end to its left as
   `f` runs 0 to 1. */
/* A header that starts grey and turns black from its right end to its
   left as `f` runs 0 to 1, like FillCaps (owner, 2026-11-16). */
const FillH2 = ({ f, children }: { f: number; children: ReactNode }) => {
  const mounted = useMounted();
  return (
    <h2 className="relative type-h2">
      <span className="text-muted">{children}</span>
      {mounted && (
        <span aria-hidden className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${(1 - f) * 100}%)` }}>
          {children}
        </span>
      )}
    </h2>
  );
};

const FillCaps = ({ f, children }: { f: number; children: ReactNode }) => {
  const mounted = useMounted();
  return (
    <span className="relative inline-block">
      <Caps>{children}</Caps>
      {mounted && (
        <span aria-hidden className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${(1 - f) * 100}%)` }}>
          <Caps className="!text-ink">{children}</Caps>
        </span>
      )}
    </span>
  );
};

/* The free conversation's button under the next step's topics; the dark
   offer block, its question and urgency line, the phone link and the free
   industry review's price row were dropped from the home page (owner,
   2026-11-14). */
const BookButton = ({ offer, place }: { offer: Pick<OfferCopy, "request">; place: string }) => (
  <div className="mt-6 sm:mt-12">
    <a href={BOOKING} target="_blank" rel="noopener noreferrer" data-track="book-call" data-track-place={place} className="btn-primary">
      {offer.request?.label}&nbsp;→
    </a>
  </div>
);

/* The AI-visibility service on the home page, under the first screen: it
   replaced Palvelut, Muut palvelut and the separate service page (owner,
   2026-11-13). One short line per block and wide gaps (owner, 2026-11-12). */
const VisibilitySection = ({ c }: { c: Copy }) => {
  const v = c.visibility;
  return (
    <Band id="palvelut" className="pb-24 sm:pb-32">
      {/* Text centred like the first screen (owner, 2026-11-13). */}
      <div className="mx-page w-column align-page">
      <Measured c={c} />

      <section data-track-section="next-step" className={SECTION_GAP}>
        {/* The header, then the first call's three topics under a quiet
            label spaced like the first screen's "Referenssit": 3.5 rem
            above, 1.25 rem below (owner, 2026-11-14; the label "Seuraava
            askel" and the body line were dropped). Held like the two
            sections above while the label turns black from right to left
            (owner, 2026-11-15). */}
        <Pinned length={NEXT_HOLD}>
          {(p) => (
            <>
              <FillH2 f={seg(p, 0.1, 0.85)}>{v.next.lead}</FillH2>
              <div className="mt-4 mb-5 sm:mt-14">
                {/* Black, no fill (owner, 2026-11-16). */}
                <Caps className="!text-ink">{v.next.body}</Caps>
              </div>
              <B3Steps items={v.next.steps} />
              <BookButton offer={v} place="next-step" />
            </>
          )}
        </Pinned>
      </section>

      </div>
    </Band>
  );
};

/* The Eduskuntavaalit 2027 page (ticket 21; the owner's words or approved
   by the owner, 2026-11-25): the first screen with the deadline over the
   question and the owner's answer under it, the most contested theme with
   how many each AI left out, the main page's election example as it is, the candidates'
   offer, independence, then Yhteystiedot. Laid out like Home's sales
   section. */
const B3Elections = ({ c, lang }: { c: Copy; lang: Lang }) => {
  // The first article, on the measurement this page shows (ticket 23).
  const electionsArticle = ARTICLES.find((a) => a.id === "message");
  // Opened from the main page's link, start at the top at once: the page's
  // smooth scrolling would pass every section on the way up, and the visit
  // counter would count them all as read.
  useBrowserLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, []);
  const e = c.elections;
  const m = c.visibility.measured;
  const h2 = "type-h2";
  return (
    <>
      <div className="flex min-h-[calc(100svh-9rem)] flex-col justify-center py-16">
        <section data-track-section="first-screen" className="align-page">
          {/* The deadline first, for urgency (owner, 2026-11-25). */}
          {/* Two lines on phones, one line split by a dot on wide screens
              (review, 2026-11-25). */}
          <Caps className="block leading-relaxed !text-ink">
            {e.urgency.split(" · ").map((part, i) => (
              <span key={part}>
                {i > 0 && <span className="hidden sm:inline"> · </span>}
                <span className="block sm:inline">{part}</span>
              </span>
            ))}
          </Caps>
          <h1 className="mx-page mt-4 max-w-[44rem] type-h1-long">{e.title}</h1>
          <p className="mx-page mt-5 max-w-[34rem] text-lead leading-snug">{e.answer}</p>
          <a href={BOOKING} target="_blank" rel="noopener noreferrer" data-track="book-call" data-track-place="first-screen" className="btn-primary mt-6">
            {c.visibility.request?.label}&nbsp;→
          </a>
          {/* The name beside the topic as a quiet byline (owner, 2026-11-25;
              the company in place of the header's role, review 2026-11-25). */}
          <p className="mt-4 text-small text-muted">Josua Kiviranta · Sassosa Consulting · {e.topic}</p>
          {/* The article under the header (owner, ticket 23: "links under the
              page header with good naming"). */}
          {electionsArticle?.text[lang] && (
            <Link href={{ pathname: "/articles/[slug]", query: { slug: electionsArticle.text[lang]!.slug } }} as={`${pageSlug(lang, "/articles")}/${electionsArticle.text[lang]!.slug}`} locale={lang}>
              <a data-track="article" data-track-place="elections" className="mt-6 inline-block text-small underline underline-offset-4 hover:text-muted">
                {e.articleLink}&nbsp;→
              </a>
            </Link>
          )}
        </section>
      </div>

      <Band className="pb-24 sm:pb-32">
        <div className="mx-page w-column align-page">
          <section data-track-section="question">
            <h2 className={h2}>{e.question.title}</h2>
            {/* The theme and how many each AI left out, the counts as big
                figures out of the theme's candidates; no grey text (owner,
                2026-11-25, picked from three styles). The questions' wording
                stays unshown (owner, 2026-11-25). */}
            <p className="mt-8 leading-snug sm:mt-10">{e.question.theme}</p>
            <p className="mt-3 leading-snug">{e.question.asked}</p>
            <Caps className="mt-10 block !text-ink">{e.question.missedLead}</Caps>
            <div className="mt-4 grid grid-cols-2 gap-6 sm:gap-12">
              {e.question.missed.map((r) => (
                <div key={r.ai}>
                  <p className="type-display leading-none tabular-nums">
                    <span className="text-figure">{r.n}</span>
                    <span className="text-[1.25em]"> / {e.question.of}</span>
                  </p>
                  <p className="mt-2 leading-snug"><b>{r.ai}</b> {r.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* The main page's election example as it is (owner, 2026-11-25). */}
          <section data-track-section="election" className={SECTION_GAP}>
            <Pinned length={STUDY.body}>
              {(p) => (
                <>
                  <h2 className={h2}>{e.measured.title}</h2>
                  <div className="mt-6 sm:mt-10">
                    <StudyBody m={m} p={p} />
                  </div>
                </>
              )}
            </Pinned>
          </section>

          <OfferSection
            c={c}
            lead={e.offer.lead}
            label={e.offer.label}
            steps={e.offer.steps}
            // Only the header, label and steps are held, so the held piece
            // fits the screen (review, 2026-11-25).
            below={
              <>
                <p className="mt-6 tabular-nums font-strong sm:mt-8">{e.offer.price}</p>
                <p className="mx-page mt-4 max-w-[34rem] leading-snug"><KeepPct text={e.offer.extra} /></p>
                <BookButton offer={c.visibility} place="offer" />
              </>
            }
          />

          {/* Closer to the offer, with a quiet label (review, 2026-11-25). */}
          <section data-track-section="independence" className="mt-[6rem] sm:mt-[8rem]">
            <Caps className="mb-4 block">{e.independenceLabel}</Caps>
            <ul className="space-y-2 type-h3 leading-snug">
              {e.independence.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        </div>
      </Band>

      <Band className="!pb-0">
        <ContactCentred c={c} />
      </Band>
    </>
  );
};

/* Services and prices (owner, 2026-11-26; was the offer and the weekly
   example on Home): the offer as a still first screen, its header the
   page's h1 and its caps label black at once; then the weekly example,
   held while it animates, the weekly instructions and the button; then
   Yhteystiedot. */
const B3Services = ({ c }: { c: Copy }) => {
  // Opened from the nav, start at the top at once (as B3Elections).
  useBrowserLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, []);
  const w = c.visibility.sample.weekly;
  return (
    <>
      <div className="flex min-h-[calc(100svh-9rem)] flex-col justify-center py-16">
        <section id={SERVICES_ID} data-track-section="first-screen" className="mx-page w-column align-page">
          <h1 className="type-h1-long">{w.lead}</h1>
          <div className="mt-6 mb-4 sm:mt-14 sm:mb-5">
            <Caps className="!text-ink">{w.label}</Caps>
          </div>
          <B3Steps items={w.steps} />
        </section>
      </div>

      <Band className="pb-24 sm:pb-32">
        <div className="mx-page w-column align-page">
          <Sample c={c} />
        </div>
      </Band>

      <Band className="!pb-0">
        <ContactCentred c={c} />
      </Band>
    </>
  );
};

/* A date as the language writes it (26.11.2026, 26 November 2026). */
const showDate = (lang: Lang, iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString({ en: "en-GB", fi: "fi-FI", it: "it-IT" }[lang], { day: "numeric", month: lang === "fi" ? "numeric" : "long", year: "numeric", timeZone: "UTC" });

const DEV = process.env.NODE_ENV !== "production";

/* On localhost only: an article whose text the owner has not approved yet,
   with the switch to write on the page itself and the last save. */
const DraftNote = ({ article, edit, status }: { article: Article; edit: boolean; status: string }) =>
  article.draft && DEV ? (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border border-dashed border-rule px-4 py-3 text-small text-muted">
      <span>{edit ? "Kirjoitustila: kirjoita suoraan otsikkoon, ingressiin, väliotsikoihin ja kappaleisiin. Enter aloittaa uuden kappaleen. Tallentuu itsestään." : "Luonnos, vain localhostissa: teksti odottaa omistajan sanoja."}</span>
      <span className="flex gap-4">
        {status && <span>{status}</span>}
        <a className="underline underline-offset-2 hover:text-ink" href={edit ? "?" : "?edit=1"}>{edit ? "Valmis" : "Kirjoita sivulla →"}</a>
      </span>
    </div>
  ) : null;

/* The owner's draft of an article, written on the page on localhost
   (?edit=1) and saved by pages/api/draft.ts to the dev server's
   ARTICLE_DRAFTS folder. Every field with `data-f` is read back as plain
   text; a line break starts a new paragraph. */
const useArticleDraft = (article: Article, lang: Lang) => {
  const router = useRouter();
  const edit = DEV && router.query.edit === "1";
  const [text, setText] = useState<ArticleText>(article.text[lang]!);
  // Bumped to redraw the editable fields from `text` (after loading the
  // saved draft or adding a section); typing itself never redraws them.
  const [gen, setGen] = useState(0);
  const [status, setStatus] = useState("");
  const [descLength, setDescLength] = useState(text.description.length);
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const url = `/api/draft?id=${article.id}&lang=${lang}`;
  useEffect(() => {
    if (!DEV || !article.draft) return;
    fetch(url)
      .then((r) => (r.status === 200 ? r.json() : null))
      .then((d) => {
        if (!d) return;
        setText((t) => ({ ...t, title: d.title, description: d.description, lead: d.lead, sections: d.sections }));
        setDescLength(String(d.description).length);
        setGen((g) => g + 1);
      })
      .catch(() => setStatus("Luonnosta ei voitu lukea"));
  }, [url]); // eslint-disable-line react-hooks/exhaustive-deps
  const read = (): ArticleText => {
    const field = (k: string) => (ref.current?.querySelector<HTMLElement>(`[data-f="${k}"]`)?.innerText ?? "").trim();
    return {
      ...text,
      title: field("title"),
      description: field("description"),
      lead: field("lead"),
      sections: text.sections
        .map((_, i) => ({ heading: field(`h${i}`), text: bodyText(ref.current?.querySelector<HTMLElement>(`[data-f="b${i}"]`)) }))
        .filter((x) => x.heading || x.text),
    };
  };
  const save = async (t: ArticleText) => {
    setStatus("Tallennetaan…");
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) }).catch(() => null);
    setStatus(r?.ok ? `Tallennettu ${new Date().toLocaleTimeString("fi-FI", { hour: "2-digit", minute: "2-digit" })}` : "Tallennus epäonnistui");
  };
  const changed = () => {
    setDescLength(read().description.length);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => save(read()), 800);
  };
  const addSection = () => {
    const t = read();
    const next = { ...t, sections: [...t.sections, { heading: "Uusi väliotsikko", text: "Kirjoita tähän." }] };
    setText(next);
    setGen((g) => g + 1);
    save(next);
  };
  // The props that make an element an editable field `k` in writing mode.
  const field = (k: string) =>
    edit ? { "data-f": k, contentEditable: true, suppressContentEditableWarning: true, onInput: changed, spellCheck: true } : {};
  return { edit, text, gen, status, descLength, ref, field, addSection };
};

/* An article section's text: paragraphs split by a blank line. A
   paragraph "[graafi]" is the theme figure, paragraphs opening "1. " make
   one numbered list, and "[label](https://…)" is a source link (owner,
   2026-11-29). */
const LINK = /(\()?\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)(\))?/g;
const LIST_ITEM = /^\d+\.\s+/;
type Block = { kind: "p"; text: string } | { kind: "list"; items: string[] } | { kind: "figure" };
const blocks = (text: string): Block[] =>
  text.split("\n\n").reduce<Block[]>((out, para) => {
    const last = out[out.length - 1];
    if (para.trim() === "[graafi]") out.push({ kind: "figure" });
    else if (LIST_ITEM.test(para) && last?.kind === "list") last.items.push(para.replace(LIST_ITEM, ""));
    else if (LIST_ITEM.test(para)) out.push({ kind: "list", items: [para.replace(LIST_ITEM, "")] });
    else out.push({ kind: "p", text: para });
    return out;
  }, []);

// A paragraph with its source links.
// A label as the visit counter's word: "OpenAI, marraskuu 2026" →
// "openai-marraskuu-2026" (pages/api/hit.ts keeps [a-z0-9-], 40 at most).
const trackWord = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40).replace(/-$/, "");

const Inline = ({ text }: { text: string }) => {
  const parts: ReactNode[] = [];
  let at = 0;
  for (const m of Array.from(text.matchAll(LINK))) {
    parts.push(text.slice(at, m.index));
    const link = <a href={m[3]} target="_blank" rel="noopener noreferrer" data-track="source" data-track-place={trackWord(m[2])} className="doc-link">{m[2]}</a>;
    // A source in brackets is grey, as the opening block's sources (owner,
    // 2026-11-29).
    parts.push(<span key={m.index} className={m[1] && m[4] ? "text-muted" : undefined}>{m[1]}{link}{m[4]}</span>);
    at = m.index! + m[0].length;
  }
  parts.push(text.slice(at));
  return <>{parts}</>;
};

/* Writing mode's reverse of `blocks`: the edited section back to its text,
   so links, the figure and the list survive a save. */
const bodyText = (el: HTMLElement | null | undefined): string => {
  if (!el) return "";
  const lines: string[] = [];
  let line = "";
  const flush = () => {
    if (line.trim()) lines.push(line.trim());
    line = "";
  };
  const walk = (n: Node) => {
    if (n.nodeType === Node.TEXT_NODE) {
      line += n.textContent;
      return;
    }
    if (!(n instanceof HTMLElement) || n.dataset.skip !== undefined) return;
    if (n.dataset.embed) {
      flush();
      lines.push(`[${n.dataset.embed}]`);
      return;
    }
    if (n.tagName === "BR") return flush();
    if (n.tagName === "A") {
      line += `[${n.textContent}](${n.getAttribute("href")})`;
      return;
    }
    const block = /^(P|DIV|LI|OL|UL|FIGURE)$/.test(n.tagName);
    if (block) flush();
    if (n.tagName === "LI") line += `${Array.from(n.parentElement!.children).filter((x) => x.tagName === "LI").indexOf(n) + 1}. `;
    n.childNodes.forEach(walk);
    if (block) flush();
  };
  el.childNodes.forEach(walk);
  flush();
  return lines.join("\n\n");
};

/* How many of the 10 yrittäjyys answers named each of the 39 candidates,
   most named first (the 2026-11-18 Helsinki Round: 5 questions × 2
   wordings per AI; counted 2026-11-29, reproduces 15 and 10). */
const THEME_TAIL: Record<string, number[]> = {
  Claude: [8, 6, 6, 6, 6, 6, 5, 3, 2, 2, 1, 1, 1, 1, 1, ...Array(24).fill(0)],
  ChatGPT: [8, 2, 2, 1, 1, 1, 1, 1, 1, 1, ...Array(29).fill(0)],
};

/* The theme figure: the elections page's big figures, counted as the
   candidates each AI named, each over its own long tail on one shared
   scale with the top column's value and the count never named; stacked
   on phones (owner, 2026-11-29, from the Fable review). */
const NamedFigures = ({ c, edit }: { c: Copy; edit: boolean }) => {
  const q = c.elections.question;
  return (
    <figure data-embed="graafi" contentEditable={edit ? false : undefined} className="!my-10">
      <Caps className="block !text-ink">{q.missedLead}</Caps>
      <div className="mt-4 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12">
        {/* ChatGPT first in the article (owner, 2026-11-29); the elections
            page keeps Claude first. */}
        {[...q.missed].reverse().map((r) => (
          <div key={r.ai}>
            <p className="type-display leading-none tabular-nums">
              <span className="text-figure">{q.of - r.n}</span>
              <span className="text-[1.25em]">{"\u00a0/\u00a0"}{q.of}</span>
            </p>
            <p className="mt-2 leading-snug"><b>{r.ai}</b> {c.articles.named}</p>
            {THEME_TAIL[r.ai] && (
              <div className="mt-6">
                <Spread counts={THEME_TAIL[r.ai]} className="h-[72px] sm:h-20" shade={(i) => (THEME_TAIL[r.ai][i] > 0 ? "fill-ink" : "fill-faint")} />
                <p className="mt-1 border-t border-faint pt-2 text-small text-muted">{c.articles.tail}</p>
                <p className="mt-1 text-small text-muted">{c.articles.none.replace("{n}", String(r.n))}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </figure>
  );
};

// A section's paragraphs, list and figure.
const ArticleBody = ({ c, text, edit }: { c: Copy; text: string; edit: boolean }) => (
  <>
    {blocks(text).map((b, j) =>
      b.kind === "figure" ? (
        <NamedFigures key={j} c={c} edit={edit} />
      ) : b.kind === "list" ? (
        // Grey 01–07, tight rows close to the line that leads in (owner,
        // 2026-11-29, from the Fable review).
        <ol key={j} className="!mt-4 !mb-8">
          {b.items.map((item, k) => (
            <li key={k} className="flex gap-4 py-1.5 sm:gap-6">
              <span data-skip contentEditable={edit ? false : undefined} className="w-6 shrink-0 text-muted tabular-nums">{String(k + 1).padStart(2, "0")}</span>
              <span><Inline text={item} /></span>
            </li>
          ))}
        </ol>
      ) : (
        <p key={j}><Inline text={b.text} /></p>
      ),
    )}
  </>
);

/* How voters used AI in the autumn 2026 elections abroad (owner,
   2026-11-28): a ruled block with a black caps label, big figures each
   over its line and its source, and the line on Finland (its source link
   dropped by the owner, 2026-11-28). Israel's figure was dropped: no
   reliable source (owner, 2026-11-29). Meant to recur on
   the site's pages; the words are `aiUse`. */
export const AiUseFacts = ({ c }: { c: Copy }) => {
  const a = c.aiUse;
  const Source = ({ s }: { s: { label: string; href: string } }) => (
    <a href={s.href} target="_blank" rel="noopener noreferrer" data-track="source" data-track-place={trackWord(s.label)} className="doc-link text-small text-muted">{s.label}</a>
  );
  return (
    <aside data-track-section="ai-use" className="border-y border-rule py-8 sm:py-10">
      <Caps className="block !text-ink">{a.label}</Caps>
      <div className="mt-6 grid gap-8 sm:grid-cols-2 sm:gap-12">
        {a.figures.map((f) => (
          <div key={f.n} className="flex flex-col">
            <p className="type-display leading-none tabular-nums text-figure">{f.n}</p>
            <p className="mt-3 leading-snug">{f.text}</p>
            {/* Sources on one line across the figures. */}
            <p className="mt-auto pt-2"><Source s={f.source} /></p>
          </div>
        ))}
      </div>
      <p className="mt-8 leading-snug">{a.closing}</p>
    </aside>
  );
};

/* The articles hub (/fi/artikkelit, /articles, /it/articoli; ticket 26):
   the heading and one line, then each article's title, its lead and its
   date, newest first. Articles not yet in this language follow, labelled
   with their language. */
const B3Articles = ({ c, lang }: { c: Copy; lang: Lang }) => {
  const a = c.articles;
  const newest = [...ARTICLES].sort((x, y) => y.published.localeCompare(x.published));
  const own = newest.filter((x) => x.text[lang]);
  const finnish = newest.filter((x) => !x.text[lang] && x.text.fi);
  const Item = ({ article, l }: { article: Article; l: Lang }) => {
    const t = article.text[l]!;
    return (
      <li className="py-8">
        {l !== lang && <Caps className="mb-2 block">{a.inFinnish}</Caps>}
        <Link href={{ pathname: "/articles/[slug]", query: { slug: t.slug } }} as={`${pageSlug(l, "/articles")}/${t.slug}`} locale={l}>
          <a data-track="article" data-track-place={article.id} className="type-sub hover:underline hover:underline-offset-4" lang={l}>
            {t.title}
          </a>
        </Link>
        <p className="mt-3 text-muted" lang={l}>{t.lead}</p>
        <p className="mt-3 text-small text-muted">
          {a.published} <time dateTime={article.published}>{showDate(lang, article.published)}</time>
        </p>
      </li>
    );
  };
  return (
    <section data-track-section="first-screen" className="mx-page w-column align-page pt-12 pb-24 sm:pt-20 sm:pb-32">
      <h1 className="type-h1-long">{a.title}</h1>
      <p className="mt-6 text-lead">{a.lead}</p>
      <ul className="mt-12 divide-y divide-rule border-y border-rule sm:mt-16">
        {own.map((x) => <Item key={x.id} article={x} l={lang} />)}
        {finnish.map((x) => <Item key={x.id} article={x} l="fi" />)}
      </ul>
    </section>
  );
};

/* One article (/fi/artikkelit/<frame words>; ticket 26): back to the hub,
   the title, the byline with the date, the lead, the AI-use block, the
   sections; then Yhteystiedot. Informative, no booking button: the sales
   pages carry the offer, and Finnish Candidates dislike a hard sell (owner,
   2026-11-28). Sections 80 / 96 px apart under bigger headings, so the
   text reads less dense (owner, 2026-11-29). */
const B3Article =({ c, lang, article }: { c: Copy; lang: Lang; article: Article }) => {
  useBrowserLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [article.id]);
  const { edit, text: t, gen, status, descLength, ref, field, addSection } = useArticleDraft(article, lang);
  const editing = edit ? "min-h-[1.5em] rounded-sm outline-none ring-1 ring-rule focus:ring-ink" : "";
  return (
    <>
      <article ref={ref} key={gen} data-track-section="article" className="mx-page w-column align-page pt-12 pb-24 sm:pt-20 sm:pb-32">
        <DraftNote article={article} edit={edit} status={status} />
        {edit && (
          <div className="mb-8 text-small text-muted">
            <Caps className="mb-2 block">Hakukuvaus · {descLength} / 160 merkkiä</Caps>
            <p {...field("description")} className={`${editing} ${descLength > 160 ? "text-ink" : ""}`}>{t.description}</p>
          </div>
        )}
        <Link href="/articles" as={pageSlug(lang, "/articles")} scroll={false}>
          <a data-track="articles-page" data-track-place="article" className="text-small text-muted hover:text-ink">← {c.navArticlesPage}</a>
        </Link>
        <h1 {...field("title")} className={`mt-6 type-title ${editing}`}>{t.title}</h1>
        <p className="mt-5 text-small text-muted">
          Josua Kiviranta · {c.articles.published} <time dateTime={article.published}>{showDate(lang, article.published)}</time>
        </p>
        {/* The lead right under the title, the AI-use block after it
            (owner, 2026-11-29). */}
        <p {...field("lead")} className={`mt-10 text-lead ${editing}`}>{t.lead}</p>
        <div className="mt-10">
          <AiUseFacts c={c} />
        </div>
        {t.sections.map((s, i) => (
          <Fragment key={i}>
            <h2 {...field(`h${i}`)} data-track-section={`article-${i + 1}`} className={`mt-20 mb-4 type-article-h2 sm:mt-24 ${editing}`}>{s.heading}</h2>
            <div {...field(`b${i}`)} className={`space-y-4 leading-relaxed ${editing}`}>
              <ArticleBody c={c} text={s.text} edit={edit} />
            </div>
          </Fragment>
        ))}
        {/* The article closes with a rule and the way back (Fable review). */}
        <div data-track-section="article-end" className="mt-12 border-t border-rule pt-6">
          <Link href="/articles" as={pageSlug(lang, "/articles")} scroll={false}>
            <a data-track="articles-page" data-track-place="article-end" className="text-small text-muted hover:text-ink">← {c.navArticlesPage}</a>
          </Link>
        </div>
        {edit && (
          <button onClick={addSection} className="mt-8 text-small text-muted underline underline-offset-2 hover:text-ink">
            + Uusi väliotsikko ja kappale (tyhjennä molemmat poistaaksesi osion)
          </button>
        )}
      </article>

      <Band className="!pb-0">
        {/* No portrait under an article (Fable review). */}
        <ContactCentred c={c} photo={false} />
      </Band>
    </>
  );
};

const B3Case = ({ c }: { c: Copy }) => {
  const cs = c.caseStudy;
  const client = c.clients.find((cl) => cl.findings);
  // The service this case proves leads the line above the title (owner, 2026-11-11).
  const service = c.moreServices.find((s) => s.case);
  return (
    <article className="max-w-[40rem] pt-12 pb-8">
      {client && (
        <p className="text-muted">
          {service && <>{service.title} · </>}
          {client.name} · <span className="tabular-nums">{client.year}</span>
        </p>
      )}
      <h1 className="mt-2 type-h2">{cs.title}</h1>
      {cs.summary && <p className="mt-4 text-lead leading-snug text-muted">{cs.summary}</p>}

      <PageH2>{cs.situation.heading}</PageH2>
      {cs.situation.text ? <Prose text={cs.situation.text} /> : <Pending label={cs.pendingLabel} text={cs.situation.pending} />}

      <PageH2>{cs.solution.heading}</PageH2>
      {cs.solution.text ? <Prose text={cs.solution.text} /> : <Pending label={cs.pendingLabel} text={cs.solution.pending ?? ""} />}

      <PageH2>{cs.changed.heading}</PageH2>
      {cs.changed.text ? <Prose text={cs.changed.text} /> : <Pending label={cs.pendingLabel} text={cs.changed.pending} />}

      <PageH2>{cs.quote.heading}</PageH2>
      <Pending label={cs.pendingLabel} text={cs.quote.pending} />

      <Offer c={c} offer={cs} />
    </article>
  );
};

const VariantB3 = ({ c, lang, route, article }: { c: Copy; lang: Lang; route?: Route; article?: Article }) => {
  const { page, go } = usePage(route);
  return (
    <main className="mx-auto w-full w-frame px-5 pb-32 sm:px-8">
      <B3Header c={c} lang={lang} page={page} go={go} article={article} />
      {page === "home" && <B3Home c={c} go={go} />}
      {page === "background" && <B3Background c={c} />}
      {page === "case" && <B3Case c={c} />}
      {page === "privacy" && <B3Privacy c={c} />}
      {page === "elections" && <B3Elections c={c} lang={lang} />}
      {page === "services" && <B3Services c={c} />}
      {page === "articles" && <B3Articles c={c} lang={lang} />}
      {/* Keyed so the language switch and the next article start from their
          own text: the article's text is held in state. */}
      {page === "article" && article && <B3Article key={`${article.id}-${lang}`} c={c} lang={lang} article={article} />}
      <Footer c={c} places close={page === "home" || page === "elections" || page === "services" || page === "article"} />
    </main>
  );
};

export const HomepageVariant = ({ variant, lang, route, article }: { variant: string; lang: Lang; route?: Route; article?: Article }) => {
  const c = COPY[lang];
  return variant === "B3" ? <VariantB3 c={c} lang={lang} route={route} article={article} /> : null;
};
