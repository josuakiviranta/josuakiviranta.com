/* PROTOTYPE, throwaway (session 25, 2026-11-29): the Fable 5.1 review's
   suggested text for the first article, word for word, shown with
   `?variant=fable` so the owner can compare it with the current page.
   Remove before the article ships. */
import type { ArticleText } from "../articles";

const MEMORY = "https://help.openai.com/en/articles/8590148-memory-faq";

export const FABLE_TEXT: Pick<ArticleText, "lead" | "sections"> = {
  lead: "Viestisi ei tavoita äänestäjää, jos tekoäly ei löydä sitä. Löydettävyyttä voi parantaa, kun tietää, miten tekoäly hakee tietoa, ja mittaa, mitä se vastaa äänestäjälle. Se, että löydät itsesi tekoälyn vastauksista, ei vielä kerro, että myös äänestäjä löytää sinut.",
  sections: [
    {
      heading: "Et todennäköisesti näy tekoälyn vastauksissa niin usein kuin luulet",
      text: `Moni ehdokas on itse kokeillut, miten näkyy tekoälyn vastauksissa. Oma kokeilu voi kuitenkin antaa eri kuvan kuin se, mitä äänestäjä näkee. ChatGPT, Claude ja vastaavat palvelut tallentavat oletusarvoisesti tietoja käyttäjän aiemmista keskusteluista ja käyttävät niitä myöhemmissä vastauksissa ([OpenAI, marraskuu 2026](${MEMORY})). Jos olet käyttänyt tekoälyä tekstien kirjoittamiseen tai tiedon etsimiseen, se tietää jo, kuka olet. Siksi näet itsesi vastauksissa useammin kuin äänestäjä, jolle olet tuntematon.

Äänestäjille tekoäly nimeää sinut vain, jos se löytää sinut ja viestisi internetistä. Hyvä puoli on, että löydettävyyttä voi parantaa. Seuraava esimerkki näyttää, mitä äänestäjä näkee, ja sen jälkeen, miten vastaus syntyy.`,
    },
    {
      heading: "Esimerkki: yrittäjyys Helsingin vaalipiirissä",
      text: `Yrittäjyys on Helsingin vaalipiirin ehdokkaiden yleisin teema eduskuntavaaleissa 2027. Marraskuussa 2026 sen nosti esiin nettisivuillaan 39 ehdokasta. Esitin ChatGPT:lle ja Claudelle 20 kysymystä yrittäjyyttä ajavista ehdokkaista mainitsematta yhtään nimeä. Sama koskee muita teemoja ja vaalipiirejä: tekoäly nimeää ne, jotka se löytää.

[graafi]

Claude nimesi 20 vastauksessa 15 ehdokasta 39:stä, ChatGPT 10. Maininnat kasautuvat muutamalle: ChatGPT:n vastauksissa yksi ehdokas sai valtaosan maininnoista, muut yhden tai kaksi. Yli puolta yrittäjyyttä ajavista ehdokkaista kumpikaan ei nimennyt kertaakaan.`,
    },
    {
      heading: "Miten tekoäly nimeää ehdokkaita äänestäjän kysymykseen?",
      text: `Kun äänestäjä etsii tietoa, tekoäly muodostaa kysymyksen avainsanoista useita hakukyselyjä. Tämän jälkeen se päättelee, mitkä löydetyistä sivuista vastaavat kysymykseen. Yksi kysymys voi käynnistää useita hakuja, ja tekoäly voi käydä läpi kymmeniä sivuja, joista se lukee vain otteita. Lopuksi se kokoaa palasista yhden vastauksen.

Vastaukseen vaikuttavat tekijät:

1. Mikä tekoäly vastaa (esimerkiksi ChatGPT tai Claude).

2. Mitä tekoäly on tallentanut äänestäjästä aiemmista keskusteluista.

3. Äänestäjän kysymyksen avainsanat.

4. Tekoälyn käyttämä hakukone (eri palveluilla eri hakukone).

5. Näkyykö nimesi sivuilla, jotka tekoäly löytää.

6. Vastaako viestisi äänestäjän kysymykseen.

7. Kilpailijoidesi näkyvyys, joka voi mennä sinun näkyvyytesi edelle.`,
    },
    {
      heading: "Näkyvyys on mitattavissa ennen vaalipäivää",
      text: "Tekoälyn kautta viestisi tavoittaa äänestäjän vain, jos tekoäly löytää sen internetistä. Käytännössä se tarkoittaa, että viestisi on omalla sivullasi selkeänä tekstinä ja samoilla sanoilla, joilla äänestäjä kysyy. Se, löytääkö tekoäly viestisi, on mitattavissa jo ennen vaalipäivää 18.4.2027. Mittaus kertoo myös, mistä näkyvyyttäsi kannattaa nostaa.",
    },
  ],
};
