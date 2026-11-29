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
      // The owner's text, written on the page in writing mode (ticket 26,
      // sessions 24–25) and edited after the Fable 5.1 review (owner,
      // 2026-11-29); kept in step with the map's drafts/message-fi.json.
      fi: {
        "slug": "ehdokkaan-nakyvyys-tekoalyn-vastauksissa",
        "title": "Eduskuntavaalit 2027: ehdokkaan näkyvyys tekoälyn vastauksissa",
        "description": "Josua Kiviranta: vaaliehdokkaan näkyvyys tekoälyn vastauksissa eduskuntavaaleissa 2027. Miten ChatGPT ja Claude löytävät ehdokkaat ja mitä äänestäjä näkee.",
        "lead": "Viestisi ei tavoita äänestäjää, jos tekoäly ei löydä sitä. Löydettävyyttä voi parantaa, kun tietää, miten tekoäly hakee tietoa, ja mittaa, mitä se vastaa äänestäjälle. Se, että löydät itsesi tekoälyn vastauksista, ei vielä kerro, että myös äänestäjä löytää sinut.",
        "sections": [
          {
            "heading": "Et todennäköisesti näy tekoälyn vastauksissa niin usein kuin luulet",
            "text": "Moni ehdokas on itse kokeillut, miten näkyy tekoälyn vastauksissa. Oma kokeilu voi kuitenkin antaa eri kuvan kuin se, mitä äänestäjä näkee. ChatGPT, Claude ja vastaavat palvelut tallentavat oletusarvoisesti tietoja käyttäjän aiemmista keskusteluista ja käyttävät niitä myöhemmissä vastauksissa ([OpenAI, marraskuu 2026](https://help.openai.com/en/articles/8590148-memory-faq)). Jos olet käyttänyt tekoälyä tekstien kirjoittamiseen tai tiedon etsimiseen, se tietää jo, kuka olet. Siksi näet itsesi vastauksissa useammin kuin äänestäjä, jolle olet tuntematon.\n\nÄänestäjille tekoäly nimeää sinut vain, jos se löytää sinut ja viestisi internetistä. Hyvä puoli on, että löydettävyyttä voi parantaa. Seuraava esimerkki näyttää, mitä äänestäjä näkee, ja sen jälkeen, miten vastaus syntyy."
          },
          {
            "heading": "Esimerkki: yrittäjyys Helsingin vaalipiirissä",
            "text": "Yrittäjyys on Helsingin vaalipiirin ehdokkaiden yleisin teema eduskuntavaaleissa 2027. Marraskuussa 2026 sen nosti esiin nettisivuillaan 39 ehdokasta.\n\nEsitin ChatGPT:lle ja Claudelle yhteensä 20 kysymystä yrittäjyyttä ajavista ehdokkaista: kummallekin samat viisi kysymystä kahdella eri sanamuodolla. Kysymyksissä ei mainittu yhtään nimeä. Kumpikaan tekoäly ei myöskään tiennyt, kuka kysyy. Käytin niitä ilman muistia ja aiempia keskusteluja, joten niillä ei ollut tietoa minusta eikä työstäni. Vastaukset näyttävät siis, mitä tekoäly kertoo, kun kysyjä on sille tuntematon. Sama pätee muihin teemoihin ja vaalipiireihin: tekoäly nimeää ne, jotka se löytää.\n\n[graafi]\n\nClaude nimesi vastauksissaan 15 ehdokasta 39:stä, ChatGPT 10. Maininnat kasautuvat muutamalle: ChatGPT:n vastauksissa yksi ehdokas sai eniten mainintoja, muut yhden tai kaksi. Yli puolta yrittäjyyttä ajavista ehdokkaista kumpikaan ei nimennyt kertaakaan."
          },
          {
            "heading": "Miten tekoäly nimeää ehdokkaita äänestäjän kysymykseen?",
            "text": "Kun äänestäjä etsii tietoa, tekoäly muodostaa kysymyksen avainsanoista useita hakukyselyjä. Tämän jälkeen se päättelee, mitkä löydetyistä sivuista vastaavat kysymykseen. Yksi kysymys voi käynnistää useita hakuja, ja tekoäly voi käydä läpi kymmeniä sivuja, joista se lukee vain otteita. Lopuksi se kokoaa palasista yhden vastauksen.\n\nVastaukseen vaikuttavat tekijät:\n\n1. Mikä tekoäly vastaa (esimerkiksi ChatGPT tai Claude).\n\n2. Mitä tekoäly on tallentanut äänestäjästä aiemmista keskusteluista.\n\n3. Äänestäjän kysymyksen avainsanat.\n\n4. Tekoälyn käyttämä hakukone (eri palveluilla eri hakukone).\n\n5. Näkyykö nimesi sivuilla, jotka tekoäly löytää.\n\n6. Vastaako viestisi äänestäjän kysymykseen.\n\n7. Kilpailijoidesi näkyvyys, joka voi mennä sinun näkyvyytesi edelle."
          },
          {
            "heading": "Näkyvyys on mitattavissa ennen vaalipäivää",
            "text": "Tekoälyn kautta viestisi tavoittaa äänestäjän vain, jos tekoäly löytää sen internetistä. Käytännössä se tarkoittaa, että viestisi on omalla sivullasi selkeänä tekstinä ja samoilla sanoilla, joilla äänestäjä kysyy. Se, löytääkö tekoäly viestisi, on mitattavissa jo ennen vaalipäivää 18.4.2027. Mittaus kertoo myös, miten näkyvyyttäsi voi nostaa."
          }
        ]
      },
    },
  },
];

/* The article whose address in `lang` ends in `slug`. */
export const articleBySlug = (lang: Lang, slug: string) => ARTICLES.find((a) => a.text[lang]?.slug === slug);
