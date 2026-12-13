import { localePath, type Lang } from "../i18n/utils";

/**
 * Aggiunge il "base" del sito (es. /giucalio99) a un percorso interno.
 * Se passi la lingua (▼ NUOVO), aggiunge anche il prefisso /it/ quando serve:
 *   url("/research/", "it") → /giucalio99/it/research/
 * Senza lingua (file in /public, immagini, CV) il percorso resta uguale.
 */
export function url(path = "/", lang?: Lang): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const p = lang ? localePath(path, lang) : "/" + path.replace(/^\//, "");
  return `${base}${p}`;
}
