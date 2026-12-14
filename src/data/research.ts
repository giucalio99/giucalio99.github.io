/**
 * AREE DI RICERCA  (▼ NUOVO: testi in due lingue → { en: "...", it: "..." })
 * Usate sia nelle card della Home ("What I work on") sia nella pagina Research.
 * - tag: etichetta breve (anche sulle keyword delle pubblicazioni)
 * - keyword: parola da scrivere nel campo `keywords` del .bib per collegare
 *            una pubblicazione a quest'area (NON si traduce)
 * - summary: testo breve per la card in Home
 * - body: paragrafi per la pagina Research
 * - image: percorso dentro /public (lascia "" per usare un riquadro decorativo)
 */
import type { Localized } from "../i18n/utils";

export interface ResearchArea {
  id: string;
  tag: Localized;
  keyword: string; // es. "ehd": usata in publications.bib -> keywords = {ehd}
  title: Localized;
  summary: Localized;
  body: Localized[];
  image?: string;
  caption?: Localized; // didascalia sotto immagine/video; assente = nessuna3  
  imageAspect?: string; // proporzioni del riquadro: "16/9", "3/2", "1/1"…; assente = "4/3"
}

export const researchAreas: ResearchArea[] = [
  {
    id: "area-1",
    tag: { en: "Ionic propulsion", it: "Propulsione ionica" },
    keyword: "EHD",
    title: {
      en: "Ionic propulsion in atmosphere",
      it: "Propulsione ionica in atmosfera",
    },
    summary: {
      en: "I model and simulate electrohydrodynamic "
        + "thrusters, which generate thrust without "
        + "moving parts through corona discharges in "
        + "air.",
      it: "Modello e simulo propulsori "
        + "elettroidrodinamici, che generano spinta "
        + "senza parti mobili attraverso scariche "
        + "corona in aria.",
    },
    body: [
      {
        en: "Electrohydrodynamic (EHD) propulsive systems could "
          + "represent a cross-cutting technology for a new "
          + "generation of airships and aircraft. These "
          + "thrusters are characterized by propulsive units "
          + "without moving mechanical parts, therefore having "
          + "extremely long operation times, low maintenance "
          + "and very low environmental impact. An ionic "
          + "thruster is based on a direct current (DC) corona "
          + "discharge that generates an ionic wind, which in "
          + "turn produces the required thrust. The physical "
          + "process underlying the plasma generation in a "
          + "corona discharge is the ionization of air "
          + "molecules induced by a strong electric field. The "
          + "simulation of these devices requires a "
          + "multiphysics approach to account for the mutual "
          + "interaction between the generated non-thermal "
          + "plasma and the airflow.",
        it: "I propulsori a vento di ioni possono rappresentare "
          + "una svolta tecnologica per una nuova generazione "
          + "di dirigibili e aeromobili. Questi motori sono "
          + "caratterizzati da unità propulsive prive di parti "
          + "meccaniche in movimento e pertanto, si prestano a "
          + "tempi di esercizio lunghi, con scarsa manutenzione "
          + "e un basso impatto ambientale. Un motore ionico "
          + "basa il suo funzionamento su una scarica a corona "
          + "in corrente continua, che genera il vento ionico "
          + "e come conseguenza una spinta. Il meccanismo "
          + "fisico sottostante la generazione di plasma in una "
          + "scarica è la ionizzazione delle molecole di aria "
          + "indotta da un campo elettrico estremamente "
          + "elevato. La simulazione di questi dispositivi "
          + "richiede un approccio multifisico per poter tenere "
          + "correttamente in considerazione della interazione "
          + "reciproca tra il plasma freddo e il flusso d'aria.",
      },
      {
        en: "I work on the coupling of corona discharge "
          + "models with fluid dynamics to predict "
          + "thrust, for complex 2D and 3D electrode "
          + "layouts and multi-stage configurations.",
        it: "Mi occupo dell'accoppiamento tra modelli di "
          + "scarica corona e fluidodinamica per "
          + "predire la spinta, in layout di elettrodi "
          + "complessi 2D e 3D e configurazioni "
          + "multistadio.",
      },
    ],
    image: "images/research/VideoSingleStage.mp4",
    caption: { en: "Number density of positive ions in an EHD thruster.", it: "Densità numerica di ioni positivi in un propulsore EHD." },
    imageAspect: "16/9",
  },
  {
    id: "area-2",
    tag: {
      en: "HPC and software",
      it: "HPC e software",
    },
    keyword: "HPC",
    title: {
      en: "Efficient software and high-performance "
        + "computing",
      it: "Software efficiente e calcolo ad alte "
        + "prestazioni",
    },
       summary: {
      en: "I write efficient, parallel scientific "
        + "software for plasma and fluid simulations, "
        + "combining numerical methods, solid "
        + "software engineering and high-performance "
        + "computing.",
      it: "Scrivo software scientifico efficiente e "
        + "parallelo per simulazioni di plasmi e "
        + "fluidi, unendo metodi numerici, buone "
        + "pratiche di ingegneria del software e "
        + "calcolo ad alte prestazioni.",
    },
    body: [
      {
        en: "My research is also about turning "
          + "numerical methods into fast and reliable "
          + "code. I write modern C++ for "
          + "distributed-memory parallel machines (MPI), "
          + "building on libraries such as deal.II, "
          + "PETSc and SUNDIALS for meshes, linear "
          + "and nonlinear solvers and stiff time "
          + "integration.",
        it: "La mia ricerca riguarda anche la "
          + "trasformazione dei metodi numerici in "
          + "codice veloce e affidabile. Scrivo C++ "
          + "moderno per macchine parallele a memoria "
          + "distribuita (MPI), appoggiandomi a "
          + "librerie come deal.II, PETSc e SUNDIALS "
          + "per mesh, solutori lineari e non lineari "
          + "e integrazione temporale di problemi "
          + "stiff.",
      },
      {
        en: "I pay attention to the whole life of a "
          + "code: modular design, verification with "
          + "manufactured solutions and convergence "
          + "studies, validation against experiments, "
          + "and documentation. Prototypes in MATLAB "
          + "are used to test ideas before moving to "
          + "production code.",
        it: "Mi occupo dell'intero ciclo di vita di "
          + "un codice: progettazione modulare, "
          + "verifica con soluzioni manufatte e studi "
          + "di convergenza, validazione con dati "
          + "sperimentali e documentazione. Uso "
          + "prototipi in MATLAB per testare le idee "
          + "prima di passare al codice di "
          + "produzione.",
      },
      {
        en: "The aim is software that is accurate, "
          + "parallel and efficient enough to be used "
          + "in a design-evaluate-modify loop on large "
          + "and complex geometries. My framework "
          + "ITHOR is the main example of this work.",
        it: "L'obiettivo è un software accurato, "
          + "parallelo ed efficiente abbastanza da "
          + "essere usato in un ciclo "
          + "progetta-valuta-modifica su geometrie "
          + "grandi e complesse. Il mio framework "
          + "ITHOR è l'esempio principale di questo "
          + "lavoro.",
      },
    ],
    image: "images/research/Logo.png",
    imageAspect: "1/1",
    /*caption: { en: "TODO: caption", it: "TODO: didascalia" },*/
  },
  {
    id: "area-3",
    tag: {
      en: "Plasma and Reduced models",
      it: "Modelli di plasma e ridotti",
    },
    keyword: "Modeling",
    title: {
      en: "Low Temperature plasma modeling",
      it: "Modelli di plasma a bassa temperatura",
    },
    summary: {
      en: "I develop, test and calibrate models of "
        + "low-temperature plasma corona discharges, "
        + "from detailed kinetic models, including "
        + "photoionization, to efficient reduced "
        + "models that reproduce the effects of the "
        + "ionization region at a fraction of the "
        + "computational cost.",
      it: "Sviluppo, testo e calibro modelli di "
        + "scariche corona in plasmi a bassa "
        + "temperatura, dai modelli cinetici "
        + "dettagliati, inclusa la fotoionizzazione, "
        + "ai modelli ridotti efficienti che "
        + "riproducono gli effetti della regione di "
        + "ionizzazione con una frazione del costo "
        + "computazionale.",
    },
       body: [
      {
        en: "At the finest scale, I solve full-scale "
          + "models of the discharge in a wire-in-cylinder "
          + "configuration. They combine drift-diffusion "
          + "transport of charged species with detailed "
          + "air chemistry and photoionization, described "
          + "either by PDE-based models or by asymptotic "
          + "expansions of the photoionization kernels. These models are suitable for different applications involng cold plasmas.",
        it: "Alla scala più fine risolvo modelli  "
          + "full-scale della scarica in configurazione "
          + "filo-cilindro. Combinano il trasporto "
          + "drift-diffusion delle specie cariche con "
          + "una chimica dettagliata dell'aria e con la "
          + "fotoionizzazione, descritta con modelli "
          + "basati su PDE o con espansioni asintotiche "
          + "dei kernel di fotoionizzazione. Questo tipo di modelli è adatto a diverse applicazioni che coinvolgono plasmi freddi.",
      },
      {
        en: "A macroscopic model "
          + "solves only the drift region and replaces "
          + "the ionization region with an injection "
          + "law at the emitter, exponential in the "
          + "local electric field, whose parameters are "
          + "calibrated on the full-scale results. This "
          + "allows non-uniform emission and reproduces "
          + "the onset of multiple emitters at reduced computational costs. This approach is suitable for corona discharges and EHD thrusters.",
        it: "Un modello "
          + "macroscopico risolve solo la regione di "
          + "deriva e sostituisce la regione di "
          + "ionizzazione con una legge di iniezione "
          + "sull'emettitore, esponenziale nel campo "
          + "elettrico locale, i cui parametri sono "
          + "calibrati sui risultati full-scale. Ciò "
          + "consente un'emissione non uniforme e "
          + "riproduce l'innesco di emettitori "
          + "multipli a un costo computazionale ridotto. Questo approccio è adatto a scariche corona e propulsori a vento di ioni.",
      },
      {
        en: "The models are verified and validated "
          + "against experimental data, including "
          + "different pressures and the measured "
          + "thrust of multi-stage configurations, and "
          + "are implemented in the ITHOR framework.",
        it: "I modelli sono verificati e validati con "
          + "dati sperimentali, anche a pressioni "
          + "diverse e sulla spinta misurata in "
          + "configurazioni multistadio, e sono "
          + "implementati nel framework ITHOR.",
      },
    ],
    image: "images/research/video_streamer.mp4",
    caption: { en: "Electron number density in a streamer discharge.", it: "Densità numerica di elettroni in una scarica streamer." },
    imageAspect: "16/9",
  },
];

