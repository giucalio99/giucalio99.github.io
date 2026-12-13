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
}

export const researchAreas: ResearchArea[] = [
  {
    id: "area-1",
    tag: { en: "TODO tag 1", it: "TODO tag 1" },
    keyword: "area-1", // TODO: es. "ehd", "fem", "hpc"
    title: { en: "TODO: Research area 1", it: "TODO: Area di ricerca 1" },
    summary: {
      en: "TODO: short description (1-2 sentences) for the home card.",
      it: "TODO: descrizione breve (1-2 frasi) per la card in home.",
    },
    body: [
      { en: "TODO: first paragraph explaining the research area.", it: "TODO: primo paragrafo che spiega l'area di ricerca." },
      { en: "TODO: second paragraph (methods, applications, results).", it: "TODO: secondo paragrafo (metodi, applicazioni, risultati)." },
    ],
    image: "",
  },
  {
    id: "area-2",
    tag: { en: "TODO tag 2", it: "TODO tag 2" },
    keyword: "area-2",
    title: { en: "TODO: Research area 2", it: "TODO: Area di ricerca 2" },
    summary: {
      en: "TODO: short description (1-2 sentences) for the home card.",
      it: "TODO: descrizione breve (1-2 frasi) per la card in home.",
    },
    body: [{ en: "TODO: paragraph explaining the research area.", it: "TODO: paragrafo che spiega l'area di ricerca." }],
    image: "",
  },
  {
    id: "area-3",
    tag: { en: "TODO tag 3", it: "TODO tag 3" },
    keyword: "area-3",
    title: { en: "TODO: Research area 3", it: "TODO: Area di ricerca 3" },
    summary: {
      en: "TODO: short description (1-2 sentences) for the home card.",
      it: "TODO: descrizione breve (1-2 frasi) per la card in home.",
    },
    body: [{ en: "TODO: paragraph explaining the research area.", it: "TODO: paragrafo che spiega l'area di ricerca." }],
    image: "",
  },
];

/** Progetti / collaborazioni mostrati in fondo alla pagina Research (opzionale). */
export const projects: { name: Localized; description: Localized; href?: string }[] = [
  {
    name: { en: "TODO: Project", it: "TODO: Progetto" },
    description: { en: "TODO: short description.", it: "TODO: descrizione breve." },
    href: "https://github.com/giucalio99",
  },
];
