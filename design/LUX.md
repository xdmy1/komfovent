# Komfovent Moldova — direction "NOIR" (binding)

This file overrides `design/SPEC.md` wherever they disagree. `SPEC.md` and `directions/*.md` were written BEFORE the client's latest message and went towards mid-grey + orange + mono caps. The client then said (translated):

> "The fonts are not expensive. The small paragraph above the H1 is AI slop. The colours are AI slop. I see no luxury. I want dark gradients going to black. Something LUX, VIP."

So: **a black, quiet, luxury site.** Think the web presence of a private-aviation interior firm, a Swiss watch manufacture, a high-end kitchen maker (Gaggenau, Bulthaup, Vipp), a Bentley configurator. Not "tech dark mode". Still use `directions/slop-audit.md` as the checklist of things to remove (sections B–H are all still valid; ignore only its palette/type prescriptions).

## 1. Palette (tokens in `@theme`; components use tokens only, no hard-coded hex)

| token | hex | role |
|---|---|---|
| `black` | `#050505` | page base, what every gradient ends in |
| `coal` | `#0c0b0a` | raised dark surface |
| `graphite` | `#171614` | lightest dark, gradient highlights only |
| `ivory` | `#f1ece3` | primary text on dark |
| `stone` | `#a39d92` | secondary text |
| `ash` | `#6b665e` | tertiary text, units, disabled |
| `line` | `rgba(241,236,227,0.12)` | hairlines |
| `champagne` | `#c9a96e` | THE accent |
| `champagne-hi` | `#ecd9ae` | highlight end of metallic gradient |
| `champagne-lo` | `#8f7445` | shadow end of metallic gradient |
| `pearl` | `#f4f1ea` | centre of the product "spotlight" plate |

No blue anywhere. No pure white text. No second accent. Neutral-warm greys only (no hue shift to blue).

**Accent discipline.** Champagne appears only on: the ducts in the hero drawing, the primary button, thin hairline flourishes, numerals that are real data highlights (one per view), the italic word in a display heading, focus rings. Never as a section background flood, never on body text.

**Metallic.** `--metal: linear-gradient(100deg, #8f7445 0%, #ecd9ae 38%, #c9a96e 62%, #8f7445 100%)`. Used as `background-clip: text` on at most ONE word/number per screen, and as the fill of the primary button. If it starts to look like a casino, use flat `champagne`.

**Dark gradients (the client asked for these explicitly).** Every section sits on black with ONE large, soft, warm light source that falls off to black. Vary position per section so the page feels lit, not banded:
- `--glow-tr: radial-gradient(90% 70% at 85% 0%, #1b1916 0%, #0b0a09 45%, #050505 100%)`
- `--glow-l: radial-gradient(70% 90% at 0% 40%, #191714 0%, #090908 50%, #050505 100%)`
- `--glow-b: radial-gradient(100% 60% at 50% 100%, #161412 0%, #050505 70%)`
- a very faint champagne breath is allowed once on the page (hero or CTA): add `radial-gradient(40% 35% at 70% 30%, rgba(201,169,110,0.07), transparent 70%)`.
Sections are NOT separated by colour bands; they flow into one another through black. Add a fixed film-grain overlay (tiny inline SVG `feTurbulence` data-URI, opacity ~0.05, `pointer-events:none`, `mix-blend-mode: overlay`) so gradients never band and the black feels like material.

**Hero clip colours:** background pure `#000000` (it is composited with `mix-blend-mode: screen`, so black vanishes over the gradient), lines `#e9e3d8`, ducts `#c9a96e` with darker side faces `#8f7445`.

## 2. Typography

- **Display: `Cormorant Garamond`** (next/font/google; subsets latin, latin-ext, cyrillic; weights 300, 400, 500 + italics). Light (300) at large sizes, tracking `-0.01em`, line-height `0.98`–`1.04`. Sentence case. No trailing full stops on headings. One word or short phrase per heading may be *italic* (and may take the metallic fill). Display sizes: hero `clamp(48px, 7.4vw, 132px)`, section `clamp(38px, 5vw, 84px)`, card titles `clamp(28px, 2.6vw, 44px)`.
- **Text / UI: `Jost`** (subsets latin, latin-ext, cyrillic; 300, 400, 500). Body 17–18px, weight 300–400, line-height 1.6, colour `stone` (primary paragraphs `ivory` at 90%). 
- **Labels:** Jost 500, UPPERCASE, 11–12px (never below 11), tracking `0.22em`. Use them rarely: table headers, button text, nav, the brand lockup. **Never as an eyebrow above a heading.**
- **Numbers/specs:** Jost with `font-variant-numeric: tabular-nums lining-nums`; big data figures may be Cormorant 300.
- Verify both fonts render Romanian (ș ț ă â î) and Russian correctly in a real screenshot. In Russian, display sizes ×0.88 (`:lang(ru)`), because words are longer. If Cormorant's Cyrillic looks wrong at display size, fall back to `Playfair Display` (has cyrillic) and say so.
- Remove JetBrains Mono and Onest completely. Remove `font-feature-settings: "ss01","cv11"`.