/** Progetti / collaborazioni mostrati in fondo alla pagina Research (opzionale). */
export const projects: { name: Localized; description: Localized; href?: string, logo?: string }[] = [
  {
    name: {
      en: "IPROP - Ionic PROPulsion in Atmosphere",
      it: "IPROP - Ionic PROPulsion in Atmosphere",
    },
    description: {
      en: "European project funded by the European "
        + "Innovation Council and SMEs Executive "
        + "Agency (EISMEA), led by Politecnico di "
        + "Milano, which advances ionic propulsion "
        + "for atmospheric flight, from an ionic "
        + "airship demonstrator to the conceptual "
        + "design of a stratospheric airship. It "
        + "funds my doctoral scholarship.",
      it: "Progetto europeo finanziato dal Consiglio "
        + "europeo per l'innovazione e dall'Agenzia "
        + "esecutiva per le PMI (EISMEA), guidato dal "
        + "Politecnico di Milano, che porta avanti la "
        + "propulsione ionica per il volo in "
        + "atmosfera, da un dimostratore di dirigibile "
        + "ionico al progetto concettuale di un "
        + "dirigibile stratosferico. Finanzia la mia "
        + "borsa di dottorato.",
    },
    href: "https://www.iprop-project.eu/",
    logo: "/images/projects/iprop.png",
  },
  
];

