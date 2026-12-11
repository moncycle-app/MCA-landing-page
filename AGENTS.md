# AGENTS.md

Guide for AI agents (and humans) working on this repository.

## Project

Presentation website of **moncycle.app** (https://www.moncycle.app), a cycle-tracking notebook for natural
family planning methods (cervical mucus and symptothermal methods), published by the Tech 4 Fertility association.
Statically generated with [Astro](https://astro.build) 7, no UI framework, no server adapter.
The site is **multilingual** (French and English today, built to take more): one home page and one terms of use
page per language. French is the original language and the reference version of the terms of use.
The application itself is French only; the English pages say so.

Pages: a language selector at `/` (the `x-default`; with JavaScript, visitors whose chosen or browser language exists
are sent on to it), the home page of each language (`/fr/`, `/en/`),
the terms of use of each language (`/fr/term_of_service.html`, `/en/term_of_service.html`) and a multilingual
404 page. The former `/ToS/term_of_service_{fr,en}.html` URLs remain as canonical + refresh stubs.
Generated files: `/sitemap.xml`, `/robots.txt`, `/llms.txt` (English), `/<lang>/llms.txt` (other languages) and
`/og/preview-<lang>.<hash>.jpg` (link preview images).

## Commands

| Task                         | Command                                     |
| ---------------------------- | ------------------------------------------- |
| Install dependencies         | `npm install`                               |
| Dev server (live reload)     | `npm run dev` → http://localhost:4321/      |
| Production build (`./dist`)  | `npm run build`                             |
| Preview the production build | `npm run preview`                           |
| Type check only              | `npx astro check`                           |
| Check the link preview tags  | `npm run test:og` (after a build)           |

- `npm run build` runs `astro check`, `astro build`, then `test:og`: **a passing build means types are valid** and
  every page has a valid link preview.
  Run it before considering a task done.
- `package-lock.json` is committed; only change it through `npm install`.
- `@astrojs/check` does not support TypeScript 7 yet: keep `typescript` on `^6`.
- Node 22 (see `.nvmrc`).
- Optional `.env` (copy `.env.example`): `PUBLIC_NEWS_URL` and `PUBLIC_STATS_URL` point the browser to other
  JSON sources (latest news feed, key figures API).

## Structure

```
public/                    Files served as is, with a fixed URL: favicons (ico, svg, 16 and 32 px png),
                           apple-touch-icon.png (180×180, at the root where iOS looks for it), CNAME, video/
scripts/test-og.mjs        Checks the link preview tags and images of every page in dist/ (`npm run test:og`)
src/
  assets/
    fonts/                 Montserrat variable font (loaded through the Astro Fonts API)
    images/                Drawing of the couple (watermarked, see "The drawing"), install screenshots, e-mail image
    og/                    preview-<lang>.jpg, the link preview card of each language (see "Link previews")
    screenshots/           capture1…10.png, the app screenshots of the gallery
  components/              Sections of the home page: Header, Hero, NewsBanner, Table, Demo, Cycles, Methods, Faq, Support,
                           More, Footer (each takes a `lang` prop). Folded blocks: HowItWorks, Features, Gallery (in
                           Table), Install, History, Tech, Terms (in More), all built on Fold.
                           Also CycleTable + CycleRow (interactive table), Couple (drawing and rising squares),
                           DemoAccounts, Icon, IconSprite, EmailLink, LanguageSwitcher, LanguageBanner, SocialMeta
  data/                    Language-independent data: icons, emojis, site constants and URLs, screenshots (images), example
                           cycles, FAQ themes, structured data, og.ts (link preview images)
  i18n/                    Everything that exists once per language (see "Languages" below)
    config.ts              THE list of languages, default/international languages, path helpers
    index.ts               Registry: getMessages(lang), getTerms(lang)
    types.ts               Shapes of the per-language content
    <lang>/                ui.ts home.ts table.ts faq.ts features.ts tech.ts screenshots.ts legal.ts
                           llms.ts
                           publisher.ts (Tech 4 Fertility site URL and link in that language)
                           index.ts (assembles them) and Terms.astro (text of the terms of use)
  layouts/
    BaseLayout.astro       <head> (SEO, hreflang, Open Graph, fonts, scripts), skip link, icon sprite
    LegalLayout.astro      Terms of use page shell (own stylesheet, language links, table of contents)
  pages/
    index.astro            Language selector (x-default)
    [lang]/index.astro     Home page of each language: assembles the section components
    [lang]/term_of_service.astro   Terms of use of each language
    ToS/term_of_service_[lang].astro   Former URLs, canonical + refresh stubs (do not add languages)
    404.astro              Multilingual 404
    og/[file].ts           Link preview images, copied as is under a content-hashed name
    sitemap.xml.ts  robots.txt.ts  llms.txt.ts  [lang]/llms.txt.ts   Generated from the site URL and the languages
  scripts/                 Browser scripts in TypeScript (main.ts is the entry point); no text lives in them
  styles/
    global.css             Imports the files below, in this order
    layers.css             Declares the cascade layers: tokens, base, components, sections
    tokens.css base.css components.css fold.css  sections/*.css   One file per page section
    legal.css              Stylesheet of the terms of use (imports tokens.css)
  utils/                   html-text.ts (HTML fragment → plain text, for the FAQ JSON-LD), dates.ts
```

## Languages

`src/i18n/config.ts` is the single list of languages (`locales`): routes, hreflang links, the switcher, the
sitemap, the language banner and the llms files are all generated from it. Nothing else hard-codes `fr` or `en`:
use `langs`, `otherLangs()`, `homePath()`, `legalPath()` and `alternates()`.

- French is the reference: the `Messages` type is the type of the French messages, so a language that misses or
  misspells a key does not compile (`npm run build` fails).
- Strings used as element content may contain HTML (entities such as `&nbsp;`, links) and are rendered with
  `set:html`; strings used as attributes (`alt`, `label`…) are plain text (use `\u00a0` for a non-breaking space).
  In French use `&nbsp;` before `?`, `:`, `;` and `%`, as the typography requires.
- A component takes `lang` and reads `getMessages(lang)`. Markup is shared; text never lives in a component.
- `ui.ts`: head/meta, header, footer, banners, gallery, 404, selector, structured-data texts.
  `home.ts`: the text of each section, and the title and preview of each folded block (`folds`).
  `table.ts`: the interactive table. `faq.ts`, `features.ts`, `tech.ts`: the lists.
  `screenshots.ts`: alt text and caption of each screenshot (images are in `src/data/screenshots.ts`).
  `legal.ts` + `Terms.astro`: terms of use. `llms.ts`: the llms summary.
- The FAQ page and the `FAQPage` JSON-LD are generated from the same `faq.ts`, so they cannot drift.
- Anchors (`#how`, `#faq`…) and element ids are identical in every language.

### Adding a language

1. Add one line to `locales` in `src/i18n/config.ts`.
2. Copy `src/i18n/en/` to `src/i18n/<lang>/` and translate every file, including `Terms.astro` (courtesy translation
   of the French reference) and `llms.ts`.
3. Register it in `src/i18n/index.ts`.
4. Run `npm run build`: TypeScript lists what is missing. Nothing else changes: the routes, hreflang, sitemap,
   switcher, banner, selector page, 404 and `/<lang>/llms.txt` follow. For a right-to-left language set `dir: 'rtl'`
   and check the styles (logical properties).
5. Adapt what is local: external resources (e.g. where to find a teacher), the licence deed link, date and number
   formats of the fallback key figures.

Every new string must exist in every language.

## Other data in `src/data/`

- `screenshots.ts`: the gallery images (ids, order, `wide`). Add the PNG to `src/assets/screenshots/` first, then
  the alt text and caption in each `src/i18n/<lang>/screenshots.ts`.
- `icons.ts`: the few SVG icons (logo, lightbox controls). Use `<Icon name="…" />`; the sprite is emitted once by `IconSprite.astro`.
- `emojis.ts`: the emojis, part of the identity of the application. Always decorative (`aria-hidden`), never in the CSS.
- `example-cycles.ts`: the example cycles of the interactive table and of the mini view; the words are in `table.ts`.
- `faq.ts`: the themes (the theme of a question is a field of `i18n/<lang>/faq.ts`) and the bullets of the lists.
- `site.ts`: external URLs (`urls`; `urls.donate` is used by every donation link), remote JSON endpoints (`endpoints`), `homeLastmod`, `figuresDate`.
- `structured-data.ts`: schema.org JSON-LD (organisation, website, page, application, FAQ), per language.

Sections without repeated items (hero, history of the methods, terms summary…) are plain markup in their
component, with their text in `home.ts`.

## Images

- Put images in `src/assets/` and render them with `<Picture>` / `<Image>` from `astro:assets`: Astro generates the
  WebP and responsive sizes, and fingerprints the files. Do not hand-make `-360.webp` style variants.
- `public/` is only for files whose URL must not change (favicons, `CNAME`, video).

## The drawing

The couple was drawn by by.bm. Only the watermarked version (`src/assets/images/couple-hero.png`) may be in the
repository or on the site; the original is never versioned nor sent to any service. Keep the watermark readable in the
smallest generated size (`widths` in `Couple.astro`). The logo squares rise from the phone (85.3 % / 38.3 % of the drawing).

## Folded blocks

The page is short; the rest of the text is folded, but always in the static HTML (search engines, no JavaScript).

- Use `Fold` (native `<details>`, closed by default): tone, emoji, title, preview; the content has its own full-width
  layout and real headings (`h4`), and does not start by repeating the title.
- `scripts/folds.ts` opens every parent of the target of a link, and everything when printing.
- The questions are exclusive (`<details name="faq">`); `scripts/faq.ts` adds the themes and the search.

## Link previews

What a link to the site looks like when shared (WhatsApp, iMessage, Signal, Facebook, X, LinkedIn, Slack, Discord…).

- One card per language, `src/assets/og/preview-<lang>.jpg`: **1200×630 JPEG under 300 KB** (WhatsApp drops larger
  images; aim for 200 KB). Keep the margins (60 px or more), nothing essential in the top and bottom 20 px (X crops
  to 2:1), and the title at 48 px or more. The source of the current cards is not versioned.
- Square thumbnails (Signal, WhatsApp, iMessage…) crop the centre of that same image: keep everything that matters
  inside the central 630×630 square (x 285 to 915), with no text crossing its edges. There is no reliable tag for
  a separate square image (Signal only reads the first `og:image`), so do not add one.
- They are not imported (no `astro:assets` conversion or resizing): `src/data/og.ts` reads them and
  `src/pages/og/[file].ts` serves them as `/og/preview-<lang>.<hash>.jpg`. Replacing a file changes its URL, which
  makes every platform fetch it again.
- `SocialMeta.astro` writes the tags, right after `<meta charset>` and viewport, on every page (both layouts and the
  `ToS/` stubs): exactly one `og:image`, `twitter:card` = `summary_large_image`. A page without its own card uses
  the card of its language. Social titles stay around 44 to 60 characters (`socialTitle` in `ui.ts` and
  `legal.ts`), descriptions 155 at most.
- `npm run test:og` (part of `npm run build`) fails if a page breaks one of these rules.

## Styles and scripts

- CSS is plain, in cascade layers (`tokens`, `base`, `components`, `sections`); the order of the imports in
  `global.css` is part of the cascade. Colors only through the CSS variables defined in `tokens.css`
  (light and dark themes). No text lives in the CSS.
- Layered scroll of the home page (`sections/scroll.css`, CSS only): the header stays at the top, the hero sticks
  below it and `.cover` (every section after the hero, opaque) slides over it, then off the footer, which sticks at
  the bottom underneath `main.layered`. The hero stays still through a scroll-driven animation once its bottom is
  on screen (sticky fallback where unsupported). A footer taller than the screen (phones) starts under the last screen of
  the cover and is uncovered from its top. The footer variants follow measured height thresholds (in the file;
  re-measure if its content grows). `--header-height` sets the header.
- Scripts enhance markup that already works without JavaScript (`<html>` gets the `js` class from an inline
  script in `BaseLayout`). Keep it that way. No text lives in the scripts.
- Palette: sage areas, and five tones (`tone-green|yellow|blue|grey|red`), each with a tint and an accent. Titles inside
  a tinted block are a shade of the accent of that block (`--title`, `--term`). WCAG AA in both themes, for every pair.
  No cards, shadows, gradients, background textures, small labels above titles, nor monospace type.
- The interactive table copies the one of the application: its own darker tints in dark mode, rows in the system font.
  The full example cycle is in the HTML; the script only takes back its last days. Nothing is stored or interpreted.
- The e-mail address never appears in clear text in the HTML: use `EmailLink` (an image, replaced by a
  `mailto:` link by `scripts/email.ts`).
- Keep accessibility: `aria-*` attributes, visible focus styles, `prefers-reduced-motion` support.

## Build output

- `build.format` is `'preserve'`: `src/pages/[lang]/index.astro` → `dist/fr/index.html` (served as `/fr/`) and
  `src/pages/[lang]/term_of_service.astro` → `dist/fr/term_of_service.html`. (`'file'` would write `fr.html`.)
  Keep these URLs, they are public and listed in the sitemap.
- SEO is part of the design and the HTML must stay complete without JavaScript: every page is static, with its own
  canonical, `hreflang` alternates (all languages + `x-default` → `/`), `og:locale` and JSON-LD in its language.
  Only the news banner (hidden when the news is older than 30 days), the live key figures (static fallback in the HTML) and the e-mail address are filled in by scripts.
- GitHub Pages cannot send redirects, hence `/` is a real selector page. An inline script in `pages/index.astro`
  forwards the visitor (`location.replace`) to the language they chose earlier, or else to the main language of the
  browser when the site has it; other languages, crawlers and visitors without JavaScript see the selector. The
  language banner of the home pages (`LanguageBanner.astro`, `scripts/lang-banner.ts`) only suggests; it never
  redirects.
- Internal links and assets are absolute (`/…`): `dist` is meant to be served at the domain root
  (use `npm run preview` locally; opening the HTML from disk does not work).
- The sitemap is a custom endpoint (not `@astrojs/sitemap`) to control the hreflang alternates. Update
  `homeLastmod` (`site.ts`) and `lastmod` (each `i18n/<lang>/legal.ts`) when the content changes.
- `/llms.txt` is the English summary (`llmsLang`), `/<lang>/llms.txt` the others, each a template in
  `src/i18n/<lang>/llms.ts`: keep them consistent with the page content.

## Deployment

GitHub Pages, custom domain from `public/CNAME`. `.github/workflows/deploy.yml` builds on every push and pull
request and deploys the `webpage` branch (repository setting: Pages source = GitHub Actions).

## Conventions

- Everything in the codebase is written in **English**: code, comments, docs, commit messages.
  Site content lives in `src/i18n/<lang>/` (French and English, plus any added language).
- Do not change the page text, markup or styles unless the task asks for it.
- Terms of use: French is the reference version, the other languages are courtesy translations. Keep all in sync.
