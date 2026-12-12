/**
 * NEWS / ATTIVITÀ RECENTI
 * Ordina dalla più recente alla più vecchia: la Home mostra le prime 4,
 * la pagina News le mostra tutte.
 */
export interface NewsItem {
  date: string; // testo libero, es. "March 2026"
  year: string;
  category: "Paper" | "Talk" | "Visit" | "Award" | "Teaching" | "Other";
  title: string;
  summary: string;
  venue?: string;
  image?: string; // percorso dentro /public
  link?: { label: string; href: string };
}

export const newsItems: NewsItem[] = [
  {
    date: "November 2026",
    year: "2026",
    category: "Other",
    title: "Third IPROP annual meeting in Bologna",
    venue: "Università di Bologna",
    summary: "The IPROP consortium met on 5-6 "
      + "November 2026 at the University of Bologna "
      + "to review the project's progress and plan "
      + "the next steps in ionic propulsion for "
      + "atmospheric flight. Discussions covered the "
      + "design, production and testing of an ionic "
      + "airship demonstrator, thruster performance "
      + "under different environmental conditions, "
      + "and the conceptual design of a full-scale "
      + "stratospheric airship.",
    image: "images/news/iprop_meeting_bologna.jfif",
    link: {
      label: "LinkedIn post",
      href: "https://www.linkedin.com/posts/"
        + "iprop-project-a4377129b_iprop-ionicpropulsion-"
        + "zeroemissions-share-7528069157481918465-CL2Z",
    },
  },
    {
    date: "October 2026",
    year: "2026",
    category: "Paper",
    title: "A Macroscopic Model of Bipolar Corona "
      + "Discharges for Ionic Thrusters Simulation",
    venue: "arXiv preprint",
    summary: "We present a reduced model of bipolar "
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
    image: "images/news/velocity_15kV_arifoil_streamlines.png",
    link: {
      label: "Read the preprint",
      href: "https://arxiv.org/abs/2610.38556",
    },
  },
  {
    date: "September 2026",
    year: "2026",
    category: "Paper",
    title: "Numerical Schemes for Efficient "
      + "Simulation of Bipolar Corona Discharge",
    venue: "IEEE Transactions on Magnetics",
    summary: "Within the IPROP project, we develop "
      + "efficient numerical techniques to predict "
      + "the performance of complex electrode "
      + "geometries in ionic air-breathing "
      + "propulsion, enabling simulations to serve "
      + "as a practical design tool. We describe "
      + "the modeling assumptions and algorithms "
      + "behind our simulation code and assess its "
      + "accuracy and efficiency on large 2D and "
      + "3D propeller geometries.",
    image: "images/news/3D_perpendicular_electric.png",
    link: {
      label: "Read the paper",
      href: "https://doi.org/10.1109/TMAG.2026.3731808",
    },
  },
  {
    date: "June 2026",
    year: "2026",
    category: "Paper",
    title: "Hierarchical multiscale modeling of "
      + "positive corona discharges",
    venue: "Journal of Electrostatics, vol. 141",
    summary: "New paper published in the Journal of "
      + "Electrostatics, presenting a hierarchical "
      + "approach that allows to replace the ionization process with appropriate boundary conditions used by a corona model solving the drift region."
      + " We refer to this model as macro-scale, since it does not solve the ionization region. The boundary "
      + "conditions come from 1D full-scale "
      + "computations that on the contrary resolve the plasma region near "
      + "the emitter. Results agree with experimental "
      + "data and analytical models.",
    image: "images/news/zoomEmitter_Rainbow.png",
    link: {
      label: "Read the article",
      href: "https://doi.org/10.1016/j.elstat.2026.104291",
    },
  },

  {
    date: "May 2026",
    year: "2026",
    category: "Talk",
    title: "Corona Discharges: Modeling and "
      + "Applications in Ionic Propulsion",
    venue: "PYSANUM Seminars, University of Pisa",
    summary: "Invited seminar introducing corona "
      + "discharges and their role in ionic thrusters. "
      + "The talk covers mathematical models at "
      + "different levels of approximation, spatial "
      + "discretization techniques for strongly "
      + "drift-dominated regimes, and the coupling "
      + "with fluid dynamics to predict thrust. "
      + "Part of the IPROP project at Politecnico "
      + "di Milano.",
    image: "images/news/pysanum.png",
    link: {
      label: "Slides",
      href: "https://pysanum.dm.unipi.it/wp-content/"
        + "uploads/2026/07/2026-05-21_Calio.pdf",
    },
  },
  {
    date: "November 2025",
    year: "2025",
    category: "Other",
    title: "Second IPROP annual meeting at the "
      + "von Karman Institute",
    venue: "von Karman Institute for Fluid Dynamics",
    summary: "The IPROP consortium gathered for its "
      + "second annual meeting, marking the halfway "
      + "point of the project. After two years of "
      + "solid results, the team enters the next "
      + "phase: developing the prototype of an "
      + "ion-propelled airship.",
    image: "images/news/iprop_meeting_vki.jfif",
    link: {
      label: "LinkedIn post",
      href: "https://www.linkedin.com/posts/"
        + "iprop-project-a4377129b_the-european-iprop-"
        + "project-has-reached-the-ugcPost-"
        + "7398662877102014464-rBah",
    },
  },
  {
    date: "November 2024",
    year: "2024",
    category: "Other",
    title: "First IPROP annual meeting in Toulouse",
    venue: "Institut de Mécanique des Fluides "
      + "de Toulouse, CNRS",
    summary: "The IPROP consortium met in Toulouse, "
      + "hosted by the CNRS partners, to mark one year "
      + "of research in ionic propulsion. The meeting "
      + "covered theoretical and numerical modeling, "
      + "the physics of ionic thrusters in laboratory "
      + "conditions, and testing under environmental "
      + "conditions. Next steps include an ionic "
      + "airship demonstrator and the conceptual "
      + "design of a full-scale stratospheric airship. "
      + "I took part in the meeting.",
    image: "images/news/iprop_meeting_toulouse.jfif",
    link: {
      label: "LinkedIn post",
      href: "https://www.linkedin.com/posts/"
        + "iprop-project-a4377129b_iprop-innovation-"
        + "ionicpropulsion-share-7267903422434058242-8FpU",
    },
  },
  {
    date: "November 2023",
    year: "2023",
    category: "Other",
    title: "Kick-off meeting for the IPROP project",
    venue: "IPROP project (EIC / EISMEA)",
    summary: "IPROP (Ionic PROPulsion in Atmosphere) is "
      + "financed by the European Innovation Council "
      + "and SMEs Executive Agency. The consortium is "
      + "led by Politecnico di Milano and includes the "
      + "University of Bologna, KIT, TU Dresden, the "
      + "von Karman Institute, ISAE-SUPAERO, CNRS, "
      + "Aeronord, Solartronic and Fondazione "
      + "Politecnico di Milano, with the aim of "
      + "pushing the boundaries of the airship "
      + "systems industry.",
    image: "images/news/iprop_kickoff.jfif",
    link: {
      label: "LinkedIn post",
      href: "https://www.linkedin.com/posts/"
        + "iprop-project-a4377129b_ipropteam-"
        + "innovationleaders-share-7133738807354363904-O38y",
    },

  },
];
