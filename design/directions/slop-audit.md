# Slop audit — Komfovent Moldova, current build

Audited: `src/app/globals.css`, all of `src/components/*.tsx`, `src/app/[lang]/**/page.tsx`, the screenshots in `design/` (shot-d, f1, h1, h2, s1, s2, p1, pm1, m1, contact-d), `public/hero/house.jpg`, and the client references 5.png, 6.png, 1.png.

## Verdict in one paragraph

The build is competent and it is exactly the template every AI produces when told "premium technical": near-black navy, one electric blue, a geometric sans at weight 500 with tight tracking, JetBrains Mono uppercase eyebrows with `01/02/03`, hairline rules, fade-up on everything, a full-bleed accent-colour CTA band. Nothing in it is specific to ventilation except the hero drawing. The references ask for the opposite temperature: **neutral graphite/grey, white linework, one solid warm colour used on one thing, mono type in solid black label boxes, plain white cards, a flat CTA**. "Expensive" here means neutral material, fewer devices, bigger differences between sections, and things that are true only for this company (its ducts, its product data).

---

## A. Palette

| # | Tell | Where | Why it reads as slop | Fix |
|---|---|---|---|---|
| A1 | Electric blue `#2f6bff` as the only accent | `globals.css:12` `--color-blue`; used in `.btn-primary`, `.svc::before`, `.frame`, `.sol svg .hl`, `.field:focus`, `::selection`, `Cta.tsx:12` `bg-blue`, `Catalog.tsx:74`, eyebrow squares | The default "SaaS/AI landing" blue. The client named it. Also collides with Komfovent's own navy without matching it | Delete the token. One accent: solid orange (see hero spec, `#F26A1B`). It marks **the duct system and nothing decorative** |
| A2 | Near-black navy `#010922` / `#07122e` / `#0e1c40` | `globals.css:7-9,21,25,158`; `bg-ink` in Services, Footer, series/product/contact heroes | Blue-black + blue accent = the "dark mode AI" pairing. Tinted black also looks cheaper than neutral graphite next to white product photos | Neutral graphite `#1D1E20` (ref 5) and/or blueprint mid-grey `#5B5E64` (ref 6). No hue in the darks |
| A3 | Tinted-blue everything else: `#b9c3d6`, `#cfd6e4`, `#93a0b8` fog, `#4d5a72` slate, `#f3f5f8` paper, `#e9edf5` body | `globals.css:10-15,26,413`; hard-coded in Hero, Services, Header, Footer, series page | Every grey leans blue, so the whole site is one hue. Monochrome-blue is the slop signature | Neutral or slightly warm greys: paper `#F1F0ED`, card `#FFFFFF`, ink `#141516`, secondary text `#6B6C6F`, on-dark text `#EDEBE6`, on-dark secondary `#A3A4A6` |
| A4 | Light-blue tint for emphasis `#7fa5ff` | `Hero.tsx:122` (last headline line), `Services.tsx:36`, `.spot-label b`, `.sol:hover .hl`, `ContactForm.tsx:41`, contact `hover:text-[#7fa5ff]` | "Last line of the H1 in a lighter accent tint" is the single most recognisable AI-hero move | Headline in one colour. Emphasis by a solid black label box behind the words (ref 6), not by tint |
| A5 | Full-bleed saturated blue CTA band | `Cta.tsx:12`, h2.png | The stock "big colour block before the footer". It is the loudest thing on the page and says nothing | Flat, small CTA: a compact yellow/orange button on a plain surface, or the CTA folded into a real mini-form (space type + phone). No colour flood |
| A6 | Three hard-coded off-palette colours in components | `#b9c3d6`, `#cfd6e4`, `#dfe5f0`, `#ff9b8a`, `#4a80ff`, `#6f7c96` scattered in TSX | No system; recolouring needs a grep | All colours as tokens in `@theme`; components reference tokens only |

## B. Hero

