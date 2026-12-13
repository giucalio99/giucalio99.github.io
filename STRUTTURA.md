# Struttura del sito

Sito statico fatto con **Astro** e **Tailwind CSS 4**, pubblicato su GitHub Pages da una GitHub Action.
URL: https://giucalio99.github.io/

## Albero dei file

```
astro.config.mjs            Config di Astro: URL del sito, "base" (/) e sitemap
package.json                Dipendenze e comandi (dev, build, preview)
.github/workflows/deploy.yml  Build e pubblicazione automatica a ogni push su main
README.md                   README del profilo GitHub (NON fa parte del sito)

public/                     File copiati così come sono
  cv.pdf                    Il tuo CV (segnaposto: sostituiscilo)
  favicon.svg               Icona della scheda
  images/                   Foto e immagini (profile-placeholder.svg = foto segnaposto)

src/
  config/site.ts            ★ Testi generali: nome, ruolo, email, link, hero, CTA, menu, tema
  data/
    research.ts             ★ Aree di ricerca (card in Home + pagina Research) e progetti
    news.ts                 ★ News (Home mostra le prime 4, /news tutte)
    teaching.ts             ★ Corsi e tesi
    publications.bib        ★ Pubblicazioni in BibTeX
  pages/
    [...lang]/              ogni file genera DUE pagine, inglese e italiana (/it/…)
      index.astro           Home: hero, aree, news recenti, call to action
      research.astro        /research/        e /it/research/
      publications.astro    /publications/    e /it/publications/ (dal .bib, per anno, ricerca e filtri)
      teaching.astro        /teaching/        e /it/teaching/
      news.astro            /news/            e /it/news/
      contact.astro         /contact/         e /it/contact/
    404.astro               Pagina "non trovata"
  i18n/                     lingue
    ui.ts                   ★ Parole fisse dell'interfaccia (menu, bottoni, titoli) in EN e IT
    utils.ts                Funzioni per le lingue (tr, percorsi /it/, ...)
  layouts/SiteLayout.astro  Struttura comune: <head>, header con menu, footer
  components/
    PageHeader.astro        Titolo grande delle pagine interne
    SectionTitle.astro      Titolo di sezione "— Etichetta"
    InterestCards.astro     Card delle aree di ricerca
    NewsFeed.astro          Lista di news espandibili
    ThemePicker.astro       Selettore di tema nel footer
    LangSwitch.astro        tasto lingua (pillola EN|IT in alto, English/Italiano in basso)
  lib/
    url.ts                  url("/pagina/", lang) → aggiunge il base e, se serve, /it
    bibtex.ts               Legge publications.bib
  styles/
    global.css              Stili globali e collegamento colori ↔ Tailwind
    themes.css              ★ I 4 temi (colori, font, arrotondamenti, sfondo)
```
I file con ★ sono quelli che modificherai di solito. Cerca `TODO` per trovare tutti i segnaposto.

## Dove cambio cosa

| Voglio cambiare… | File |
|---|---|
| Nome, ruolo, affiliazione, email, link social | `src/config/site.ts` |
| Testi dell'hero (interessi, meta-info) e del riquadro finale | `src/config/site.ts` (`heroInterests`, `heroMeta`, `cta`) |
| Bio nel box della Home (sotto foto e bottoni) | `heroBio` in `src/config/site.ts`: un elemento = un paragrafo, link scritti come `<a href="URL">testo</a>` |
| Foto profilo | metti il file in `public/images/` e aggiorna `photo` in `site.ts` |
| CV | sostituisci `public/cv.pdf` (stesso nome) |
| Aree di ricerca / progetti | `src/data/research.ts` (immagini in `public/images/`, campo `image`) |
| News | `src/data/news.ts` (la più recente in cima) |
| Insegnamento | `src/data/teaching.ts` |
| Pubblicazioni | incolla il BibTeX in `src/data/publications.bib` (il tuo cognome viene evidenziato) |
| Keyword delle pubblicazioni | in `src/data/research.ts` ogni area ha `keyword` (es. `ehd`) e `tag` (etichetta mostrata); nel `.bib` scrivi `keywords = {ehd, fem}`. Cliccandole si filtra la pagina Publications |
| Riquadro di Publications (titolo, testo, immagine facoltativa) | `publications` in `src/config/site.ts` (`image: ""` = nessuna immagine). Conteggio, ricerca e filtri sono automatici |
| Voci del menu | `nav` in `src/config/site.ts` |
| Titoli/sottotitoli delle pagine | in `src/i18n/ui.ts` (chiavi `research.title`, `research.lead`, …) |
| Header / footer | `src/layouts/SiteLayout.astro` |