## 3. Rules that kill the slop (non-negotiable)

1. **No eyebrow / kicker line above any H1 or H2.** No `01 / CE FACEM` numbering. Numbers only where order is real (the four service steps).
2. No blueprint-grid wallpaper, no corner-tick frames, no pulsing dots, no glass/blur chips, no infinite animations (anything looping stops after the draw-in).
3. No hover colour floods. Hover = hairline draws, arrow slides, image scales 1.03, text goes ivory→champagne.
4. No uniform "heading + card grid" recipe. Each section has its own composition (see §5).
5. No two-button "filled + ghost" pairs. One primary button; a secondary action is a text link with a thin underline that draws on hover.
6. Buttons: sharp corners (radius 0), height 56, Jost 500 caps 12px tracking 0.22em. Primary = metallic fill, text `#0a0a0a`. Text links = ivory with 1px champagne underline.
7. Generous emptiness. Fewer elements, larger. Max content width 1520px, side padding `clamp(24px, 5vw, 96px)`.
8. Hairlines are 1px `line`; a "flourish" hairline may fade at both ends: `linear-gradient(90deg, transparent, rgba(201,169,110,.55), transparent)`.
9. No invented facts (numbers, clients, awards, years). Company contacts are still unknown (`src/data/company.ts` is all null) — anything depending on them must hide gracefully.
10. Copy: short, confident, concrete. Never "soluții inovatoare / innovative solutions". RO and RU both. Keep meaning of existing copy; tighten wording.

## 4. Product photography on black

Product JPEGs have PURE WHITE backgrounds. Never show a white rectangle on the black page. Use the **spotlight plate**: a container with `background: radial-gradient(60% 55% at 50% 45%, #f4f1ea 0%, #d9d4ca 38%, #6f6a62 70%, #171614 100%)` (tune it), and the `<img>` inside with `mix-blend-mode: multiply`. White disappears into the plate; the unit looks lit by a soft spot on a dark stage. The plate's outer edge must reach `coal`/black so it melts into the page with no visible rectangle (check on the real page). Catalogue thumbnails use a smaller, calmer version of the same plate. The few series images with Komfovent's own pale-blue studio background (`*-subtype-*.jpg`, `*-section-*.jpg`): desaturate with `filter: grayscale(1) contrast(1.05)` and `object-fit: cover` inside a plate, or drop them if they look cheap.

## 5. Composition, page by page

**Header.** Transparent over black; left: lockup "Komfovent" in Cormorant 500 24px + thin divider + "Moldova · distribuitor oficial" as a 11px label (this is where the distributor line lives now — NOT above the H1). Centre/right: nav in Jost 400 14px ivory@80%, hover champagne underline draw. RO/RU switch as two small labels. On scroll: `rgba(5,5,5,.72)` + blur(14px) + bottom hairline. Mobile: full-screen black menu, links in Cormorant 44px, staggered rise.

**Home hero.** Full viewport. Background: black + `--glow-tr` + one faint champagne breath behind the house. The drawing (recoloured clip, `mix-blend-mode: screen`) on the right ~60%, uncropped, drawing itself once. LEFT: H1 only — no kicker. RO: "Aer curat. *Liniște* deplină." / RU: "Чистый воздух. Полная *тишина*." (italic word = metallic). Below: one 18px sentence (design, fabrication, installation, import of Komfovent ventilation for homes and commercial spaces), then ONE primary button "Cere o ofertă" and a text link "Vezi echipamentele". Bottom edge of hero: a quiet hairline row with four words spaced across the width: Proiectare · Confecție · Montaj · Import (labels, stone). After the draw-in: replace the old pulsing hotspots/glass chips with at most three static callouts — a 1px ivory leader line ending in a tiny 3px champagne square, text in 11px label caps, no box. The marching dashes may run 3 cycles then stop, or be removed. Phone: drawing first (full width, not cropped to oblivion), then H1, sentence, one full-width button.

**Services ("Ce facem").** No card grid, no hover flood. A two-column sticky composition: left column sticky with the display heading "De la primul desen până la aerul din cameră" and one paragraph; right column the four steps as large rows: numeral in Cormorant 300 (`I`–`IV` roman or 1–4) in champagne, title in Cormorant 40–56px, text in Jost; each row separated by a hairline that draws in on scroll. As a row enters the viewport its numeral and title go from 35% to 100% opacity (scroll-linked "reading" effect via IntersectionObserver).

