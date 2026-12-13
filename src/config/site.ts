/**
 * ============================================================
 *  CONFIGURAZIONE GENERALE DEL SITO
 *  Quasi tutti i testi "fissi" stanno qui: modifica questo file
 *  per nome, ruolo, contatti, link e tema di default.
 *  Tutto ciò che è marcato TODO è un segnaposto da sostituire.
 * ============================================================
 */

import type { Localized } from "../i18n/utils";
import type { UIKey } from "../i18n/ui";

export type ThemeId = "midnight" | "paper" | "terminal" | "polimi";

/*
 * LINGUE: i testi che cambiano con la lingua si scrivono così:
 *     role: { en: "PhD Student", it: "Dottorando" }
 * Un testo scritto come stringa semplice ("Giuseppe Caliò") vale per entrambe.
 */

export const site = {
  // --- Identità -------------------------------------------------
  name: "Giuseppe Caliò", // TODO: verifica nome/cognome (accenti!)
  initials: "GC",
  //role: { en: "POSTDOCTORAL RESERACHER", it: "RICERCATORE POSTDOC" } as Localized, // mostrato sotto il nome nell'header
  //shortAffiliation: { en: "PostDoc, MOX - Polimi", it: "PostDoc, MOX - Polimi" } as Localized, // mostrato sotto il nome nell'header
  role: { en: "PhD Student", it: "Dottorando" } as Localized, // mostrato sotto il nome nell'header
  shortAffiliation: { en: "PhD Student, MOX - Polimi", it: "Dottorando, MOX - Polimi" } as Localized, // mostrato sotto il nome nell'header
  affiliation: {
    en: "MOX, Department of Mathematics, Politecnico di Milano",
    it: "MOX, Dipartimento di Matematica, Politecnico di Milano",
  } as Localized,
  address: {
    en: "Via Edoardo Bonardi 9, 20133 Milano, Italy",
    it: "Via Edoardo Bonardi 9, 20133 Milano, Italia",
  } as Localized,
  description: {
    en: "PhD Student at Politecnico di Milano working on ion propulsion, plasma modelling and high performance computing",
    it: "Dottorando al Politecnico di Milano: propulsione ionica, modellazione di plasmi e calcolo ad alte prestazioni",
  } as Localized,

  // --- Contatti -------------------------------------------------
  email: "giuseppe.calio@polimi.it", // TODO
  cvFile: "cv.pdf", // file dentro /public

  // Link esterni (footer + pagina Contact). Togli quelli che non usi.
  links: [
    { label: "GitHub", href: "https://github.com/giucalio99" },
    { label: "LinkedIn", href: "https://it.linkedin.com/in/giuseppecalio" },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=QqALy_sAAAAJ&hl=it" },
    { label: "ORCID", href: "https://orcid.org/0009-0004-6008-0919" },
  ],

  // --- Home: hero -----------------------------------------------
  photo: "images/profile-placeholder.svg", // dentro /public
  heroInterests: [
    { en: "Ionic Propulsion in Atmosphere", it: "Propulsione ionica in atmosfera" },
    { en: "Numerical Methods and Models for Low Temperature Plasmas", it: "Metodi numerici e modelli per plasmi a bassa temperatura" },
    { en: "Scientific Computing and High Performance Computing", it: "Calcolo scientifico e calcolo ad alte prestazioni" },
  ] as Localized[],

  // Un elemento = un paragrafo. I link si scrivono in HTML: <a href="URL">testo</a>
  heroBio: [
    {
      en: `I am a PhD student at
<a href="https://www.polimi.it/">Politecnico di Milano</a>,
working at <a href="https://mox.polimi.it/">MOX</a>,
the Laboratory for Modeling and Scientific Computing of the
<a href="https://www.mate.polimi.it/">Department of Mathematics</a>.
I completed my PhD at Politecnico di Milano under the supervision of
<a href="https://mox.polimi.it/people/people-details/?id_staff=143&nome_staff=Paolo%20Barbante6">Paolo Barbante</a>,
co-supervised by
<a href="https://mox.polimi.it/people-detail/?id=290">Carlo de Falco</a> and
<a href="https://mox.polimi.it/people-detail/?id=96">Lorenzo Valdettaro</a>.`,
      it: `Sono dottorando al
<a href="https://www.polimi.it/">Politecnico di Milano</a>,
presso il <a href="https://mox.polimi.it/">MOX</a>,
il Laboratorio di Modellistica e Calcolo Scientifico del
<a href="https://www.mate.polimi.it/">Dipartimento di Matematica</a>.
Ho conseguito il dottorato al Politecnico di Milano sotto la supervisione di
<a href="https://mox.polimi.it/people/people-details/?id_staff=143&nome_staff=Paolo%20Barbante6">Paolo Barbante</a>,
con la co-supervisione di
<a href="https://mox.polimi.it/people-detail/?id=290">Carlo de Falco</a> e
<a href="https://mox.polimi.it/people-detail/?id=96">Lorenzo Valdettaro</a>.`,
    },
    {
      en: `My doctoral work was carried out within the Horizon Europe EIC Pathfinder project
<a href="https://www.iprop-project.eu/">IPROP – Ionic PROPulsion in Atmosphere</a>,
coordinated by Politecnico di Milano, which aims to bring atmospheric
ion propulsion from early experiments to optimized propulsive units
and a demonstrator airship.`,
      it: `Il mio lavoro di dottorato si è svolto nell'ambito del progetto Horizon Europe EIC Pathfinder
<a href="https://www.iprop-project.eu/">IPROP – Ionic PROPulsion in Atmosphere</a>,
coordinato dal Politecnico di Milano, che punta a portare la propulsione
ionica in atmosfera dai primi esperimenti a unità propulsive ottimizzate
e a un dirigibile dimostratore.`,
    },
    {
      en: `My research focuses on the mathematical modelling and numerical
simulation of low temperature plasmas, with particular emphasis on the
ionic wind generated by corona discharges and its use for propulsion
in the atmosphere.`,
      it: `La mia ricerca riguarda la modellazione matematica e la simulazione
numerica dei plasmi a bassa temperatura, con particolare attenzione al
vento ionico generato dalle scariche a corona e al suo impiego per la
propulsione in atmosfera.`,
    },
  ] as Localized[],
  // Striscia di "meta-info" in fondo all'hero
  heroMeta: [
    { k: { en: "Currently", it: "Attualmente" }, v: "PostDoc, MOX - Polimi" },
    { k: { en: "Field", it: "Ambito" }, v: { en: "Applied Mathematics", it: "Matematica applicata" } },
    { k: { en: "Focus", it: "Focus" }, v: { en: "Low Temperature Plasma", it: "Plasmi a bassa temperatura" } },
    { k: { en: "Based in", it: "Sede" }, v: { en: "Milan, Italy", it: "Milano, Italia" } },
  ] as { k: Localized; v: Localized }[],

  // --- Home: call to action finale ------------------------------
  cta: {
    title: { en: "Working on something", it: "Stai lavorando a qualcosa di" } as Localized,
    highlight: { en: "interesting?", it: "interessante?" } as Localized,
    text: {
      en:
        "I am always looking for new collaborations " +
        "and opportunities on modeling and simulation " +
        "of low temperature plasmas, numerical methods " +
        "for PDEs, and high performance computing. " +
        "If you are interested in a collaboration, " +
        "project, or thesis supervision, " +
        "please get in touch!",
      it:
        "Sono sempre alla ricerca di nuove collaborazioni " +
        "e opportunità sulla modellazione e simulazione " +
        "di plasmi a bassa temperatura, metodi numerici " +
        "per EDP e calcolo ad alte prestazioni. " +
        "Se ti interessa una collaborazione, un progetto " +
        "o la supervisione di una tesi, scrivimi!",
    } as Localized,
  },

  publications: {
    title: { en: "My works", it: "I miei lavori" } as Localized,
    lead: {
      en: "Journal articles, conference papers and preprints.",
      it: "Articoli su rivista, contributi a conferenze e preprint.",
    } as Localized,
    image: "", // es. "images/publications-bg.jpg" (in /public); "" = nessuna immagine
  },
  // --- Tema -----------------------------------------------------
  // Tema usato di default. Opzioni: "midnight" | "paper" | "terminal" | "polimi"
  defaultTheme: "midnight" as ThemeId,
  // Mostra il selettore di tema nel footer (mettilo a false quando hai scelto).
  showThemePicker: true,

  // --- Lingue ---------------------------------------------------
  i18n: {
    defaultLang: "en" as "en" | "it", // lingua all'indirizzo principale; l'altra sta in /it/ (o /en/)
    browserRedirect: true, // prima visita con browser nell'altra lingua → versione in quella lingua
    switchInHeader: true, // tasto "EN | IT" in alto
    switchInFooter: true, // pulsanti "English / Italiano" in basso
  },
};

/** Voci del menu (ordine = ordine nel menu). L'etichetta viene da src/i18n/ui.ts. */
export const nav: { href: string; label: UIKey }[] = [
  { href: "/", label: "nav.home" },
  { href: "/research/", label: "nav.research" },
  { href: "/publications/", label: "nav.publications" },
  { href: "/teaching/", label: "nav.teaching" },
  { href: "/news/", label: "nav.news" },
  { href: "/contact/", label: "nav.contact" },
];

/** Temi disponibili (etichetta mostrata nel selettore). */
export const themes: { id: ThemeId; label: string }[] = [
  { id: "midnight", label: "Midnight" },
  { id: "paper", label: "Paper" },
  { id: "terminal", label: "Terminal" },
  { id: "polimi", label: "Polimi" },
];