| # | Tell | Where | Why | Fix |
|---|---|---|---|---|
| B1 | Pulsing "ping" hotspots, white dot + blue halo, infinite | `.spot-dot`, `.spot-dot::after`, `@keyframes ping` (`globals.css:234-262`) | Radar-ping dots are a stock AI/crypto motif, and they pulse forever | Remove. Callouts = thin leader line from the duct to a **solid black label box** with mono caps (ref 6). Static |
| B2 | Glassy labels: translucent navy + `backdrop-filter: blur(6px)` + 1px white border | `.spot-label` (`globals.css:263-276`) | Glassmorphism chip; weak contrast, looks like a tooltip | Opaque `#0E0E0F` box, white mono text, no border, no blur. Number in orange |
| B3 | Edge-fade masks and two gradient shades over the drawing | `.hero-stage` mask (`:169-172`), `.hero-shade` (`:189-196`, `:327`) | Soft vignettes are a "make it cinematic" crutch. They exist only because the clip's background (`rgb(2,10,31)`, lighter at the bottom `8,16,37`) does not equal the page colour | Recolour the clip onto a **perfectly flat** background equal to the section colour; delete masks and shades. Crisp edge-to-edge drawing |
| B4 | Faint grid + bloom baked into the clip | `public/hero/house.mp4`, `house.jpg` | Low-contrast grid and glow under the ducts = generated-image texture | In the recolour pass clamp the floor: anything below a luminance threshold becomes pure background; ducts become flat fill with at most 2 tones for faces (ref 6 orange has exactly that) |
| B5 | Endless marching dashes in the ducts | `.flow path`, `@keyframes flow` | Client asked for "draws once"; a perpetual loop keeps the GPU awake and cheapens the still | Either drop, or run 2-3 cycles after the draw and stop. Never infinite |
| B6 | Headline formula | `Hero.tsx:10-12` "Aer curat, proiectat până la ultimul detaliu." | Abstract benefit + craft cliché, three lines, coloured last line. Could sell anything | State what the company is: Komfovent ventilation, designed, fabricated, installed in Moldova. Set in label boxes or large mono/condensed caps |
| B7 | Eyebrow with a small blue square bullet | `Hero.tsx:113-116`, repeated on series, product, contact | The "status pip + mono caps" eyebrow is on every generated page | One distributor mark placed once (header or hero corner) as a proper lockup, not a bullet line |
| B8 | Text column floats bottom-left over the drawing; H1 collides with the house | `Hero.tsx:112`, shot-d.png ("proiectat până la" touches the wall) | Overlap handled by gradient instead of layout | Give type and drawing their own grid columns; drawing may bleed off the right edge, type never sits on lines |
| B9 | Two-button pair "filled + ghost" | `Hero.tsx:127-135` | Default pair. Ghost button outline at 22% white is nearly invisible | One primary action. Secondary becomes a plain text link with an arrow |
| B10 | Phone hero: drawing scaled to 138vw and cropped, one leftover label, buttons of unequal width stacked | `globals.css:306-336`, m1.png | Reads as a desktop hero squeezed | Phone gets the drawing first, full width, uncropped (dedicated crop of the clip or `object-position` on the duct riser), then type, then one full-width button |

## C. Section recipe and layout