**Equipment.** Two full-bleed "stages", one per series, stacked, each ~90vh: giant spotlight plate with the unit (Domekt R 400 V; Verso R 3000 U) on one side, on the other the series name in Cormorant at hero size, one sentence, and three real figures in a row (airflow range, number of models, max recovery % / control system) set as Cormorant numerals with small Jost labels UNDER them. Whole stage is a link; hover scales the unit 1.03 and draws a hairline under the name. Second stage mirrored. Subtle parallax on the unit (CSS `animation-timeline: view()` with `@supports`, no JS fallback needed).

**Solutions.** Not four icon cards. A refined index list: four full-width rows (Casă, Apartament, Spații comerciale, Producere): name in Cormorant 56–72px left, one-line description middle (stone), recommended series right as a text link. Hairlines between; on hover the row's name shifts 12px right and turns ivory→champagne italic. Delete the custom SVG icons.

**CTA.** No colour band. A black stage with `--glow-b`, centred: a display line ("Spune-ne despre proiect"), one sentence, the metallic button. Above it a single fading champagne hairline.

**Footer.** Black. Big Cormorant "Komfovent" wordmark line, then links in two quiet columns, then a hairline and the legal line. Contact column only if `company` has data.

**Series page.** Hero: series name in Cormorant at up to 200px, no kicker; the Komfovent one-line description under it; the unit on a spotlight plate; real figures row as in Equipment. Then: subtypes as a 2–3 column typographic comparison (no little image cards unless the image survives the plate treatment); catalogue (see below); advantages as three columns of quiet text with hairlines (group title Cormorant, items Jost); control + applications as an editorial two-column text block.

**Catalogue.** Dark. Filters as text tabs with an underline that slides (not boxed chips), result count as a label. Grid of plates (2 cols phone, 3 tablet, 4 desktop) with generous gaps (no 1px-gap grid): plate, then name in Cormorant 26px, then one line of specs in Jost (airflow · recovery · class) in stone. "Nou"/"Новинка" as a tiny champagne label. Stagger-in on filter change (≤ 500ms total).

**Product page.** Top: breadcrumb as a plain small text link back to the series (not an eyebrow); model name in Cormorant; large spotlight plate gallery (thumbnails as small plates); 3–4 key figures as Cormorant numerals with labels beneath; one metallic button + text link to the datasheet. Then features as a calm two-column list with hairlines; specifications as a real ruled table (label stone left, value ivory right, tabular numerals, units in ash); documents list; accessories in a `<details>`; related models as plates. Phone: a fixed 60px bottom bar (model name + button) appears after the first button scrolls away.

**Contact.** Black, centred narrow composition (max 720px): display heading, one sentence, the form. Fields are underline-only inputs (no boxes): label above in 11px caps, 1px hairline that turns champagne on focus. Space-type as four text tabs. Success state replaces the form with one display line. Company rows appear under the form only when data exists.

## 6. Motion

- Easing `cubic-bezier(0.16, 1, 0.3, 1)`; durations 900–1400ms for reveals, 300–500ms for hovers. Slow and assured, never bouncy.
- Headings reveal line by line: each line in an `overflow:hidden` wrapper, inner translateY(105%)→0, 80–120ms stagger. Body text fades up 16px. Hairlines draw `scaleX(0→1)` from left. Plates: `clip-path: inset(100% 0 0 0)`→0 plus image scale 1.08→1.
- One reveal per element, once. Nothing loops. `prefers-reduced-motion`: everything visible, no transforms.
- Hero text is visible at first paint (no long delay hurting LCP): 0–300ms stagger only.
- Page must stay light: no animation libraries, no WebGL, no canvas. CSS + one small IntersectionObserver (`src/components/Reveal.tsx` already exists: elements with `data-reveal` get `.is-in`).

## 7. Engineering notes

- Next.js 16: read `AGENTS.md` and the bundled docs before using unfamiliar APIs. Routes, data (`src/data/*.json`, `src/lib/catalog.ts`), i18n and the `/api/lead` endpoint stay as they are.
- CSS ownership (to avoid edit collisions): `src/app/globals.css` = tokens, base, shared utilities (owned by the foundation step). Each area has its own stylesheet imported from `globals.css`: `src/styles/hero.css`, `src/styles/home.css`, `src/styles/catalog.css`, `src/styles/product.css`. Only edit the files you own.
- Dev server: http://localhost:4610 (already running; do NOT kill it and do NOT run `next build` while others work — it shares `.next`). If a CSS change does not show up, re-save the file and wait a few seconds.
- Screenshots: `node /private/tmp/claude-501/-Users-bobernagadamian/a71a6784-95fe-44cf-a495-2b4454e87d37/scratchpad/shot/shot.mjs <url> <out.png> <width> <height>` (full page, reduced motion; lazy images below the fold may be blank in captures). Save captures under `design/lux/`. LOOK at your own screenshots (Read tool) at 1440 and 390 wide, in RO and RU, and iterate until it genuinely looks expensive — do not stop at "it compiles".
