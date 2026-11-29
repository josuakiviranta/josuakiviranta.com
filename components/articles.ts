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
      // sessions 24–25); copied from the map's drafts/message-fi.json.
      fi: {
        "slug": "ehdokkaan-nakyvyys-tekoalyn-vastauksissa",
        "title": "Eduskuntavaalit 2027: ehdokkaan näkyvyys tekoälyn vastauksissa",
        "description": "Josua Kiviranta: vaaliehdokkaan näkyvyys tekoälyn vastauksissa eduskuntavaaleissa 2027. Miten ChatGPT ja Claude löytävät ehdokkaat ja mitä äänestäjä näkee.",
        "lead": "Viestisi ei tavoita äänestäjää, jos tekoäly ei löydä sitä. Löydettävyyttä voidaan parantaa, kun tiedetään, miten tekoälyt hakevat tietoa ja analysoidaan tekoälyn antamia vastauksia. Se, että löydät itsesi tekoälyn vastauksista, ei vielä kerro, että myös äänestäjä löytää sinut.",
        "sections": [
          {
            "heading": "Et todennäköisesti näy tekoälyn vastauksissa niin usein kuin luulet",
            "text": "Moni ehdokas on kokeillut, miten näkyy tekoälyn vastauksissa. Saatu kuva omasta tilanteesta voi kuitenkin poiketa siitä, mitä äänestäjä näkee. Tämä johtuu siitä, että tekoälyn tarjoajat tunnistavat käyttäjän ja tallentavat oletusarvoisesti tietoja käyttäjän aikaisemmista keskusteluista, joihin tulevat vastaukset perustuvat ([OpenAI: marraskuu 2026](https://help.openai.com/en/articles/8590148-memory-faq)).\n\nOlet saattanut jo käyttää ChatGPT:tä, Claudea tai vastaavaa tekstien kirjoittamiseen ja tiedon etsimiseen. Tämä myös tarkoittaa, että palvelun tarjoaja on tallentanut sinusta tekoälyä varten profiilin, joka ohjaa tekoälyn vastauksia.\n\nÄänestäjille tekoäly nimeää sinut vain, jos se löytää sinut ja viestisi internetistä. Positiivinen asia on, että löydettävyyttäsi tekoälyn hauissa voidaan parantaa. Ensin on kuitenkin hyödyllistä ymmärtää, miten tekoäly nimeää ehdokkaita tavalliselle äänestäjälle."
          },
          {
            "heading": "Esimerkki: yrittäjyyttä ajavien ehdokkaiden näkyvyys Helsingin vaalipiirissä",
            "text": "Yrittäjyys on Helsingin vaalipiirin ehdokkaiden yleisin teema eduskuntavaaleissa 2027. 39 ehdokasta nostaa sen esiin nettisivuillaan tämän artikkelin kirjoitushetkellä. Kysyin 20 kysymystä yrittäjyyttä ajavista ehdokkaista nimeämättä ehdokkaita.\n\n[graafi]"
          },
          {
            "heading": "Miten tekoäly nimeää ehdokkaita äänestäjän kysymykseen?",
            "text": "Kun äänestäjä etsii tietoa, tekoäly muodostaa kysymyksen avainsanoista useita hakukyselyjä. Tämän jälkeen se päättelee, mitkä löydetyistä sivuista vastaavat kysymykseen. Yksi kysymys voi johtaa useaan hakukierrokseen, ja luettavana voi olla monia kymmeniä sivuja, joista tekoäly lukee vain osia ja tiivistelmiä. Lopulta tekoäly tiivistää tämän tiedon mosaiikin yhteen luettavaan vastaukseen.\n\nVastaukseen vaikuttavat tekijät:\n\n1. Mikä tekoäly vastaa (esimerkiksi ChatGPT tai Claude).\n\n2. Mitä tekoäly on tallentanut äänestäjästä aiemmista keskusteluista.\n\n3. Äänestäjän kysymyksen avainsanat.\n\n4. Tekoälyn käyttämä hakukone.\n\n5. Näkyykö nimesi sivuilla, jotka tekoäly löytää.\n\n6. Vastaako viestisi äänestäjän kysymykseen.\n\n7. Kilpailijoidesi näkyvyys, joka voi mennä sinun näkyvyytesi edelle."
          },
          {
            "heading": "Hyvä viesti ei yksin riitä",
            "text": "Tekoälyn kautta viestisi tavoittaa äänestäjän vain, jos tekoäly löytää sen internetistä. Se, löytääkö tekoäly viestisi, on mitattavissa jo ennen vaalipäivää 18.4.2027. Mittausten perusteella myös tiedetään, miten näkyvyyttäsi voidaan nostaa."
          }
        ]
      },
    },
  },
];

/* The article whose address in `lang` ends in `slug`. */
export const articleBySlug = (lang: Lang, slug: string) => ARTICLES.find((a) => a.text[lang]?.slug === slug);