| # | Tell | Where | Why | Fix |
|---|---|---|---|---|
| C1 | Every section = mono eyebrow + coloured `0N` + giant H2 + grid | `Services.tsx:35-41`, `Equipment.tsx:43-47`, `Solutions.tsx:44-50`, series page `:85,114,123,143`, product page features/specs/docs | The uniform recipe is the strongest tell after the blue. Numbers are decoration: on the product page `01` and `03` share a column and `04` is an accordion | Drop section numbering. Each section gets its own structure: services as a process tied to the house drawing; equipment as a two-panel product spread; solutions as a table/selector. Use numbers only where order is real (the 4 service steps) |
| C2 | Numbering everywhere else too | hero spots `01-04`, service rows, equipment cards `01/02`, solution cards `01-04`, mobile menu `01-05`, applications list | Six independent 01..0N counters on one page | Keep exactly one numbered sequence per page |
| C3 | Identical vertical rhythm | `.section { padding-block: clamp(88px,11vw,176px) }` on all sections; `mt-[clamp(40px,5vw,80px)]` before every grid | Monotone cadence; nothing feels more important | Three spacing tiers (tight data blocks, normal, one very generous "pause"). Let sections butt together when they belong together |
| C4 | Dark / light / light+grid / blue / dark stacking | `page.tsx` order; h1.png, h2.png | Alternating bands is template rhythm; the 64px grid background appears on 5 different surfaces | Mostly light page (white + warm paper) with graphite reserved for the hero and one more moment. Grid background at most once, or not at all — the drawing already carries the blueprint idea |
| C5 | `.blueprint-grid` / `.blueprint-grid-light` wallpaper | `globals.css:55-66`; Services, Solutions, series hero, product hero, contact | Faint CSS grid behind content is the generic "technical" texture; ref 5/6 have none | Remove. If a technical device is wanted, use real drawing furniture sparingly: dimension line, section mark, title block in the footer |
| C6 | Corner ticks `.frame` in blue on every white card | `globals.css:556-579`; Equipment, Gallery, subtypes, control image, form success | Viewfinder corners = stock "tech" ornament, used 6+ times | Delete. Plain white cards with a hairline or nothing (ref 6) |
| C7 | Four equal cards with icon top-left, number top-right, title, text, footer rule | `Solutions.tsx:51-65`, `.sol` | The canonical feature-card grid | A single comparison table (space type → series → airflow range from real data → link), or two columns by series. No icons needed |
| C8 | Home page has only 4 beats and no proof | `page.tsx` | Feels thin; "expensive" sites show the object. No facts can be invented, but the catalogue is real | Add real material: large product photography band, real spec strip computed from data (airflow ranges, model counts, recovery — already computed in `Equipment.tsx:35`), the control panel image, datasheet availability |
| C9 | Max width 1440 with everything left-aligned in the same two-column `1.4fr/1fr` split | `Services.tsx:33`, `Cta.tsx:13`, series hero `:48` | Same split 4 times | Vary: one full-width statement, one asymmetric 4/8, one centred narrow column |
| C10 | Contact page half empty | `contact/page.tsx`, contact-d.png: 300px of dead navy under the form, no contact rows because data is null | Looks unfinished | Until contacts exist: form is the page. Wider form, space-type selector as large tiles, visible "what happens next" 3 lines. Left column fills in when `company` is filled |
| C11 | Footer has a "Contact" heading over almost nothing; generic 4-column footer | `Footer.tsx:31-39`, h2.png | Empty column advertises missing data | Hide the column while contacts are null; footer as a drawing title block (project, drawn by, sheet, languages) |

## D. Type

| # | Tell | Where | Why | Fix |
|---|---|---|---|---|
| D1 | Geometric sans, weight 500, tracking −0.035em, line-height 1, sentence case, trailing period — for every heading at 34–150px | `.display`, `.h2`, `.svc-title`, series H1 `clamp(52px,8.6vw,150px)` | The "Linear/Vercel" heading. Giant + medium + tight is the default generated headline | Pick a real hierarchy with contrast of *kind*, not just size: mono or condensed caps in black boxes for labels/hero (ref 6), a calm text sans for reading. Cap display size (~72px desktop); stop ending headings with periods |
| D2 | JetBrains Mono 11px caps with 0.14em tracking used ~40 times | `.eyebrow`; down to `text-[9px]` in `Catalog.tsx:80` and `10px` in Equipment | Mono micro-labels as seasoning; 9px is unreadable on phone | Mono is a *voice* here (ref 6), so use it bigger and less often: 12–13px minimum for labels, and as the display face. Never below 11px |
| D3 | `font-feature-settings: "ss01", "cv11"` | `globals.css:28` | Those are Inter's feature names pasted onto Onest — literal copied boilerplate | Remove, or set features that the chosen font has |
| D4 | Wordmark = letterspaced caps "KOMFOVENT" + mono "MOLDOVA" | `Header.tsx:54-55`, `Footer.tsx:17` | Fake logo made from tracking. Next to the real brand it looks like an imitation | Use the manufacturer's logo if the distributor is permitted (ask); otherwise a plain text lockup "Komfovent · distribuitor oficial Moldova" without pretending to be a logo |
| D5 | Stat values in sans 44px with mono caption above | series hero `:71-78`, product `:104-109` | The "metric tile" pattern; on phone labels wrap to 2 lines so values misalign across the row (pm1.png) | Specs as a ruled table row with tabular numerals; values share a baseline; unit in smaller size |
| D6 | All-caps mono button text, 12px, 0.1em | `.btn` | Long RU/RO strings ("ЗАПРОСИТЬ ПРЕДЛОЖЕНИЕ НА ЭТУ МОДЕЛЬ") become 330px slabs (p1.png, pm1.png) | Shorter labels ("Cere ofertă"), sentence case or tighter caps, model name carried by context |

