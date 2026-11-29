/* PROTOTYPE (2026-11-09): homepage copy in three languages. The Italian is a draft
   translation, not checked by a native speaker. */

export type Lang = "en" | "fi" | "it";
export const LANGS: Lang[] = ["en", "fi", "it"];

/* The offer block shared by the case page and the service pages. `terms`
   empty shows `termsPending` as a placeholder. */
export type OfferCopy = {
  cta: string;
  urgency: string;
  terms: { label: string; value: string }[];
  termsPending?: string;
  callLabel: string;
  emailLabel: string;
  /* A free first step as the main button, phone second (2026-11-12, sales
     page study). The button opens the owner's booking calendar (BOOKING in
     HomepageVariants.tsx, owner 2026-11-12). */
  request?: { label: string };
  /* A line under the prices: no commitment, no party. */
  assurance?: string;
};

export type Copy = {
  role: string;
  places: string;
  /* The footer link to public/ai-code-of-conduct.pdf (owner, 2026-11-25). */
  codeOfConduct: string;
  /* The footer's legal part (owner, 2026-11-25): its label and the link to
     the privacy notice (?page=privacy). */
  legal: string;
  privacyLink: string;
  /* The privacy notice in the short legal style of ylonenconsulting.com
     (owner, 2026-11-25): an opening line, paragraphs led by a bold heading,
     and the responsible party. The English is the owner's; FI and IT are the
     agent's translations. It must stay true to what
     components/VisitCounter.tsx and pages/api/hit.ts record. */
  privacy: { title: string; intro: string; sections: { heading: string; text: string }[]; party: { heading: string; lines: string[] } };
  /* The Eduskuntavaalit 2027 page (/fi/eduskuntavaalit-2027,
     /finnish-elections-2027, /it/elezioni-finlandesi-2027); the Finnish is
     the owner's or approved by the owner (2026-11-25); EN and IT are the
     agent's translations. `headTitle` opens the page's title; `lead` is its
     search description (name and topic in one sentence); `urgency` the caps
     line over the `h1`, `answer` the owner's answer under it; `topic` closes
     the byline under the button. `question`'s counts: the Round of
     2026-11-18, the candidates whose own pages name the theme and how many
     of them each AI left unnamed in its answers to the theme's questions
     (`missed`: the AI, its words and the count, shown as a big "n / of");
     the questions' wording stays unshown (owner, 2026-11-25). `offer` replaces
     the main page's priced steps (owner, 2026-11-25). */
  elections: {
    headTitle: string;
    lead: string;
    urgency: string;
    title: string;
    answer: string;
    topic: string;
    question: { title: string; theme: string; asked: string; missedLead: string; of: number; missed: { ai: string; text: string; n: number }[] };
    measured: { title: string };
    offer: { lead: string; label: string; steps: { title: string; body: string }[]; price: string; extra: string };
    independenceLabel: string;
    independence: string[];
  };
  problem: string;
  offer: string;
  /* The services; the case page's line names the one with `case` (owner,
     2026-11-11). */
  moreServices: { title: string; body: string; case?: boolean }[];
  clientsHeading: string;
  /* A reference: B3 shows the logo of the client with `logo`; the client
     with `findings` is the MP case (hidden, SHOW_CASE). */
  clients: { name: string; year: string; logo?: { src: string; href: string }; findings?: { label: string; text: string }[] }[];
  backgroundHeading: string;
  /* The nav's one link, to the elections page (owner, 2026-11-25; was
     `navServices`, to the offer). */
  navElectionsPage: string;
  /* The nav's link to the services page and that page's head (owner,
     2026-11-26); its words are `visibility.sample` (weekly, guide). */
  navServicesPage: string;
  services: { headTitle: string; lead: string };
  /* The nav's link to the articles hub and the hub's words (ticket 26,
     owner 2026-11-26): `headTitle` opens the hub's title, `lead` is its
     search description; `published` labels each article's date; `inFinnish`
     labels the articles not yet in this language. The articles themselves
     are in components/articles.ts. */
  navArticlesPage: string;
  articles: { headTitle: string; headDescription: string; title: string; lead: string; published: string; inFinnish: string; named: string; tail: string; none: string; figureSource: string };
  /* How voters used AI in the autumn 2026 elections abroad (owner,
     2026-11-28: a neutral opening that recurs on the site's pages). Each
     figure carries its source and date (page-writing rules, rule 6);
     sources and checks: the map's research/ai-use-in-elections-2026.md.
     The Finnish is the agent's draft for the owner; EN and IT the agent's. */
  aiUse: {
    label: string;
    figures: { n: string; text: string; source: { label: string; href: string } }[];
    closing: string;
  };
  /* The sales section under the first screen (owner, 2026-11-13; was the
     AI-visibility service page). `request.label` is the booking button's
     label. For anyone, companies too. */
  visibility: Pick<OfferCopy, "request"> & {
    summary: string;
    /* The numbers are in `MEASURED` in HomepageVariants.tsx. */
    measured: {
      own: { /* The live sentence over the squares, "{rank}" = the ink column's place, "{n}" = its mentions per 100 answers (owner, 2026-11-14; per 100 since 2026-11-19). */ live: string; /* The same sentence when "{n}" rounds to 1 (singular). */ liveOne: string; /* The same sentence when "{n}" rounds to 0 (review, 2026-11-25: "0 kertaa" is not Finnish). */ liveZero: string; /* From the middle place on, "{n}" = the typical (median) Candidate's mentions per 100 answers (owner, 2026-11-19). */ typical: string; /* Once the slide reaches place 1, "{x}" = place 1's mentions over the typical count, rounded (owner, 2026-11-19; since 2026-11-25 without repeating place 1's count, which the live sentence shows). */ first: string; };
      /* The long-tail curve (owner, 2026-11-12): `y` the axis; `most` and
         `here` the two labels on the curve. */
      tail: { y: string; /* Under the axis's two ends (owner, 2026-11-14). */ left: string; right: string; /* Over the flat tail (owner, 2026-11-13). */ most: string; /* At the arrow to the striped head (owner, 2026-11-13). */ here: string };
      /* The election example; `players`: the axis unit under its graph
         (owner, 2026-11-13). */
      study: { title: string; players: string; /* The box's sentence; owner's wording, 2026-11-14. */ intro: string };
    };
    /* The weekly example, names hidden. The numbers are in `SAMPLE` in
       HomepageVariants.tsx; `questions` match its rows in order. */
    sample: {
      /* `label`: the weekly example's header. */
      label: string;
      basis: string;
      rivals: string[];
      you: string;
      ask: string;
      /* The grey line under `ask`: what a set of questions is (owner, 2026-11-15). */
      legend: string;
      /* The label over the first unnamed row's squares (owner, 2026-11-13; the named row's label dropped 2026-11-26). */
      none: string;
      questions: string[];
      /* The block before the sample that sells the offer: a header and the
         three things Josua does, laid out like the next step's topics
         (owner, 2026-11-14). */
      /* `price`: the step's price under its text (owner, 2026-11-15). */
      weekly: { label: string; lead: string; steps: { title: string; body: string; price?: string }[] };
      /* What comes with the weekly report, under it and before the button
         (owner, 2026-11-17): a caps line over numbered lines, the numbers
         drawn by the page. */
      /* The instructions as the report's third part (owner, 2026-11-26):
         `note` the grey line at the report's end, `doForYou` the line
         before the button. */
      guide: { lead: string; items: string[]; note: string; doForYou: string };
    };
    /* The next step before the offer (owner, 2026-11-12): `lead` the
       header, `body` the label over the three topics. */
    next: { lead: string; body: string; steps: { title: string; body: string }[] };
  };
  /* The MP case study page (?page=case), fully anonymous (owner, 2026-11-09):
     no party, region, debate or date finer than the year. The findings come
     from the client entry that has them. A section with `pending` is a
     placeholder until the owner supplies the facts; `text` replaces it. */
  caseStudy: {
    cardLink: string;
    title: string;
    /* One or two lines under the title (owner, 2026-11-11). */
    summary?: string;
    pendingLabel: string;
    /* Each `text` is prose; a blank line ("\n\n") starts a new paragraph. */
    situation: { heading: string; pending: string; text?: string };
    solution: { heading: string; pending?: string; text?: string };
    changed: { heading: string; pending: string; text?: string };
    quote: { heading: string; pending: string };
    cta: string;
    /* Price and length of the offer under the call to action (owner, 2026-11-11). */
    terms: { label: string; value: string }[];
    /* The stronger call to action (owner, 2026-11-11): a line under the question and two buttons. */
    urgency: string;
    callLabel: string;
    emailLabel: string;
  };
  background: string[];
  quote: { text: string; source: string };
  contactHeading: string;
  facts: { label: string; value: string; href?: string }[];
};

