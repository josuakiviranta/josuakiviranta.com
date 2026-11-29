import type { Lang } from "./prototype/homepageCopy";

/* The articles under the hub /fi/artikkelit, /articles, /it/articoli
   (ticket 26, owner 2026-11-26). Each article is written in Finnish first;
   a language without `text` has no address for the article. Every page
   follows the page-writing rules: the title opens with the frame words,
   the lead joins the name, the topic and the claim, each figure carries its
   source and date. */

export type ArticleSection = { heading: string; text: string };

export type ArticleText = {
  // The address under the hub, in this language's frame words.
  slug: string;
  title: string;
  // Search results and AI search summaries: the name first, at most 160
  // characters.
  description: string;
  // The first sentence: the name, the topic and the claim (rule 2).
  lead: string;
  sections: ArticleSection[];
};

export type Article = {
  id: string;
  // ISO dates, shown on the page and in the structured data.
  published: string;
  modified: string;
  // Shown as a draft on localhost only, until the owner approves the text.
  draft?: boolean;
  text: Partial<Record<Lang, ArticleText>>;
};

export const ARTICLES: Article[] = [
  {
    id: "message",
    published: "2026-11-26",
    modified: "2026-11-26",
    draft: true,
    text: {
      // Working draft from the owner's own lines (ticket 23, "What
      // Candidates believe" 1) and the elections page's approved figures;
      // the owner rewrites it on localhost.
      fi: {
        slug: "ehdokkaan-viesti-tekoalyn-vastauksissa",
        title: "Ehdokkaan viesti tekoälyn vastauksissa: löytääkö äänestäjä sinut eduskuntavaaleissa 2027?",
        description: "Josua Kiviranta: moni eduskuntavaalien 2027 ehdokas ajaa teemaa, jossa tekoäly ei mainitse häntä kertaakaan. Viesti ei tavoita äänestäjää.",
        lead: "Josua Kiviranta mittasi marraskuussa 2026, mainitsevatko ChatGPT ja Claude Helsingin vaalipiirin ehdokkaat heidän omassa teemassaan: suurinta osaa ei mainittu kertaakaan.",
        sections: [
          {
            heading: "Jos ihmiset vain tietäisivät viestini",
            text: "Moni ehdokas ajattelee, että jos äänestäjät vain tietäisivät hänen viestinsä, he äänestäisivät häntä. Viesti voi olla hyvä. Ongelma on, ettei äänestäjä löydä sitä.",
          },
          {
            heading: "Äänestäjä kysyy tekoälyltä",
            text: "Kun äänestäjä kysyy tekoälyltä, kuka ehdokas ajaa hänelle tärkeää asiaa, tekoäly vastaa nimillä. Se mainitsee muutaman ehdokkaan ja jättää muut pois.",
          },
          {
            heading: "Mitattu: yrittäjyys Helsingin vaalipiirissä",
            text: "Yrittäjyys on Helsingin ehdokkaiden yleisin teema: 39 ehdokasta nostaa sen esiin sivuillaan. Tekoälyltä kysyttiin 20 kysymystä yrittäjyyttä ajavista ehdokkaista, kukin kahdella eri tavalla. Näistä 39 ehdokkaasta Claude ei maininnut kertaakaan 24:ää ja ChatGPT 29:ää (Helsingin vaalipiiri, marraskuu 2026).",
          },
          {
            heading: "Hyvä viesti ei yksin riitä",
            text: "Viesti tavoittaa äänestäjän vain, jos tekoäly yhdistää sen sinuun. Mittaan, mainitseeko tekoäly sinut omissa teemoissasi ja keitä se mainitsee sinun sijastasi.",
          },
        ],
      },
    },
  },
];

/* The article whose address in `lang` ends in `slug`. */
export const articleBySlug = (lang: Lang, slug: string) => ARTICLES.find((a) => a.text[lang]?.slug === slug);
