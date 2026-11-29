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
    published: "2026-11-29",
    modified: "2026-11-29",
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
            "text": "Moni ehdokas on itse kokeillut, miten hän näkyy tekoälyn vastauksissa. Oma kokeilu voi kuitenkin antaa eri kuvan kuin se, mitä äänestäjä näkee. ChatGPT, Claude ja vastaavat palvelut tallentavat oletusarvoisesti tietoja käyttäjän aiemmista keskusteluista ja käyttävät niitä myöhemmissä vastauksissa ([OpenAI, marraskuu 2026](https://help.openai.com/en/articles/8590148-memory-faq)). Jos olet käyttänyt tekoälyä tekstien kirjoittamiseen tai tiedon etsimiseen, se tietää jo, kuka olet. Siksi näet itsesi vastauksissa useammin kuin äänestäjä, jolle olet tuntematon.\n\nÄänestäjälle tekoäly nimeää sinut vain, jos se löytää sinut ja viestisi verkosta. Hyvä puoli on, että löydettävyyttä voi parantaa. Seuraava esimerkki näyttää, mitä äänestäjä näkee, ja sen jälkeen, miten vastaus syntyy."
          },
          {
            "heading": "Esimerkki: yrittäjyys Helsingin vaalipiirissä",
            "text": "Yrittäjyys on Helsingin vaalipiirin ehdokkaiden yleisin teema eduskuntavaaleissa 2027. Marraskuussa 2026 sen nosti esiin nettisivuillaan 39 ehdokasta.\n\nTutkin kuukauden ajan, miten ChatGPT ja Claude vastaavat äänestäjien kysymyksiin ehdokkaista, ja kävin läpi tuhansia vastauksia. Käytin tekoälyjä ilman muistia ja aiempia keskusteluja, joten kumpikaan ei tiennyt, kuka kysyy, eikä kysymyksissä mainittu ehdokkaiden nimiä. Alla oleva kuva on yksi otos aineistosta: esitin yrittäjyyttä ajavista ehdokkaista 20 kysymystä, kymmenen kummallekin tekoälylle, ja laskin, kuinka monessa vastauksessa kukin 39 ehdokkaasta mainittiin.\n\n[graafi]\n\nChatGPT nimesi vastauksissaan 10 ehdokasta 39:stä, Claude 15. Maininnat kasautuvat muutamalle: ChatGPT:n vastauksissa yksi ehdokas mainittiin kahdeksassa vastauksessa kymmenestä, muut yhdessä tai kahdessa. Yrittäjyyttä ajavista 39 ehdokkaasta 21:tä kumpikaan ei nimennyt kertaakaan."
          },
          {
            "heading": "Miten tekoäly valitsee ehdokkaat, jotka se nimeää äänestäjälle?",
            "text": "Kun äänestäjä etsii tietoa, tekoäly muodostaa kysymyksen avainsanoista hakukyselyjä. Tämän jälkeen se päättelee, mitkä löydetyistä sivuista vastaavat kysymykseen. Yksi kysymys voi käynnistää useita hakuja, ja tekoäly voi käydä läpi kymmeniä sivuja, joista se lukee vain otteita. Lopuksi se kokoaa palasista yhden vastauksen.\n\nVastaukseen vaikuttavat tekijät:\n\n1. Mikä tekoäly vastaa (esimerkiksi ChatGPT tai Claude).\n\n2. Mitä tekoäly on tallentanut äänestäjästä aiemmista keskusteluista.\n\n3. Äänestäjän kysymyksen avainsanat.\n\n4. Tekoälyn käyttämä hakukone (eri palveluilla eri hakukone).\n\n5. Näkyykö nimesi sivuilla, jotka tekoäly löytää.\n\n6. Vastaako viestisi äänestäjän kysymykseen.\n\n7. Kilpailijoidesi näkyvyys, joka voi mennä sinun näkyvyytesi edelle."
          },
          {
            "heading": "Näkyvyys tekoälyn vastauksissa on mitattavissa ennen vaalipäivää",
            "text": "Tekoälyn kautta viestisi tavoittaa äänestäjän vain, jos tekoäly löytää sen verkosta. Se, löytääkö tekoäly viestisi, on mitattavissa jo ennen vaalipäivää 18.4.2027. Mittaus kertoo myös, miten näkyvyyttäsi voi nostaa."
          }
        ]
      },
      // Translated from the Finnish by Fable 5.1 and proofread (owner's
      // request, 2026-11-29).
      en: {
        "slug": "candidate-visibility-in-ai-answers",
        "title": "Finnish parliamentary elections 2027: candidate visibility in AI answers",
        "description": "Josua Kiviranta: candidate visibility in AI answers, Finnish parliamentary elections 2027. How ChatGPT and Claude find candidates and what a voter sees.",
        "lead": "Your message does not reach the voter if AI cannot find it. You can make it easier to find once you know how AI searches for information and measure what it tells the voter. Finding yourself in AI answers does not in itself mean that a voter finds you too.",
        "sections": [
          {
            "heading": "You probably do not appear in AI answers as often as you think",
            "text": "Many candidates have tested for themselves how they appear in AI answers. Your own test, however, can give a different picture from what a voter sees. ChatGPT, Claude and similar services store information from the user’s earlier conversations by default and use it in later answers ([OpenAI, November 2026](https://help.openai.com/en/articles/8590148-memory-faq)). If you have used AI for writing or to look up information, it already knows who you are. That is why you see yourself in answers more often than does a voter, to whom you are unknown.\n\nTo a voter, AI names you only if it finds you and your message online. The upside is that you can make yourself easier to find. The example below shows what a voter sees and, after that, how the answer comes about."
          },
          {
            "heading": "Example: entrepreneurship in the Helsinki electoral district",
            "text": "Entrepreneurship is the most common theme among the Helsinki electoral district’s candidates in the 2027 Finnish parliamentary elections. In November 2026, 39 candidates featured it on their websites.\n\nFor a month I studied how ChatGPT and Claude answer voters’ questions about candidates, and went through thousands of answers. I used the AIs without memory or earlier conversations, so neither knew who was asking, and none of the questions named a candidate. The figure below is one sample from the data: I asked 20 questions about candidates who champion entrepreneurship, ten to each AI, and counted in how many answers each of the 39 candidates was mentioned.\n\n[graafi]\n\nChatGPT named 10 of the 39 candidates in its answers, Claude 15. The mentions are concentrated on a few: in ChatGPT’s answers, one candidate was mentioned in eight answers out of ten, the others in one or two. Of the 39 candidates who champion entrepreneurship, 21 were never named by either."
          },
          {
            "heading": "How does AI choose the candidates it names to a voter?",
            "text": "When a voter looks for information, AI builds search queries from the keywords in the question. It then works out which of the pages it found answer the question. One question can set off several searches, and AI may go through dozens of pages, reading only excerpts of each. Finally it assembles the pieces into one answer.\n\nThe factors that shape the answer:\n\n1. Which AI answers (for example ChatGPT or Claude).\n\n2. What the AI has stored about the voter from earlier conversations.\n\n3. The keywords in the voter’s question.\n\n4. The search engine the AI uses (each service uses a different one).\n\n5. Whether your name appears on the pages the AI finds.\n\n6. Whether your message answers the voter’s question.\n\n7. Your competitors’ visibility, which can take precedence over yours."
          },
          {
            "heading": "Visibility in AI answers can be measured before election day",
            "text": "Through AI, your message reaches a voter only if AI finds it online. Whether AI finds your message can be measured now, before election day on 18 April 2027. The measurement also shows how your visibility can be raised."
          }
        ]
      },
      // Translated from the Finnish by Fable 5.1 and proofread (owner's
      // request, 2026-11-29).
      it: {
        "slug": "visibilita-del-candidato-nelle-risposte-dell-ia",
        "title": "Elezioni parlamentari finlandesi 2027: la visibilità del candidato nelle risposte dell’IA",
        "description": "Josua Kiviranta: visibilità del candidato nelle risposte dell’IA alle elezioni finlandesi 2027. Come ChatGPT e Claude trovano i candidati, cosa vede l’elettore.",
        "lead": "Il tuo messaggio non raggiunge l’elettore se l’IA non lo trova. Si può migliorare la propria reperibilità sapendo come l’IA cerca le informazioni e misurando che cosa risponde all’elettore. Se trovi te stesso nelle risposte dell’IA, non è detto che ti trovi anche l’elettore.",
        "sections": [
          {
            "heading": "Probabilmente non compari nelle risposte dell’IA così spesso come credi",
            "text": "Molti candidati hanno provato di persona a vedere come compaiono nelle risposte dell’IA. La prova fatta da sé, però, può dare un’immagine diversa da quella che vede l’elettore. ChatGPT, Claude e i servizi analoghi salvano per impostazione predefinita informazioni dalle conversazioni precedenti dell’utente e le usano nelle risposte successive ([OpenAI, novembre 2026](https://help.openai.com/en/articles/8590148-memory-faq)). Se hai usato l’IA per scrivere testi o cercare informazioni, l’IA sa già chi sei. Per questo ti vedi nelle risposte più spesso di quanto ti veda un elettore per cui sei uno sconosciuto.\n\nAll’elettore l’IA ti nomina solo se trova te e il tuo messaggio in rete. Il lato positivo è che la reperibilità si può migliorare. L’esempio che segue mostra che cosa vede l’elettore e poi come nasce la risposta."
          },
          {
            "heading": "Esempio: l’imprenditorialità nella circoscrizione di Helsinki",
            "text": "L’imprenditorialità è il tema più comune tra i candidati della circoscrizione di Helsinki alle elezioni parlamentari finlandesi 2027. A novembre 2026 erano 39 i candidati a metterlo in evidenza sul proprio sito.\n\nPer un mese ho studiato come ChatGPT e Claude rispondono alle domande degli elettori sui candidati e ho esaminato migliaia di risposte. Ho usato le IA senza memoria e senza conversazioni precedenti, quindi nessuna delle due sapeva chi stesse chiedendo, e nelle domande non compariva il nome di alcun candidato. La figura qui sotto è un campione dei dati: ho posto 20 domande sui candidati che promuovono l’imprenditorialità, dieci a ciascuna IA, e ho contato in quante risposte veniva menzionato ciascuno dei 39 candidati.\n\n[graafi]\n\nNelle sue risposte ChatGPT ha nominato 10 candidati su 39, Claude 15. Le menzioni si concentrano su pochi: nelle risposte di ChatGPT un candidato è stato menzionato in otto risposte su dieci, gli altri in una o due. Dei 39 candidati che promuovono l’imprenditorialità, 21 non sono stati nominati nemmeno una volta da nessuna delle due."
          },
          {
            "heading": "Come sceglie l’IA i candidati che nomina all’elettore?",
            "text": "Quando un elettore cerca informazioni, l’IA trasforma le parole chiave della domanda in query di ricerca. Poi valuta quali delle pagine trovate rispondono alla domanda. Una sola domanda può avviare più ricerche, e l’IA può passare in rassegna decine di pagine, di cui legge solo degli estratti. Alla fine assembla i frammenti in un’unica risposta.\n\nI fattori che influenzano la risposta:\n\n1. Quale IA risponde (per esempio ChatGPT o Claude).\n\n2. Che cosa l’IA ha salvato sull’elettore dalle conversazioni precedenti.\n\n3. Le parole chiave della domanda dell’elettore.\n\n4. Il motore di ricerca usato dall’IA (ogni servizio ne usa uno diverso).\n\n5. Se il tuo nome compare nelle pagine che l’IA trova.\n\n6. Se il tuo messaggio risponde alla domanda dell’elettore.\n\n7. La visibilità dei tuoi concorrenti, che può passare davanti alla tua."
          },
          {
            "heading": "La visibilità nelle risposte dell’IA si può misurare prima del giorno delle elezioni",
            "text": "Attraverso l’IA il tuo messaggio raggiunge l’elettore solo se l’IA lo trova in rete. Se l’IA trovi o meno il tuo messaggio si può misurare già prima del giorno delle elezioni, il 18 aprile 2027. La misurazione dice anche come aumentare la tua visibilità."
          }
        ]
      },
    },
  },
];

/* The article whose address in `lang` ends in `slug`. */
export const articleBySlug = (lang: Lang, slug: string) => ARTICLES.find((a) => a.text[lang]?.slug === slug);