Fonts verified in this project's `next/font` data (`node_modules/next/dist/compiled/@next/font/dist/google/font-data.json`) as having `latin-ext` + `cyrillic`: **Geist, Geist Mono, IBM Plex Sans, IBM Plex Mono, JetBrains Mono, Martian Mono (wdth+wght axes), Roboto Mono, Onest, Golos Text, Manrope, Inter Tight, Sofia Sans / Semi Condensed / Condensed, Roboto Condensed, Roboto Flex, Science Gothic, Commissioner, Wix Madefor Display, Unbounded, Oswald**. No Cyrillic (do not propose): Space Grotesk, Space Mono, Mona Sans, Instrument Sans, Bricolage Grotesque, Archivo, DM Mono, Azeret Mono, Red Hat Mono, Funnel Display, Schibsted Grotesk; Hanken Grotesk has only `cyrillic-ext`. Closest to ref 6: mono display = Martian Mono or JetBrains Mono at real size; body = Geist or Golos Text.

## E. Buttons, hovers, motion

| # | Tell | Where | Why | Fix |
|---|---|---|---|---|
| E1 | Hover colour flood on service rows (blue wipes up, arrow slides in) | `.svc::before`, `.svc:hover` (`globals.css:392-436`) | Awwwards-template row hover; rows are not even links, so the flood promises a click that does nothing | Rows are static content. No hover on non-interactive elements |
| E2 | Card inverts to navy on hover | `.sol:hover` (`:483-495`) | Same: decorative hover on a non-link | Remove |
| E3 | Image zoom 1.05–1.06 on card hover, title turns blue | `.pcard:hover`, `Equipment.tsx:52,59` | Stock e-commerce hover | One quiet signal: underline/arrow shift, or a 1px ink outline on the card |
| E4 | Arrow glyph `→` nudging 5px in every button | `.btn .arrow` | Ubiquitous | Keep on one primary button only, or drop |
| E5 | Same reveal on every element: fade + `translateY(28px)`, 0.9s, staggered 80/160ms | `[data-reveal]` (`:125-151`), `--d` in every component, `.hero-in` | Fade-up-on-scroll for everything is the generic "scroll animation"; 0.9–1.2s is slow and delays reading | Purposeful, few: rules that draw (keep `data-reveal="line"`), a duct/leader line that extends as a section enters, product photo clip-reveal once. Body text does not animate. 300–500ms |
| E6 | Catalogue cards re-animate on every filter change | `Catalog.tsx:69` `key`, `.pcard` `cardIn` | Whole grid flashes when a chip is pressed | No entrance on filter; instant swap or 120ms opacity |
| E7 | Glass header: `bg-ink/80 backdrop-blur-md` | `Header.tsx:49` | Blur-glass nav | Opaque bar, hairline bottom, or nav in a solid black label box |
| E8 | Glass form fields: white 4% fill, white 16% border, blue-tinted focus | `.field` (`:598-620`) | Low contrast "dark glass" inputs; placeholders as the only labels (fails when filled) | Light surface form, real labels above fields, 1px ink border, ink focus ring |
| E9 | `scroll-behavior: smooth` globally | `globals.css:22` | Makes anchor nav from other pages feel laggy | Keep only for in-page anchors, or remove |
| E10 | Button system: 4 variants (primary/ghost/dark/line), all 52px mono caps rectangles | `.btn-*` | Too many, none distinctive | Two: flat solid (yellow/orange per ref 6, black text) and text link |