## Temi
- Disponibili: **midnight** (scuro viola), **paper** (chiaro editoriale), **terminal** (scuro verde, mono), **polimi** (chiaro blu).
- **Tema di default:** `defaultTheme` in `src/config/site.ts`.
- **Togliere il selettore** dal footer quando hai scelto: `showThemePicker: false`.
- **Modificare un tema:** cambia le variabili nel suo blocco `[data-theme="..."]` in `src/styles/themes.css`
  (`--primary` colore principale, `--accent` secondario, `--font-display` font dei titoli, `--radius-big` arrotondamento, ecc.).
- **Nuovo tema:** copia un blocco in `themes.css`, rinominalo, poi aggiungilo a `themes` e al tipo `ThemeId` in `site.ts`.
- Nuovi font: `npm install @fontsource-variable/<nome>` e importalo in cima a `SiteLayout.astro`.

## Lingue
Il sito esiste in inglese (indirizzo principale) e in italiano (`/it/…`).
- **Tradurre un tuo testo** (in `site.ts`, `research.ts`, `news.ts`): scrivilo come `{ en: "Hello", it: "Ciao" }`.
  Una stringa semplice (`"Hello"`) vale per entrambe le lingue; se manca `it` si usa l'inglese.
- **Non si traducono**: le pubblicazioni (`.bib`) e, nei corsi (`teaching.ts`), titolo, corso di laurea e istituzione.
  ▶ NUOVO: ruolo, descrizione e periodo dei corsi invece si traducono (`{ en: "Teaching Assistant", it: "Esercitatore" }`).
- **Parole fisse** (menu, bottoni, titoli e sottotitoli delle pagine): `src/i18n/ui.ts`, sezione `en` e sezione `it`.
- **Impostazioni** in `site.ts` → `i18n`:
  - `switchInHeader: false` nasconde la pillola EN|IT in alto; `switchInFooter: false` nasconde i pulsanti in basso;
  - `browserRedirect: false` disattiva il passaggio automatico all'italiano per chi ha il browser in italiano
    (scatta solo alla prima visita; dopo vale la lingua scelta col tasto, ricordata nel browser);
  - `defaultLang`: lingua dell'indirizzo principale (`"en"`; con `"it"` l'inglese va in `/en/`).

## Aggiungere una pagina
1. Crea `src/pages/[...lang]/nome.astro` copiando ad esempio `news.astro` (diventa `/nome/` e `/it/nome/`).
2. Aggiungi le sue parole in `src/i18n/ui.ts` (in `en` e in `it`), tra cui `"nav.nome"`.
3. Aggiungi `{ href: "/nome/", label: "nav.nome" }` a `nav` in `site.ts`.
4. Per i link interni usa sempre `url("/percorso/", lang)` (aggiunge il base e, se serve, `/it`).

## Comandi
```bash
npm install        # una volta sola
npm run dev        # anteprima live su http://localhost:4321/
npm run build      # genera il sito in dist/
npm run preview    # serve dist/ in locale
```

## Pubblicazione
- Su GitHub, una volta: **Settings → Pages → Source: GitHub Actions**.
- Poi ogni `git push` su `main` ricostruisce e pubblica il sito (tab *Actions* per vedere l'esito).
- Il sito è nel repo `giucalio99.github.io` con `base: "/"`; se tornasse in un repo con altro nome, metti `base: "/nome-repo"` in `astro.config.mjs`.