const PHONE = { value: "+358 41 524 2441", href: "tel:+358415242441" };
const EMAIL = { value: "josua.kiviranta@gmail.com", href: "mailto:josua.kiviranta@gmail.com" };
const LINKEDIN = { value: "linkedin.com/in/josuakiviranta", href: "https://www.linkedin.com/in/josuakiviranta/" };
const BUSINESS_ID = "3127895-3 · Sassosa Consulting";

export const COPY: Record<Lang, Copy> = {
  en: {
    role: "GEO and branding for AI.",
    places: "Helsinki – Florence",
    codeOfConduct: "AI Code of Conduct",
    legal: "Legal",
    privacyLink: "Privacy",
    privacy: {
      title: "Privacy",
      intro: "This website uses no cookies and stores nothing on your device.",
      sections: [
        { heading: "Hosting", text: "This site is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. When you visit the site, Vercel automatically processes technical data such as your IP address and browser information in server logs for security and delivery purposes. Legal basis: legitimate interest in secure, reliable operation of the site (Art. 6(1)(f) GDPR). This may involve transfer of data to the USA; Vercel is certified under the EU–U.S. Data Privacy Framework and its data processing agreement applies." },
        { heading: "Visitor statistics", text: "We keep anonymous usage statistics, such as pages viewed, approximate location and device type, to understand how the site is used. IP addresses are not stored. The statistics are stored in the EU and deleted after 12 months. Legal basis: legitimate interest (Art. 6(1)(f) GDPR)." },
        { heading: "Contact", text: "If you email or call us, your data is used solely to handle your inquiry (Art. 6(1)(b) GDPR)." },
        { heading: "Your rights", text: "You have the right to access, correct or delete your personal data, to object to its processing, and to lodge a complaint with a supervisory authority." },
      ],
      party: { heading: "Controller", lines: ["Sassosa Consulting (Josua Kiviranta)", "Business ID 3127895-3", "Helsinki – Florence", EMAIL.value] },
    },
    elections: {
      headTitle: "Finnish parliamentary elections 2027: candidate visibility in AI answers",
      lead: "Josua Kiviranta measures how often ChatGPT and Claude name a candidate in the 2027 Finnish parliamentary elections compared with others in their district.",
      urgency: "Election day 18 April 2027 · AI updates with a lag",
      title: "Does AI name you when a voter asks about the candidates in your electoral district?",
      answer: "Probably rarely, unless you are branded for AI, easy to find or otherwise well known.",
      topic: "Finnish parliamentary elections 2027",
      question: {
        title: "Voters ask AI.",
        theme: "Entrepreneurship is the most common theme among Helsinki candidates: 39 candidates feature it on their pages.",
        asked: "AI was asked 20 questions about candidates who champion entrepreneurship, each asked in two different ways.",
        missedLead: "Of these 39 candidates",
        of: 39,
        missed: [{ ai: "Claude", text: "never named", n: 24 }, { ai: "ChatGPT", text: "never named", n: 29 }],
      },
      measured: { title: "Measured: Helsinki electoral district, November 2026" },
      offer: {
        lead: "Weekly report: how you get into AI answers before election day.",
        label: "The report’s three parts · no commitment",
        steps: [
          { title: "Situation overview", body: "How often AI names you and your competitors on your own themes." },
          { title: "Instructions for your campaign team", body: "Weekly instructions for your campaign team: what to publish on your own pages, and where others should write about you." },
          { title: "Emerging election themes", body: "New themes where no one shows up yet, and openings to position yourself as their champion in AI answers." },
        ],
        price: "€190 / month + VAT",
        extra: "Want me to make the changes for you? I produce the material and make the changes to your website at the consulting rate of €90\u00a0/\u00a0hour\u00a0+\u00a0VAT.",
      },
      independenceLabel: "Independent",
      independence: ["The same service and prices for candidates of every party.", "I am not a member of any party.", "My clients stay confidential."],
    },
    problem: "Before deciding, people ask AI.",
    offer: "I help you show up in AI answers.",
    moreServices: [
      { title: "Situation overview and decisions", body: "I build a picture of your situation and help you decide what to focus on to reach your goals.", case: true },
      // Held back for now (owner, 2026-11-12):
      // { title: "Run your own site", body: "I teach you to update your site, optimised for AI search, without a webmaster." },
    ],
    clientsHeading: "Clients",
    clients: [
      { name: "Haka-Wood", year: "2026", logo: { src: "/hakawood-logo.svg", href: "https://www.haka-wood.fi/" } },
      {
        name: "Sitting Finnish MP",
        year: "2026",
        findings: [],
      },
    ],
    backgroundHeading: "Background",
    navElectionsPage: "Finnish elections 2027",
    navServicesPage: "Services and prices",
    navArticlesPage: "Articles",
    articles: {
      headTitle: "Articles: visibility in AI answers",
      title: "Articles",
      headDescription: "Josua Kiviranta writes on how AI finds and names companies and individuals, from measured data.",
      lead: "I write on how AI finds and names companies and individuals, from measured data.",
      published: "Published",
      inFinnish: "In Finnish",
      named: "named",
      tail: "Mentions per candidate in 10 answers",
      none: "{n} candidates: no mention",
      figureSource: "Own measurement, November 2026 · 20 questions · Helsinki electoral district",
    },
    aiUse: {
      label: "Voters use AI",
      figures: [
        { n: "46 %", text: "of Israeli voters used AI to learn about parties and candidates or to help them choose, in the Knesset election of October 2026.", source: { label: "Bar-Ilan University, October 2026", href: "https://www.jwire.com.au/israeli-voters-ask-ai-how-to-vote-but-few-trust-the-answers/" } },
        { n: "8–40 %", text: "of US adults looked for election information with AI before the 2026 midterms, depending on how the question was asked.", source: { label: "Princeton University, November 2026", href: "https://elections.citp.princeton.edu/2026/11/09/what-does-chatgpt-say-about-the-election-it-depends-on-whos-asking/" } },
      ],
      closing: "Finland votes on 18 April 2027. When a voter asks AI, the answer is built from what AI finds online.",
    },
    services: {
      headTitle: "Services and prices: GEO and visibility in AI answers",
      lead: "Josua Kiviranta: industry analysis and consulting €90 / hour + VAT, continuous measurement of visibility in AI answers €190 / month + VAT.",
    },
    visibility: {
      summary: "If AI can’t find you, it recommends your competitor.",
      measured: {
        own: {
          live: "The candidate in position {rank} is named on average {n} times in 100 answers.",
          liveOne: "The candidate in position {rank} is named on average {n} time in 100 answers.",
          typical: "The typical candidate is named **{n} times** in 100 answers.",
          liveZero: "The candidate in position {rank} is not named once in 100 answers.",
          first: "**{x} times as often** as the typical candidate.",
        },
        tail: { y: "Mentions in AI answers", left: "Many mentions", right: "Few mentions", most: "Most options are rarely mentioned", here: "You want to be among the few options mentioned often" },
        study: { title: "Example: Finnish parliamentary elections 2027", players: "{n} candidates measured", intro: "ChatGPT and Claude were asked {n} questions about candidates in the Helsinki electoral district; none of the questions named a candidate." },
      },
      sample: {
        label: "Example: Continuous measurement and guidelines",
        basis: "Your visibility in {n} answers.",
        rivals: ["Competitor A", "Competitor B", "Competitor C"],
        you: "You",
        ask: "Do you show up in the topics that matter to you?",
        legend: "For each topic, precisely defined questions are put to different AI models.",
        none: "No mention",
        questions: ["Topic 1", "Topic 2", "Topic 100"],
        guide: {
          lead: "Monthly guidelines based on a closer analysis of the competitive field",
          note: "You can give these to an AI or to your staff to carry out.",
          doForYou: "Want me to make the changes for you? I produce the material and make the changes to your website at the consulting rate of €90\u00a0/\u00a0hour\u00a0+\u00a0VAT.",
          items: ["What to add or change on your own pages.", "Where others should mention you.", "What to publish next, and on which topic.", "Where your competitors are overtaking you now."],
        },
        weekly: {
          label: "Services and prices · no commitment",
          lead: "I help you show up in AI answers.",
          steps: [
            { title: "Industry analysis", body: "After the first conversation, I count how often AI names you and your competitors.", price: "€90 / hour + VAT" },
            { title: "Consulting", body: "Based on the analysis, we go through together how to increase your visibility. If you wish, I also help you take charge of your own brand using AI.", price: "€90 / hour + VAT" },
            { title: "Continuous measurement and guidelines", body: "Each month you see how your visibility and the competition change, with guidelines on how to keep your visibility high.", price: "€190 / month + VAT" },
          ],
        },
      },
      next: {
        lead: "Let’s find out how your brand can gain visibility in AI answers.",
        body: "In our first conversation we go through",
        steps: [
          { title: "Your goal", body: "Which buyers and enquiries do you want to attract?" },
          { title: "Your current situation", body: "Where do your brand, website and sources stand today?" },
          { title: "Your competitors", body: "Which players in your field do you compete with for visibility?" },
        ],
      },
      request: { label: "Book a free call" },
    },
    caseStudy: {
      cardLink: "Read the case →",
      title: "A sitting MP's election strategy for the 2027 parliamentary elections.",
      pendingLabel: "To be written",
      situation: { heading: "The starting point", pending: "2–3 lines: a sitting MP, a re-election campaign, what worried them." },
      solution: { heading: "The solution" },
      changed: { heading: "The results", pending: "What the campaign did differently because of the findings." },
      quote: { heading: "In the MP’s words", pending: "An anonymous quote, if the MP allows one." },
      cta: "Want to know what you should focus on?",
      terms: [{ label: "Price", value: "€2,000 + VAT" }, { label: "Duration", value: "1 month" }],
      urgency: "Call, and we will go through your situation.",
      callLabel: "Call",
      emailLabel: "Email",
    },
    background: [
      "10 years of software engineering. Led project teams and delivered AI solutions for more than ten large enterprises.",
      "3 years building AI agents and putting them into daily use.",
    ],
    quote: {
      text: "Partner in strategic discussions related to emerging technologies and transformation.",
      source: "Vesa Syrjäkari, former VP, Innofactor",
    },
    contactHeading: "Contact",
    facts: [
      { label: "Phone", ...PHONE },
      { label: "Email", ...EMAIL },
      { label: "Based", value: "Helsinki – Florence" },
      { label: "Business ID", value: BUSINESS_ID },
      { label: "LinkedIn", ...LINKEDIN },
    ],
  },
  fi: {
    role: "GEO ja brändäys tekoälylle.",
    places: "Helsinki – Firenze",
    codeOfConduct: "Tekoälyn käytön periaatteet",
    legal: "Oikeudelliset tiedot",
    privacyLink: "Tietosuoja",
    privacy: {
      title: "Tietosuojaseloste",
      intro: "Tämä sivusto ei käytä evästeitä eikä tallenna mitään laitteellesi.",
      sections: [
        { heading: "Palvelintila", text: "Sivuston palvelintilan tarjoaa Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Kun vierailet sivustolla, Vercel käsittelee palvelinlokeissaan automaattisesti teknisiä tietoja, kuten IP-osoitettasi ja selaintietojasi tietoturvaa ja sivuston toimittamista varten. Käsittelyperuste: oikeutettu etu sivuston turvallisen ja luotettavan toiminnan varmistamiseen (yleisen tietosuoja-asetuksen 6 artiklan 1 kohdan f alakohta). Tietoja voidaan siirtää Yhdysvaltoihin; Vercel on sertifioitu EU:n ja Yhdysvaltojen välisen tietosuojakehyksen (Data Privacy Framework) mukaisesti, ja Vercelin tietojenkäsittelysopimusta sovelletaan." },
        { heading: "Kävijätilastot", text: "Keräämme anonyymejä käyttötilastoja, kuten katsotut sivut, likimääräisen sijainnin ja laitetyypin, ymmärtääksemme, miten sivustoa käytetään. IP-osoitteita ei tallenneta. Tilastot säilytetään EU:ssa, ja ne poistetaan 12 kuukauden kuluttua. Käsittelyperuste: oikeutettu etu (yleisen tietosuoja-asetuksen 6 artiklan 1 kohdan f alakohta)." },
        { heading: "Yhteydenotot", text: "Jos lähetät meille sähköpostia tai soitat, tietojasi käytetään ainoastaan yhteydenottosi käsittelyyn (yleisen tietosuoja-asetuksen 6 artiklan 1 kohdan b alakohta)." },
        { heading: "Oikeutesi", text: "Sinulla on oikeus saada pääsy henkilötietoihisi, pyytää niiden oikaisemista tai poistamista, vastustaa niiden käsittelyä ja tehdä valitus valvontaviranomaiselle." },
      ],
      party: { heading: "Rekisterinpitäjä", lines: ["Sassosa Consulting (Josua Kiviranta)", "Y-tunnus 3127895-3", "Helsinki – Firenze", EMAIL.value] },
    },
    elections: {
      headTitle: "Eduskuntavaalit 2027: ehdokkaan näkyvyys tekoälyn vastauksissa",
      lead: "Josua Kiviranta mittaa, kuinka usein ChatGPT ja Claude mainitsevat eduskuntavaalien 2027 ehdokkaan saman vaalipiirin muihin ehdokkaisiin verrattuna.",
      urgency: "Vaalipäivä 18.4.2027 · Tekoäly päivittyy viiveellä",
      title: "Mainitseeko tekoäly sinut, kun äänestäjä kysyy vaalipiirisi ehdokkaista?",
      answer: "Todennäköisesti harvoin, ellet ole brändäytynyt tekoälylle, helposti löydettävä tai muuten tunnettu.",
      topic: "eduskuntavaalit 2027",
      question: {
        title: "Äänestäjä kysyy tekoälyltä.",
        theme: "Yrittäjyys on Helsingin ehdokkaiden yleisin teema: 39 ehdokasta nostaa sen esiin sivuillaan.",
        asked: "Tekoälyltä kysyttiin 20 kysymystä yrittäjyyttä ajavista ehdokkaista, kukin kahdella eri tavalla.",
        missedLead: "Näistä 39 ehdokkaasta",
        of: 39,
        missed: [{ ai: "Claude", text: "ei maininnut kertaakaan", n: 24 }, { ai: "ChatGPT", text: "ei maininnut kertaakaan", n: 29 }],
      },
      measured: { title: "Mitattu: Helsingin vaalipiiri, marraskuu 2026" },
      offer: {
        lead: "Viikoittainen raportti: näin nouset tekoälyn vastauksiin ennen vaalipäivää.",
        label: "Raportin kolme osaa · ilman sitoutumista",
        steps: [
          { title: "Tilannekuva", body: "Kuinka usein tekoäly mainitsee sinut ja kilpailijasi omissa teemoissasi." },
          { title: "Ohjeet avustajillesi", body: "Viikoittaiset ohjeet avustajillesi: mitä julkaista omilla sivuillasi ja missä muiden pitäisi kirjoittaa sinusta." },
          { title: "Nousevat vaaliteemat", body: "Uudet teemat, joissa kukaan ei vielä näy, ja tilaisuudet profiloitua niiden edustajaksi tekoälyn vastauksissa." },
        ],
        price: "190 € / kk + alv",
        extra: "Haluatko, että teen muutokset puolestasi? Tuotan aineiston ja teen sivustosi muutokset konsultointihinnalla 90\u00a0€\u00a0/\u00a0h\u00a0+\u00a0alv.",
      },
      independenceLabel: "Riippumaton",
      independence: ["Sama palvelu ja samat hinnat kaikkien puolueiden ehdokkaille.", "En ole minkään puolueen jäsen.", "Asiakkuudet ovat luottamuksellisia."],
    },
    problem: "Ennen päätöstä kysytään tekoälyltä.",
    offer: "Autan sinua näkymään tekoälyn vastauksissa.",
    moreServices: [
      { title: "Tilannekuva ja päätöksenteko", body: "Kokoan tilannekuvan ja autan päättämään, mihin sinun kannattaa keskittyä tavoitteidesi saavuttamiseksi.", case: true },
      // Held back for now (owner, 2026-11-12):
      // { title: "Sivustosi oma hallinta", body: "Opetan sinut päivittämään sivustosi tekoälyhauille optimoituna, ilman ylläpitäjää." },
    ],
    clientsHeading: "Referenssit",
    clients: [
      { name: "Haka-Wood", year: "2026", logo: { src: "/hakawood-logo.svg", href: "https://www.haka-wood.fi/" } },
      {
        name: "Istuva kansanedustaja",
        year: "2026",
        findings: [],
      },
    ],
    backgroundHeading: "Tausta",
    navElectionsPage: "Eduskuntavaalit 2027",
    navServicesPage: "Palvelut ja hinnat",
    navArticlesPage: "Artikkelit",
    articles: {
      headTitle: "Artikkelit: näkyvyys tekoälyn vastauksissa",
      title: "Artikkelit",
      headDescription: "Josua Kiviranta kirjoittaa, miten tekoäly löytää ja mainitsee yrityksiä ja yksittäisiä henkilöitä, mitatun aineiston pohjalta.",
      lead: "Kirjoitan, miten tekoäly löytää ja mainitsee yrityksiä ja yksittäisiä henkilöitä, mitatun aineiston pohjalta.",
      published: "Julkaistu",
      inFinnish: "Suomeksi",
      named: "mainitsi",
      tail: "Maininnat ehdokasta kohden 10 vastauksessa",
      none: "{n} ehdokasta: ei mainintaa",
      figureSource: "Oma mittaus, marraskuu 2026 · 20 kysymystä · Helsingin vaalipiiri",
    },
    aiUse: {
      label: "Äänestäjät käyttävät tekoälyä",
      figures: [
        { n: "46 %", text: "israelilaisista äänestäjistä käytti tekoälyä tutustuakseen puolueisiin ja ehdokkaisiin tai valintansa tueksi lokakuun 2026 parlamenttivaaleissa.", source: { label: "Bar-Ilanin yliopisto, lokakuu 2026", href: "https://www.jwire.com.au/israeli-voters-ask-ai-how-to-vote-but-few-trust-the-answers/" } },
        { n: "8–40 %", text: "yhdysvaltalaisista aikuisista haki tekoälyltä vaalitietoa ennen vuoden 2026 välivaaleja, kysymystavasta riippuen.", source: { label: "Princetonin yliopisto, marraskuu 2026", href: "https://elections.citp.princeton.edu/2026/11/09/what-does-chatgpt-say-about-the-election-it-depends-on-whos-asking/" } },
      ],
      closing: "Suomessa äänestetään 18.4.2027. Kun äänestäjä kysyy tekoälyltä, vastaus rakentuu siitä, mitä tekoäly löytää verkosta.",
    },
    services: {
      headTitle: "Palvelut ja hinnat: GEO ja näkyvyys tekoälyn vastauksissa",
      lead: "Josua Kiviranta: toimiala-analyysi ja konsultointi 90 € / h + alv, näkyvyyden jatkuva mittaus tekoälyn vastauksissa 190 € / kk + alv.",
    },
    visibility: {
      summary: "Jos tekoäly ei löydä sinua, se suosittelee kilpailijaasi.",
      measured: {
        own: {
          live: "Sijalla {rank} oleva ehdokas mainitaan keskimäärin {n} kertaa 100 vastauksessa.",
          liveOne: "Sijalla {rank} oleva ehdokas mainitaan keskimäärin {n} kerran 100 vastauksessa.",
          typical: "Tyypillinen ehdokas mainitaan **{n} kertaa** 100 vastauksessa.",
          liveZero: "Sijalla {rank} oleva ehdokas ei saa yhtään mainintaa 100 vastauksessa.",
          first: "**{x} kertaa useammin** kuin tyypillinen ehdokas.",
        },
        tail: { y: "Maininnat tekoälyn vastauksissa", left: "Paljon mainintoja", right: "Vähän mainintoja", most: "Useimmat vaihtoehdot mainitaan harvoin", here: "Haluat kuulua harvoihin usein mainittuihin vaihtoehtoihin" },
        study: { title: "Esimerkki: Eduskuntavaalit 2027", players: "{n} mitattua ehdokasta", intro: "ChatGPT:ltä ja Claudelta kysyttiin {n} kysymystä Helsingin vaalipiirin ehdokkaista, ilman ehdokkaiden nimeämistä." },
      },
      sample: {
        label: "Esimerkki: Jatkuva mittaus ja toimintaohjeet",
        basis: "Näkyvyytesi {n} vastauksessa.",
        rivals: ["Kilpailija A", "Kilpailija B", "Kilpailija C"],
        you: "Sinä",
        ask: "Näytkö sinulle tärkeissä aiheissa?",
        legend: "Jokaisesta aiheesta kysytään tarkoin määritellyt kysymykset eri tekoälymalleilta.",
        none: "Ei mainintaa",
        questions: ["Aihe 1", "Aihe 2", "Aihe 100"],
        guide: {
          lead: "Kuukausittaiset ohjeet kilpailukentän tarkemman analyysin pohjalta",
          note: "Voit antaa nämä tekoälylle tai työntekijällesi toteutettaviksi.",
          doForYou: "Haluatko, että teen muutokset puolestasi? Tuotan aineiston ja teen sivustosi muutokset konsultointihinnalla 90\u00a0€\u00a0/\u00a0h\u00a0+\u00a0alv.",
          items: ["Mitä lisätä tai muuttaa omilla sivuillasi.", "Missä muiden pitäisi mainita sinut.", "Mitä julkaista seuraavaksi ja mistä aiheesta.", "Missä kilpailijasi ohittavat sinut nyt."],
        },
        weekly: {
          label: "Palvelut ja hinnat ilman sitoutumista",
          lead: "Autan sinua näkymään tekoälyn vastauksissa.",
          steps: [
            { title: "Toimiala-analyysi", body: "Ensimmäisen keskustelun jälkeen lasken, kuinka usein tekoäly mainitsee sinut ja kilpailijasi.", price: "90 € / h + alv" },
            { title: "Konsultointi", body: "Käymme yhdessä läpi, miten lisäät näkyvyyttäsi analyysin pohjalta. Autan halutessasi sinua myös ottamaan oman brändisi hallintaan tekoälyn avulla.", price: "90 € / h + alv" },
            { title: "Jatkuva mittaus ja toimintaohjeet", body: "Näet kuukausittain, miten näkyvyytesi ja kilpailija-asetelma muuttuvat, ja saat toimintaohjeet, joilla pidät näkyvyytesi korkealla.", price: "190 € / kk + alv" },
          ],
        },
      },
      next: {
        lead: "Selvitetään, miten brändisi saa näkyvyyttä tekoälyn vastauksissa.",
        body: "Ensimmäisessä keskustelussa käymme läpi",
        steps: [
          { title: "Tavoitteesi", body: "Keitä ostajia haluat tavoittaa ja millaisia yhteydenottoja haluat saada?" },
          { title: "Nykytilanteesi", body: "Missä vaiheessa brändisi, verkkosivustosi ja lähteesi ovat nyt?" },
          { title: "Kilpailijasi", body: "Keiden kanssa kilpailet näkyvyydestä omalla alallasi?" },
        ],
      },
      request: { label: "Varaa ilmainen keskustelu" },
    },
    caseStudy: {
      cardLink: "Lue case →",
      title: "Istuvan kansanedustajan vaalistrategia vuoden 2027 eduskuntavaaleihin.",
      pendingLabel: "Täydennetään",
      situation: { heading: "Lähtötilanne", pending: "2–3 riviä: istuva kansanedustaja, uudelleenvalintakampanja, mikä huoletti." },
      solution: { heading: "Ratkaisu" },
      changed: { heading: "Tulokset", pending: "Mitä kampanja teki toisin löydösten takia." },
      quote: { heading: "Kansanedustajan sanoin", pending: "Anonyymi lainaus, jos kansanedustaja sallii." },
      cta: "Haluatko tietää, mihin sinun kannattaa keskittyä?",
      terms: [{ label: "Hinta", value: "2 000 € + alv" }, { label: "Kesto", value: "1 kk" }],
      urgency: "Soita, niin käydään tilanteesi läpi.",
      callLabel: "Soita",
      emailLabel: "Sähköposti",
    },
    background: [
      "10 vuotta ohjelmistokehitystä. Vetänyt projektitiimejä ja toimittanut tekoälyratkaisuja yli kymmenelle suuryritykselle.",
      "3 vuotta tekoälyagenttien rakentamista ja käyttöä päivittäisessä työssä.",
    ],
    quote: {
      text: "Sparrauskumppani uusiin teknologioihin ja muutokseen liittyvissä strategisissa keskusteluissa.",
      source: "Vesa Syrjäkari, entinen VP, Innofactor (käännös)",
    },
    contactHeading: "Yhteystiedot",
    facts: [
      { label: "Puhelin", ...PHONE },
      { label: "Sähköposti", ...EMAIL },
      { label: "Sijainti", value: "Helsinki – Firenze" },
      { label: "Y-tunnus", value: BUSINESS_ID },
      { label: "LinkedIn", ...LINKEDIN },
    ],
  },
  it: {
    role: "GEO e branding per l’IA.",
    places: "Helsinki – Firenze",
    codeOfConduct: "Codice di condotta sull’IA",
    legal: "Note legali",
    privacyLink: "Privacy",
    privacy: {
      title: "Informativa sulla privacy",
      intro: "Questo sito non usa cookie e non salva nulla sul tuo dispositivo.",
      sections: [
        { heading: "Hosting", text: "Questo sito è ospitato da Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Quando visiti il sito, Vercel tratta automaticamente nei log del server dati tecnici come il tuo indirizzo IP e le informazioni sul browser, per finalità di sicurezza e di erogazione del sito. Base giuridica: legittimo interesse al funzionamento sicuro e affidabile del sito (art. 6, par. 1, lett. f) del GDPR). Ciò può comportare il trasferimento di dati negli Stati Uniti; Vercel è certificata ai sensi del Data Privacy Framework UE–USA e si applica il relativo accordo sul trattamento dei dati." },
        { heading: "Statistiche delle visite", text: "Raccogliamo statistiche d’uso anonime, come le pagine visitate, la posizione approssimativa e il tipo di dispositivo, per capire come viene usato il sito. Gli indirizzi IP non vengono conservati. Le statistiche sono conservate nell’UE e cancellate dopo 12 mesi. Base giuridica: legittimo interesse (art. 6, par. 1, lett. f) del GDPR)." },
        { heading: "Contatti", text: "Se ci scrivi un’email o ci telefoni, i tuoi dati sono usati solo per gestire la tua richiesta (art. 6, par. 1, lett. b) del GDPR)." },
        { heading: "I tuoi diritti", text: "Hai il diritto di accedere ai tuoi dati personali, di chiederne la rettifica o la cancellazione, di opporti al loro trattamento e di proporre reclamo a un’autorità di controllo." },
      ],
      party: { heading: "Titolare del trattamento", lines: ["Sassosa Consulting (Josua Kiviranta)", "Codice identificativo d’impresa (Y-tunnus) 3127895-3", "Helsinki – Firenze", EMAIL.value] },
    },
    elections: {
      headTitle: "Elezioni parlamentari finlandesi 2027: visibilità dei candidati nelle risposte dell’IA",
      lead: "Josua Kiviranta misura quanto spesso ChatGPT e Claude nominano un candidato alle elezioni parlamentari finlandesi 2027 rispetto agli altri della circoscrizione.",
      urgency: "Elezioni il 18 aprile 2027 · L’IA si aggiorna con ritardo",
      title: "L’IA ti nomina quando un elettore chiede dei candidati della tua circoscrizione?",
      answer: "Probabilmente di rado, a meno che tu non sia già un brand riconoscibile per l’IA, facile da trovare o comunque noto.",
      topic: "elezioni parlamentari finlandesi 2027",
      question: {
        title: "Gli elettori chiedono all’IA.",
        theme: "L’imprenditorialità è il tema più comune tra i candidati di Helsinki: 39 candidati lo citano sulle proprie pagine.",
        asked: "All’IA sono state poste 20 domande sui candidati che promuovono l’imprenditorialità, ciascuna formulata in due modi diversi.",
        missedLead: "Di questi 39 candidati",
        of: 39,
        missed: [{ ai: "Claude", text: "non li ha mai nominati", n: 24 }, { ai: "ChatGPT", text: "non li ha mai nominati", n: 29 }],
      },
      measured: { title: "Misurato: circoscrizione di Helsinki, novembre 2026" },
      offer: {
        lead: "Report settimanale: così entri nelle risposte dell’IA prima del giorno delle elezioni.",
        label: "Le tre parti del report · senza impegno",
        steps: [
          { title: "Quadro della situazione", body: "Quanto spesso l’IA nomina te e i tuoi concorrenti sui tuoi temi." },
          { title: "Istruzioni per i collaboratori", body: "Istruzioni settimanali per i tuoi collaboratori: cosa pubblicare sulle tue pagine e dove altri dovrebbero scrivere di te." },
          { title: "Temi elettorali emergenti", body: "Nuovi temi in cui nessuno compare ancora, e occasioni per farti riconoscere come il loro rappresentante nelle risposte dell’IA." },
        ],
        price: "190 € / mese + IVA",
        extra: "Vuoi che faccia io le modifiche? Produco il materiale e le modifiche al tuo sito alla tariffa di consulenza di 90\u00a0€\u00a0/\u00a0ora\u00a0+\u00a0IVA.",
      },
      independenceLabel: "Indipendente",
      independence: ["Lo stesso servizio e gli stessi prezzi per i candidati di ogni partito.", "Non sono iscritto ad alcun partito.", "I nomi dei miei clienti restano confidenziali."],
    },
    problem: "Prima di decidere, si chiede all’IA.",
    offer: "Ti aiuto a comparire nelle risposte dell’IA.",
    moreServices: [
      { title: "Quadro della situazione e decisioni", body: "Costruisco il quadro della situazione e ti aiuto a decidere su cosa concentrarti per raggiungere i tuoi obiettivi.", case: true },
      // Held back for now (owner, 2026-11-12):
      // { title: "Gestisci il tuo sito", body: "Ti insegno ad aggiornare il tuo sito, ottimizzato per le ricerche con l’IA, senza un webmaster." },
    ],
    clientsHeading: "Referenze",
    clients: [
      { name: "Haka-Wood", year: "2026", logo: { src: "/hakawood-logo.svg", href: "https://www.haka-wood.fi/" } },
      {
        name: "Parlamentare finlandese in carica",
        year: "2026",
        findings: [],
      },
    ],
    backgroundHeading: "Formazione ed esperienza",
    navElectionsPage: "Elezioni finlandesi 2027",
    navServicesPage: "Servizi e prezzi",
    navArticlesPage: "Articoli",
    articles: {
      headTitle: "Articoli: visibilità nelle risposte dell’IA",
      title: "Articoli",
      headDescription: "Josua Kiviranta scrive di come l’IA trova e nomina aziende e singole persone, sulla base di dati misurati.",
      lead: "Scrivo di come l’IA trova e nomina aziende e singole persone, sulla base di dati misurati.",
      published: "Pubblicato",
      inFinnish: "In finlandese",
      named: "ha nominato",
      tail: "Menzioni per candidato in 10 risposte",
      none: "{n} candidati: nessuna menzione",
      figureSource: "Misurazione propria, novembre 2026 · 20 domande · circoscrizione di Helsinki",
    },
    aiUse: {
      label: "Gli elettori usano l’IA",
      figures: [
        { n: "46 %", text: "degli elettori israeliani ha usato l’IA per conoscere partiti e candidati o per scegliere, nelle elezioni della Knesset di ottobre 2026.", source: { label: "Università Bar-Ilan, ottobre 2026", href: "https://www.jwire.com.au/israeli-voters-ask-ai-how-to-vote-but-few-trust-the-answers/" } },
        { n: "8–40 %", text: "degli adulti statunitensi ha cercato informazioni elettorali con l’IA prima delle elezioni di metà mandato 2026, a seconda di come è stata posta la domanda.", source: { label: "Università di Princeton, novembre 2026", href: "https://elections.citp.princeton.edu/2026/11/09/what-does-chatgpt-say-about-the-election-it-depends-on-whos-asking/" } },
      ],
      closing: "La Finlandia vota il 18 aprile 2027. Quando un elettore chiede all’IA, la risposta nasce da ciò che l’IA trova in rete.",
    },
    services: {
      headTitle: "Servizi e prezzi: GEO e visibilità nelle risposte dell’IA",
      lead: "Josua Kiviranta: analisi di settore e consulenza 90 € / ora + IVA, misurazione continua della visibilità nelle risposte dell’IA 190 € / mese + IVA.",
    },
    visibility: {
      summary: "Se l’IA non ti trova, raccomanda un tuo concorrente.",
      measured: {
        own: {
          live: "Il candidato al {rank}º posto è nominato in media {n} volte su 100 risposte.",
          liveOne: "Il candidato al {rank}º posto è nominato in media {n} volta su 100 risposte.",
          typical: "Il candidato tipico è nominato **{n} volte** su 100 risposte.",
          liveZero: "Il candidato al {rank}º posto non è nominato nemmeno una volta su 100 risposte.",
          first: "**{x} volte più spesso** del candidato tipico.",
        },
        tail: { y: "Menzioni nelle risposte dell’IA", left: "Molte menzioni", right: "Poche menzioni", most: "La maggior parte delle opzioni è menzionata di rado", here: "Vuoi essere tra le poche opzioni menzionate spesso" },
        study: { title: "Esempio: elezioni parlamentari finlandesi 2027", players: "{n} candidati misurati", intro: "A ChatGPT e Claude sono state poste {n} domande sui candidati della circoscrizione di Helsinki, senza nominare alcun candidato nelle domande." },
      },
      sample: {
        label: "Esempio: misurazione continua e linee guida",
        basis: "La tua visibilità in {n} risposte.",
        rivals: ["Concorrente A", "Concorrente B", "Concorrente C"],
        you: "Tu",
        ask: "Compari negli argomenti che contano per te?",
        legend: "Per ogni argomento si pongono domande ben definite a diversi modelli di IA.",
        none: "Nessuna menzione",
        questions: ["Argomento 1", "Argomento 2", "Argomento 100"],
        guide: {
          lead: "Linee guida mensili basate su un’analisi più approfondita del panorama competitivo",
          note: "Puoi affidarle a un’IA o a un tuo collaboratore perché le metta in pratica.",
          doForYou: "Vuoi che faccia io le modifiche? Produco il materiale e le modifiche al tuo sito alla tariffa di consulenza di 90\u00a0€\u00a0/\u00a0ora\u00a0+\u00a0IVA.",
          items: ["Cosa aggiungere o cambiare nelle tue pagine.", "Dove altri dovrebbero citarti.", "Cosa pubblicare come prossimo passo, e su quale argomento.", "Dove i tuoi concorrenti ti superano ora."],
        },
        weekly: {
          label: "Servizi e prezzi senza impegno",
          lead: "Ti aiuto a comparire nelle risposte dell’IA.",
          steps: [
            { title: "Analisi di settore", body: "Dopo il primo colloquio, misuro quanto spesso l’IA nomina te e i tuoi concorrenti.", price: "90 € / ora + IVA" },
            { title: "Consulenza", body: "Vediamo insieme come aumentare la tua visibilità in base all’analisi. Se lo desideri, ti aiuto anche a prendere il controllo del tuo brand con l’aiuto dell’IA.", price: "90 € / ora + IVA" },
            { title: "Misurazione continua e linee guida", body: "Ogni mese vedi come cambiano la tua visibilità e il quadro competitivo, con le indicazioni per mantenerla alta.", price: "190 € / mese + IVA" },
          ],
        },
      },
      next: {
        lead: "Chiariamo come il tuo brand ottiene visibilità nelle risposte dell’IA.",
        body: "Nel primo colloquio vediamo insieme",
        steps: [
          { title: "Il tuo obiettivo", body: "Quali acquirenti vuoi raggiungere e quali richieste vuoi ricevere?" },
          { title: "La tua situazione attuale", body: "A che punto sono oggi il tuo brand, il tuo sito e le tue fonti?" },
          { title: "I tuoi concorrenti", body: "Con quali operatori del tuo settore competi per la visibilità?" },
        ],
      },
      request: { label: "Prenota un colloquio gratuito" },
    },
    caseStudy: {
      cardLink: "Leggi il caso →",
      title: "La strategia elettorale di un parlamentare in carica per le elezioni politiche del 2027.",
      pendingLabel: "Da scrivere",
      situation: { heading: "Il punto di partenza", pending: "2–3 righe: un parlamentare in carica, una campagna di rielezione, cosa lo preoccupava." },
      solution: { heading: "La soluzione" },
      changed: { heading: "I risultati", pending: "Cosa ha fatto di diverso la campagna grazie ai risultati." },
      quote: { heading: "Nelle parole del parlamentare", pending: "Una citazione anonima, se il parlamentare la consente." },
      cta: "Vuoi sapere su cosa dovresti concentrarti?",
      terms: [{ label: "Prezzo", value: "2.000 € + IVA" }, { label: "Durata", value: "1 mese" }],
      urgency: "Chiama, e vediamo insieme la tua situazione.",
      callLabel: "Chiama",
      emailLabel: "Email",
    },
    background: [
      "10 anni di sviluppo software. Ha guidato team di progetto e realizzato soluzioni di IA per più di dieci grandi aziende.",
      "3 anni a costruire agenti IA e a usarli nel lavoro quotidiano.",
    ],
    quote: {
      text: "Un interlocutore nelle discussioni strategiche su tecnologie emergenti e trasformazione.",
      source: "Vesa Syrjäkari, ex VP, Innofactor (traduzione)",
    },
    contactHeading: "Contatti",
    facts: [
      { label: "Telefono", ...PHONE },
      { label: "Email", ...EMAIL },
      { label: "Sede", value: "Helsinki – Firenze" },
      { label: "Codice identificativo d’impresa (Y-tunnus)", value: BUSINESS_ID },
      { label: "LinkedIn", ...LINKEDIN },
    ],
  },
};