## F. Product photography handling

| # | Tell | Where | Why | Fix |
|---|---|---|---|---|
| F1 | Pure-white photo slab dropped on navy | series hero `:66`, `Gallery.tsx:10`, s1.png, p1.png, pm1.png | The white rectangle is the brightest object on screen and looks pasted; proves the dark theme fights the assets | Product and series heroes on **light** surfaces. Photo on white panel that continues into a white page, or on `#EDECE9` with `mix-blend-mode: multiply` so the JPEG white vanishes. Dark stays for the home hero only |
| F2 | Subtype renders with their own pale-blue gradient background cropped by `object-cover` inside white cards | series page `:89-92`, s1.png | Box inside a box, two different whites | Give these images a matching tinted panel edge to edge, or swap for the clean white-background model photos |
| F3 | Catalogue thumbnails float at different scales with 8% padding | `.pcard-img`, s2.png | Units look randomly sized; tall unit vs flat unit | Common baseline: align to bottom of the cell, consistent max-height, hairline "floor" rule |
| F4 | Thumbnails strip with blue outline | `Gallery.tsx:26` | Blue again | Ink outline or underline bar |

## G. Icons and illustration

| # | Tell | Where | Why | Fix |
|---|---|---|---|---|
| G1 | Four generic pictograms (house, block, shop, factory) with a blue bar | `Solutions.tsx:28-37` | Clip-art level; unrelated to the hero's drawing quality | Either remove, or draw them as true thin-line elevations in the hero's language with the duct run in solid orange (ref 6 cards use fine line illustrations). All four must share stroke weight and scale |
| G2 | Unicode `→`, `+`, `/` as UI icons | buttons, accordion, breadcrumbs | Font-dependent glyphs, uneven weight | One small SVG arrow drawn at the linework stroke weight |

## H. Copy tone (RO and RU mirror each other)

| # | Tell | Where | Why | Fix |
|---|---|---|---|---|
| H1 | "Nu vindem doar echipament." / "Мы не просто продаём оборудование." | `Services.tsx:7,18` | The "not just X" construction is the most recognisable AI sentence | Say what is done: "Calculăm, desenăm, confecționăm, montăm." |
| H2 | "Un singur partener, de la primul desen până la aerul din cameră." | `Services.tsx:6` | "One partner, from A to Z" slogan | Label heading: "Proiectare, confecție, montaj, import" |
| H3 | "Ventilație gândită pentru spațiul tău." / "pentru orice clădire." | `Solutions.tsx:6`, `Equipment.tsx:9` | Empty universals | "Ce serie se potrivește" / "Domekt și Verso Standard" |
| H4 | "Hai să vorbim" eyebrow + "Spune-ne despre proiect. Revenim cu soluția și cu prețul." | `Cta.tsx:5` | Stock CTA voice; also promises a price turnaround nobody confirmed | Plain instruction: "Trimite planul sau suprafața. Primești unitatea recomandată și traseul." No promises about speed ("în cel mai scurt timp" in `ContactForm.tsx:7` is fine but vague) |
| H5 | Adjective triplets: "Silențioase, compacte, cu automatizare integrată" | `Equipment.tsx:10`, Solutions items | Rule-of-three filler | Replace with data already in the catalogue: airflow range, number of models, recovery %, control system |
| H6 | Every heading is a full sentence with a period | all H1/H2 | Uniform cadence | Headings as labels; sentences live in body text |
| H7 | Unused "Derulează/Листайте" strings | `Hero.tsx:17,28` | Dead copy | Delete |

What is fine in copy: the four service descriptions are concrete (flows per room, fabricated to drawing dimensions, commissioning and balancing). Keep their substance, trim the endings.

## I. Phone and tablet specifics