/**
 * Software open source mostrati in fondo alla pagina Research (lascia [] per nascondere la sezione).
 * - image: logo o immagine dentro /public (es. "images/software/mio-codice.png"); "" = riquadro segnaposto
 * - code: link al codice (GitHub, GitLab…) — obbligatorio
 * - docs: documentazione (guida utente, sito di documentazione…) — facoltativo
 * - doxygen: riferimento del codice generato con Doxygen — facoltativo
 * - paper: articolo di presentazione — facoltativo
 * - extraLinks: altri pulsanti facoltativi, es. { label: { en: "Preprint", it: "Preprint" }, href: "..." }
 */
export interface Software {
  name: string;
  description: Localized;
  image?: string;
  tags?: string[];
  code: string;
  docs?: string;
  doxygen?: string;
  paper?: string;
  extraLinks?: { label: Localized; href: string }[];
}

export const software: Software[] = [
  {
    name: "ITHOR",
    description: {
      en: "ITHOR (Ionic THruster simulatOR) is an open "
        + "source integrated framework for modeling "
        + "plasma-fluid interactions arising in such "
        + "devices. ITHOR implements plasma models of "
        + "increasing complexity, together with the "
        + "incompressible Navier-Stokes equations for "
        + "the airflow modeling. Leveraging the deal.II "
        + "open-source framework, ITHOR provides "
        + "advanced features like automatic "
        + "differentiation, high order time "
        + "integration scheme, dynamic mesh "
        + "adaptation, different non-linear solver "
        + "for steady-state corona discharges and "
        + "fluid simulation.",
      it: "ITHOR (Ionic THruster simulatOR) è un "
        + "framework integrato open source per la "
        + "modellazione delle interazioni "
        + "plasma-fluido che si presentano in questi "
        + "dispositivi. ITHOR implementa modelli di "
        + "plasma di complessità crescente, insieme "
        + "alle equazioni di Navier-Stokes "
        + "incomprimibili per la modellazione del "
        + "flusso d'aria. Sfruttando il framework "
        + "open source deal.II, ITHOR offre "
        + "funzionalità avanzate come la "
        + "differenziazione automatica, schemi di "
        + "integrazione temporale di ordine elevato, "
        + "l'adattamento dinamico della mesh e "
        + "diversi solutori non lineari per le "
        + "scariche corona stazionarie e per la "
        + "simulazione fluidodinamica.",
    },
    image: "images/research/Logo.png",
    tags: ["C++", "deal.II", "MPI", "CVFEM-SG", "FEM"],
    code: "https://github.com/giucalio99/TODO",
    docs: "https://github.com/giucalio99/TODO", // es. pagina Doxygen; "" = nessun pulsante
    doxygen: "https://giucalio99.github.io/TODO", // es. pagina Doxygen; "" = nessun pulsante
    paper: "https://doi.org/...", // es. "https://doi.org/..."; "" = nessun pulsante
  },
    /**
     * 
     {
    name: "Corona Wire-in-Cylinder",
    description: {
      en: "MATLAB code for the 1D radial simulation of "
        + "positive DC corona discharges in dry air "
        + "in a wire-cylinder configuration. It "
        + "includes five plasma kinetic schemes, from "
        + "3 to 9 species, photoionization through a "
        + "Helmholtz-based model, and experimental "
        + "I-V data for validation. Released under "
        + "the Apache-2.0 license.",
      it: "Codice MATLAB per la simulazione radiale 1D "
        + "di scariche corona DC positive in aria "
        + "secca in configurazione filo-cilindro. "
        + "Include cinque schemi cinetici del plasma, "
        + "da 3 a 9 specie, la fotoionizzazione con "
        + "un modello basato sull'equazione di "
        + "Helmholtz e dati sperimentali I-V per la "
        + "validazione. Rilasciato con licenza "
        + "Apache-2.0.",
    },
    href: "https://github.com/PTL-Unibo/Corona_WireCylinder",
    image: "",
  },
  */
];