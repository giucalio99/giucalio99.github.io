/**
 * NEWS / ATTIVITÀ RECENTI
 * Ordina dalla più recente alla più vecchia: la Home mostra le prime 4,
 * la pagina News le mostra tutte.
 * Testi in due lingue: { en: "...", it: "..." } (una stringa semplice vale per entrambe).
 * La categoria si traduce da sola (src/i18n/ui.ts, chiavi "news.cat.*").
 */
import type { Localized } from "../i18n/utils";

export interface NewsItem {
  date: Localized; // testo libero, es. { en: "March 2026", it: "Marzo 2026" }
  year: string;
  category: "Paper" | "Preprint" | "Talk" | "Visit" | "Award" | "Teaching" | "Other";
  title: Localized;
  summary: Localized;
  venue?: Localized;
  image?: string; // percorso dentro /public
  link?: { label: Localized; href: string };
}

export const newsItems: NewsItem[] = [
  {
    date: { en: "November 2026", it: "Novembre 2026" },
    year: "2026",
    category: "Other",
    title: {
      en: "Third IPROP annual meeting in Bologna",
      it: "Terzo meeting annuale di IPROP a Bologna",
    },
    venue: "Università di Bologna",
    summary: {
      en: "The IPROP consortium met on 5-6 "
        + "November 2026 at the University of Bologna "
        + "to review the project's progress and plan "
        + "the next steps in ionic propulsion for "
        + "atmospheric flight. Discussions covered the "
        + "design, production and testing of an ionic "
        + "airship demonstrator, thruster performance "
        + "under different environmental conditions, "
        + "and the conceptual design of a full-scale "
        + "stratospheric airship.",
      it: "Il consorzio IPROP si è riunito il 5-6 "
        + "novembre 2026 all'Università di Bologna "
        + "per fare il punto sui progressi del progetto e "
        + "pianificare i prossimi passi della propulsione "
        + "ionica per il volo in atmosfera. Si è discusso "
        + "di progettazione, produzione e collaudo di un "
        + "dirigibile dimostratore a propulsione ionica, "
        + "delle prestazioni dei propulsori in diverse "
        + "condizioni ambientali e del progetto concettuale "
        + "di un dirigibile stratosferico in scala reale.",
    },
    image: "images/news/iprop_meeting_bologna.jfif",
    link: {
      label: { en: "LinkedIn post", it: "Post su LinkedIn" },
      href: "https://www.linkedin.com/posts/"
        + "iprop-project-a4377129b_iprop-ionicpropulsion-"
        + "zeroemissions-share-7528069157481918465-CL2Z",
    },
  },
  {
    date: { en: "October 2026", it: "Ottobre 2026" },
    year: "2026",
    category: "Preprint",
    title: "A Macroscopic Model of Bipolar Corona "
      + "Discharges for Ionic Thrusters Simulation",
    venue: { en: "arXiv preprint", it: "Preprint arXiv" },
    summary: {
      en: "We present a reduced model of bipolar "
        + "corona discharge, coupled to the "
        + "Navier-Stokes equations, for the simulation "
        + "of electro-aero-dynamic thrusters. Implemented "
        + "in a finite element code based on deal.II, it "
        + "handles multi-stage thrusters with alternating "
        + "polarity and automatically detects the ignition "
        + "pattern when several emitters are present. "
        + "Validation against previous experimental and "
        + "numerical studies shows good predictive "
        + "capability.",
      it: "Presentiamo un modello ridotto di scarica a "
        + "corona bipolare, accoppiato alle equazioni di "
        + "Navier-Stokes, per la simulazione di propulsori "
        + "elettro-aerodinamici. Implementato in un codice "
        + "agli elementi finiti basato su deal.II, gestisce "
        + "propulsori multistadio a polarità alternata e "
        + "individua automaticamente lo schema di innesco "
        + "quando sono presenti più emettitori. Il confronto "
        + "con precedenti studi sperimentali e numerici ne "
        + "mostra una buona capacità predittiva.",
    },
    image: "images/news/velocity_15kV_arifoil_streamlines.png",
    link: {
      label: { en: "Read the preprint", it: "Leggi il preprint" },
      href: "https://arxiv.org/abs/2610.38556",
    },
  },
  {
    date: { en: "September 2026", it: "Settembre 2026" },
    year: "2026",
    category: "Paper",
    title: "Numerical Schemes for Efficient "
      + "Simulation of Bipolar Corona Discharge",
    venue: "IEEE Transactions on Magnetics",
    summary: {
      en: "Within the IPROP project, we develop "
        + "efficient numerical techniques to predict "
        + "the performance of complex electrode "
        + "geometries in ionic air-breathing "
        + "propulsion, enabling simulations to serve "
        + "as a practical design tool. We describe "
        + "the modeling assumptions and algorithms "
        + "behind our simulation code and assess its "
        + "accuracy and efficiency on large 2D and "
        + "3D propeller geometries.",
      it: "Nell'ambito del progetto IPROP sviluppiamo "
        + "tecniche numeriche efficienti per prevedere "
        + "le prestazioni di geometrie di elettrodi "
        + "complesse nella propulsione ionica ad aria, "
        + "così che le simulazioni diventino un vero "
        + "strumento di progettazione. Descriviamo le "
        + "ipotesi modellistiche e gli algoritmi del "
        + "nostro codice di simulazione e ne valutiamo "
        + "accuratezza ed efficienza su grandi geometrie "
        + "di propulsori 2D e 3D.",
    },
    image: "images/news/3D_perpendicular_electric.png",
    link: {
      label: { en: "Read the paper", it: "Leggi l'articolo" },
      href: "https://doi.org/10.1109/TMAG.2026.3731808",
    },
  },
  {
    date: { en: "June 2026", it: "Giugno 2026" },
    year: "2026",
    category: "Paper",
    title: "Hierarchical multiscale modeling of "
      + "positive corona discharges",
    venue: "Journal of Electrostatics, vol. 141",
    summary: {
      en: "New paper published in the Journal of "
        + "Electrostatics, presenting a hierarchical "
        + "approach that allows to replace the ionization process with appropriate boundary conditions used by a corona model solving the drift region."
        + " We refer to this model as macro-scale, since it does not solve the ionization region. The boundary "
        + "conditions come from 1D full-scale "
        + "computations that on the contrary resolve the plasma region near "
        + "the emitter. Results agree with experimental "
        + "data and analytical models.",
      it: "Nuovo articolo pubblicato sul Journal of "
        + "Electrostatics, che presenta un approccio "
        + "gerarchico in cui il processo di ionizzazione è "
        + "sostituito da opportune condizioni al contorno, "
        + "usate da un modello di corona che risolve la "
        + "regione di deriva. Chiamiamo questo modello "
        + "macro-scala, perché non risolve la regione di "
        + "ionizzazione. Le condizioni al contorno derivano "
        + "da calcoli 1D a scala completa che, al contrario, "
        + "risolvono la regione di plasma vicino all'emettitore. "
        + "I risultati concordano con i dati sperimentali e "
        + "con i modelli analitici.",
    },
    image: "images/news/zoomEmitter_Rainbow.png",
    link: {
      label: { en: "Read the article", it: "Leggi l'articolo" },
      href: "https://doi.org/10.1016/j.elstat.2026.104291",
    },
  },
  {
    date: { en: "May 2026", it: "Maggio 2026" },
    year: "2026",
    category: "Talk",
    title: "Corona Discharges: Modeling and "
      + "Applications in Ionic Propulsion",
    venue: { en: "PYSANUM Seminars, University of Pisa", it: "Seminari PYSANUM, Università di Pisa" },
    summary: {
      en: "Invited seminar introducing corona "
        + "discharges and their role in ionic thrusters. "
        + "The talk covers mathematical models at "
        + "different levels of approximation, spatial "
        + "discretization techniques for strongly "
        + "drift-dominated regimes, and the coupling "
        + "with fluid dynamics to predict thrust. "
        + "Part of the IPROP project at Politecnico "
        + "di Milano.",
      it: "Seminario su invito che introduce le scariche "
        + "a corona e il loro ruolo nei propulsori ionici. "
        + "Il seminario tratta i modelli matematici a "
        + "diversi livelli di approssimazione, le tecniche "
        + "di discretizzazione spaziale per regimi "
        + "fortemente dominati dalla deriva e "
        + "l'accoppiamento con la fluidodinamica per "
        + "prevedere la spinta. Nell'ambito del progetto "
        + "IPROP al Politecnico di Milano.",
    },
    image: "images/news/pysanum.png",
    link: {
      label: { en: "Slides", it: "Slide" },
      href: "https://pysanum.dm.unipi.it/wp-content/"
        + "uploads/2026/07/2026-05-21_Calio.pdf",
    },
  },
    {
    date: {
      en: "January-April 2026",
      it: "Gennaio-Aprile 2026",
    },
    year: "2026",
    category: "Visit",
    title: {
      en: "Research visit at CNRS-IMFT, Toulouse",
      it: "Periodo di ricerca al CNRS-IMFT, Tolosa",
    },
    venue: "Institut de Mécanique des Fluides "
      + "de Toulouse (CNRS-IMFT)",
    summary: {
      en: "I spent a research visit at the Institut "
        + "de Mécanique des Fluides de Toulouse "
        + "(CNRS-IMFT), working with Franck "
        + "Plouraboué.",
      it: "Ho trascorso un periodo di ricerca "
        + "all'Institut de Mécanique des Fluides de "
        + "Toulouse (CNRS-IMFT), lavorando con Franck "
        + "Plouraboué.",
    },
  },
  {
    date: { en: "November 2025", it: "Novembre 2025" },
    year: "2025",
    category: "Other",
    title: {
      en: "Second IPROP annual meeting at the "
        + "von Karman Institute",
      it: "Secondo meeting annuale di IPROP al "
        + "von Karman Institute",
    },
    venue: "von Karman Institute for Fluid Dynamics",
    summary: {
      en: "The IPROP consortium gathered for its "
        + "second annual meeting, marking the halfway "
        + "point of the project. After two years of "
        + "solid results, the team enters the next "
        + "phase: developing the prototype of an "
        + "ion-propelled airship.",
      it: "Il consorzio IPROP si è riunito per il "
        + "secondo meeting annuale, a metà del progetto. "
        + "Dopo due anni di risultati solidi, il gruppo "
        + "entra nella fase successiva: lo sviluppo del "
        + "prototipo di un dirigibile a propulsione ionica.",
    },
    image: "images/news/iprop_meeting_vki.jfif",
    link: {
      label: { en: "LinkedIn post", it: "Post su LinkedIn" },
      href: "https://www.linkedin.com/posts/"
        + "iprop-project-a4377129b_the-european-iprop-"
        + "project-has-reached-the-ugcPost-"
        + "7398662877102014464-rBah",
    },
  },
    {
    date: {
      en: "June-July 2025",
      it: "Giugno-Luglio 2025",
    },
    year: "2025",
    category: "Talk",
    title: {
      en: "A Parallel Finite Element Solver for "
        + "the Simulations of Ionic Thrusters",
      it: "A Parallel Finite Element Solver for "
        + "the Simulations of Ionic Thrusters",
    },
    venue: "EUCASS 2025, Rome",
    summary: {
      en: "I presented a parallel finite element "
        + "solver, built on the deal.II library, for "
        + "the simulation of ionic thrusters. It "
        + "solves the stationary corona problem, "
        + "one-way coupled to the incompressible "
        + "Navier-Stokes equations, with a control "
        + "volume finite element method for charge "
        + "conservation. Ion generation is modeled "
        + "through a boundary condition at the "
        + "emitters. The solver is validated against "
        + "the literature and shows the non-stationary "
        + "nature of the airflow.",
      it: "Ho presentato un solutore parallelo agli "
        + "elementi finiti, basato sulla libreria "
        + "deal.II, per la simulazione dei propulsori "
        + "ionici. Risolve il problema corona "
        + "stazionario, accoppiato in un solo verso "
        + "alle equazioni di Navier-Stokes "
        + "incomprimibili, con un metodo agli elementi "
        + "finiti a volumi di controllo per la "
        + "conservazione della carica. La generazione "
        + "di ioni è modellata con una condizione al "
        + "contorno sugli emettitori. Il solutore è "
        + "validato con la letteratura e mostra la "
        + "natura non stazionaria del flusso d'aria.",
    },
    link: {
      label: {
        en: "Conference paper",
        it: "Contributo in atti di convegno",
      },
      href: "https://www.eucass.eu/doi/EUCASS2025-683.pdf",
    },
  },
  {
    date: { en: "November 2024", it: "Novembre 2024" },
    year: "2024",
    category: "Other",
    title: {
      en: "First IPROP annual meeting in Toulouse",
      it: "Primo meeting annuale di IPROP a Tolosa",
    },
    venue: "Institut de Mécanique des Fluides "
      + "de Toulouse, CNRS",
    summary: {
      en: "The IPROP consortium met in Toulouse, "
        + "hosted by the CNRS partners, to mark one year "
        + "of research in ionic propulsion. The meeting "
        + "covered theoretical and numerical modeling, "
        + "the physics of ionic thrusters in laboratory "
        + "conditions, and testing under environmental "
        + "conditions. Next steps include an ionic "
        + "airship demonstrator and the conceptual "
        + "design of a full-scale stratospheric airship. "
        + "I took part in the meeting.",
      it: "Il consorzio IPROP si è riunito a Tolosa, "
        + "ospite dei partner del CNRS, per celebrare un "
        + "anno di ricerca sulla propulsione ionica. Il "
        + "meeting ha trattato la modellazione teorica e "
        + "numerica, la fisica dei propulsori ionici in "
        + "laboratorio e le prove in condizioni ambientali. "
        + "I prossimi passi comprendono un dirigibile "
        + "dimostratore a propulsione ionica e il progetto "
        + "concettuale di un dirigibile stratosferico in "
        + "scala reale. Ho partecipato al meeting.",
    },
    image: "images/news/iprop_meeting_toulouse.jfif",
    link: {
      label: { en: "LinkedIn post", it: "Post su LinkedIn" },
      href: "https://www.linkedin.com/posts/"
        + "iprop-project-a4377129b_iprop-innovation-"
        + "ionicpropulsion-share-7267903422434058242-8FpU",
    },
  },
  {
    date: { en: "June 2024", it: "Giugno 2024" },
    year: "2024",
    category: "Talk",
    title: {
      en: "Modeling of Ionic Thrusters in Atmosphere",
      it: "Modeling of Ionic Thrusters in Atmosphere",
    },
    venue: "MOX Seminars, Politecnico di Milano",
    summary: {
      en: "Electrohydrodynamic (EHD) thrusters have no "
        + "moving parts, offering long operation times, "
        + "low maintenance and low pollution for airships "
        + "and aircraft. To support their design, I "
        + "present a self-consistent 1D fluid model, "
        + "based on the Local Field Approximation, of "
        + "the non-thermal plasma in an axisymmetric "
        + "DC discharge, with focus on the ionization "
        + "region and boundary conditions. The solver "
        + "is implemented in MATLAB.",
      it: "I propulsori elettroidrodinamici (EHD) non "
        + "hanno parti mobili e garantiscono lunga "
        + "durata, bassa manutenzione e basso impatto "
        + "ambientale per dirigibili e velivoli. Per "
        + "supportarne la progettazione, presento un "
        + "modello fluido 1D autoconsistente, basato "
        + "sulla Local Field Approximation, del plasma "
        + "non termico in una scarica DC assialsimmetrica, "
        + "con attenzione alla regione di ionizzazione "
        + "e alle condizioni al contorno. Il solutore "
        + "è implementato in MATLAB.",
    },
    link: {
      label: {
        en: "Event page",
        it: "Pagina dell'evento",
      },
      href: "https://mox.polimi.it/mox-colloquia-seminars-"
        + "list/mox-seminars/?id_evento=2450",
    },
  },
  {
    date: { en: "November 2023", it: "Novembre 2023" },
    year: "2023",
    category: "Other",
    title: {
      en: "Kick-off meeting for the IPROP project",
      it: "Kick-off meeting del progetto IPROP",
    },
    venue: "IPROP project (EIC / EISMEA)",
    summary: {
      en: "IPROP (Ionic PROPulsion in Atmosphere) is "
        + "financed by the European Innovation Council "
        + "and SMEs Executive Agency. The consortium is "
        + "led by Politecnico di Milano and includes the "
        + "University of Bologna, KIT, TU Dresden, the "
        + "von Karman Institute, ISAE-SUPAERO, CNRS, "
        + "Aeronord, Solartronic and Fondazione "
        + "Politecnico di Milano, with the aim of "
        + "pushing the boundaries of the airship "
        + "systems industry.",
      it: "IPROP (Ionic PROPulsion in Atmosphere) è "
        + "finanziato dall'Agenzia esecutiva del Consiglio "
        + "europeo per l'innovazione e per le PMI (EISMEA). "
        + "Il consorzio è guidato dal Politecnico di Milano "
        + "e comprende l'Università di Bologna, KIT, "
        + "TU Dresden, il von Karman Institute, ISAE-SUPAERO, "
        + "CNRS, Aeronord, Solartronic e Fondazione "
        + "Politecnico di Milano, con l'obiettivo di "
        + "spingere oltre i limiti l'industria dei "
        + "sistemi a dirigibile.",
    },
    image: "images/news/iprop_kickoff.jfif",
    link: {
      label: { en: "LinkedIn post", it: "Post su LinkedIn" },
      href: "https://www.linkedin.com/posts/"
        + "iprop-project-a4377129b_ipropteam-"
        + "innovationleaders-share-7133738807354363904-O38y",
    },
  },
];