- `m1.png`: hero type, then two stacked buttons of different widths, then a cropped drawing with one orphan label — fix per B10.
- `pm1.png`: 2×2 stat grid with wrapped labels and misaligned values; 9–11px mono labels; white photo slab on navy; long caps button. Fix per D5, D6, F1.
- Catalogue is 2 columns on phone with three 9px spec labels per card (`Catalog.tsx:78-90`): unreadable. One line of specs in 13px, or a single column list with photo left.
- Tablet (768–1023) gets the phone hero until 860px and then the desktop absolute layout; there is no tablet composition. Needs its own breakpoint check.

---

## Recommended hero recolour (the three hex values the constraint asks for)

Baseline, closest to ref 5 with ref 6's accent:

- background `#1D1E20` (flat, identical to the hero section colour)
- lines `#EDEBE6`
- ducts `#F26A1B` (shaded faces may map to `#C9530F`; nothing else in the frame carries hue)

Alternative matching ref 6 literally: background `#5B5E64`, lines `#FFFFFF`, ducts `#F26A1B`.

Recolour notes: classify pixels by blueness → duct mask (flat fill, two tones by source luminance); remaining luminance → line alpha over the flat background; clamp everything under the noise floor to pure background so the baked grid and vignette disappear. Regenerate `house.mp4`, `house-720.mp4`, `house.jpg` from the same pass.

Open decision for the direction: ref 6 uses orange for the drawing and a separate flat yellow for the CTA. Either is defensible; if two warm colours are used, orange must stay exclusive to ducts/air path and yellow exclusive to the one action.

---

## Genuinely good — keep

1. **The hero idea and its engineering**: line-drawn cutaway house, ducts as the only solid colour, plays once; `house-720.mp4` for phones; fallback to the still when autoplay is refused or reduced motion is set (`Hero.tsx:46-65`). Keep all logic, recolour the asset.
2. **The drawing itself** (`house.jpg`): composition, level of interior detail, the riser + two branches + unit read instantly. It is the one ownable asset.
3. **Square corners, no shadows, no rounded cards, no gradient blobs.** Already on the right side of the references.
4. **Hairline-divided catalogue grid** (`gap-px` on a tinted parent, `Catalog.tsx:69`) and the ruled spec table (`.spec`). This is the Komfovent-card logic (ref 1) and reads as engineered.
5. **Real numbers computed from data**, nothing invented: model counts, airflow ranges, max recovery (`Equipment.tsx:35`, series page `:35-41`), key specs on the product page. Use more of this, not less.
6. **Information architecture and data layer**: routes, RO/RU, static params, catalogue filters with `aria-pressed`, related models by nearest airflow, datasheet/manual links, accessories accordion, `?model=` prefill into the form, honeypot, hidden-until-filled company fields.
7. **Mono for numeric values** (tabular, units in a lighter tone) — matches ref 6; keep, at readable sizes.
8. **Motion plumbing**: one tiny IntersectionObserver (`Reveal.tsx`), `data-reveal="line"` rule draw, `--ease-out-quint`, `:active` scale 0.97, hovers gated behind `@media (hover: hover)`, full `prefers-reduced-motion` block. Keep the mechanism, cut what it is applied to.
9. **Mobile menu** mechanics (grid-rows expansion, body scroll lock) — restyle only.
10. **Service copy substance** (see H). Concrete, no fake claims anywhere on the site.
11. `text-wrap: balance` on headings, `clamp()` fluid sizing, `.wrap` gutter logic.

## Priority order for the redesign

1. Palette swap to neutral graphite/paper + one orange; recolour the clip flat; delete masks, shades, glow, ping, glass (A, B1-B5).
2. Type system with mono/label-box voice and a readable body face; kill the eyebrow+number recipe (C1, C2, D).
3. Product and series pages onto light surfaces so the white-background photos look intended (F).
4. Recompose home sections so no two share a structure; replace the blue CTA band and the icon card grid (A5, C7, C8).
5. Remove decorative hovers; reduce reveals to a few purposeful ones (E).
6. Copy pass, RO and RU together (H).
7. Phone/tablet compositions designed, not derived (I).
