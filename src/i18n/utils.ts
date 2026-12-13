/**
 * ▼▼▼ FILE NUOVO ▼▼▼
 * UTILITÀ PER LE LINGUE
 * - Lang: le lingue del sito.
 * - Localized: un testo che può essere uguale per tutte le lingue ("ciao")
 *   oppure tradotto ({ en: "hello", it: "ciao" }).
 * - tr(): sceglie la versione giusta (se manca l'italiano usa l'inglese).
 */
import { site } from "../config/site";

export const languages = { en: "English", it: "Italiano" } as const;
export type Lang = keyof typeof languages;
export type Localized = string | { en: string; it?: string };

/** Lingua senza prefisso nell'URL (default) e lingua con prefisso (/it/ o /en/). */
export const defaultLang: Lang = site.i18n.defaultLang;
export const otherLang: Lang = defaultLang === "en" ? "it" : "en";

export function tr(value: Localized, lang: Lang): string {
  if (typeof value === "string") return value;
  return value[lang] ?? value.en;
}

/** Percorso logico ("/research/") → percorso nella lingua ("/it/research/"). */
export function localePath(path: string, lang: Lang): string {
  const clean = "/" + path.replace(/^\//, "");
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}

/** Da un URL della pagina ricava il percorso logico, senza base e senza prefisso lingua. */
export function logicalPath(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  if (p === `/${otherLang}` || p.startsWith(`/${otherLang}/`)) p = p.slice(otherLang.length + 1);
  return p || "/";
}

/** Da usare in ogni pagina: genera la versione nella lingua default e quella con prefisso. */
export function langPaths() {
  return [
    { params: { lang: undefined }, props: { lang: defaultLang } },
    { params: { lang: otherLang }, props: { lang: otherLang } },
  ];
}
