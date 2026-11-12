# Direction: "Planșa" (the drawing sheet) — reference-faithful

Built on the client's two references: `images/6.png` (mid-grey board, white wireframe, one solid orange element, mono caps in solid black boxes, plain white cards with line drawings) and `images/5.png` (charcoal with fine white technical linework). Colours below were sampled from those files (6.png board = #53565C–#646970, orange = #ED7D31, card = #FFFFFF, chip = #F3F3F3; 5.png = #202124–#242628) and then tightened.

## 1. Concept

The whole site is one set of engineering drawing sheets for a ventilation project: neutral grey board, white linework, type set like drawing annotations, and one orange that marks only what the company actually sells — the air path with recovered heat. Every page carries real drafting furniture (title block, numbered balloons, dimension lines built from the real `dims` data, ruled spec tables) instead of decoration.

Why it reads expensive rather than templated:
- **No colour does the selling.** Three neutral fields and one accent used on under 2% of any screen. Template sites flood sections with the brand colour; this one never does (the current full-blue CTA band disappears).
- **Small, confident type.** Only the H1 is large. Section headings drop from 60–90 px sans to 24–36 px mono caps. Expensive print work is quiet; templates shout.
- **Details are derived from data, not invented.** Dimension lines show the model's real mm, the sheet number is the real section index, the title block lists the real series. Nothing is ornamental, so nothing looks generated.
- **Sharp geometry.** Zero radius, zero shadow, zero gradient, zero glow, zero background grid. Hairlines and solid fills only.

## 2. Palette

No blue anywhere. Greys keep the very slight cool cast of the references (B is 6–10 above R), which reads as "air" and keeps pure-white product photos from looking yellowed, but stays far from navy.

| Token | Hex | Role |
|---|---|---|
| `--ink` | `#16171A` | Label boxes, footer, primary text on light, text on the accent |
| `--graphite` | `#202225` | Dark sections (reference 5): solutions, series advantages, product header strip |
| `--graphite-2` | `#2B2E32` | Raised cell / hover on dark, input fill on dark |
| `--board` | `#5C6066` | Hero and service field (reference 6). Also the hero clip background |
| `--board-2` | `#6E7278` | Translucent-looking stat cell on board (solid, no alpha blur) |
| `--paper` | `#F1F1EF` | Light page background between white sheets |
| `--white` | `#FFFFFF` | Cards, product photo cells, catalogue sheet. Must be pure white: photos dissolve into it |
| `--chip` | `#F3F3F3` | Chip fill on white cards (as in reference) |
| `--rule` | `#D9DADC` | Hairlines on light (1 px) |
| `--rule-strong` | `#16171A` | Table header rule, title-block outer frame on light (1 px) |
| `--rule-dark` | `rgba(255,255,255,.16)` | Hairlines on graphite/board |
| `--line` | `#F4F5F6` | Linework colour on board/graphite (SVG strokes, clip lines) |
| Text on light | `#16171A` / `#54585D` / `#6B6E73` | primary / secondary / labels (17.9 / 7.2 / ≥4.5 on white) |
| Text on board | `#FFFFFF` / `#E6E7E9` | primary / secondary (6.3 / 5.1). No third level on board |
| Text on graphite | `#F4F4F2` / `#B5B8BC` / `#85888D` | primary / secondary / labels (14.5 / 8.0 / 4.5) |
| `--heat` | `#F2681C` | THE accent, "recovered heat" |
| `--heat-shade` | `#B84C12` | Only the shaded faces of the ducts inside drawings (reference uses #B65523 the same way). Never in UI |

**Why this orange.** Komfovent sells heat recovery: the product's entire value is warm energy that is not thrown outside. In HVAC drawings the warm air stream is drawn warm-coloured; on a neutral grey sheet the warm path is the only thing with temperature. It is also the exact treatment of reference 6. It is slightly redder and deeper than the reference's #ED7D31 so it does not read as construction-site/hi-vis orange and so `--ink` text on it reaches 5.8:1. One accent replaces the reference's orange + yellow pair: the CTA uses the same orange.

**Where `--heat` is allowed (complete list):**
1. Ducts and the ventilation unit in the hero clip and in every line illustration (one filled element per drawing).
2. The primary CTA button fill, with `--ink` text. Maximum one per viewport.
3. A 6 px solid square as a state marker: inside chips (reference: "PREFABRICATED ▪"), active filter, current nav item, current language, "NOU" tag.
4. The heat-recovery efficiency value: a 2 px orange bar under that one number (series stats, product stats, catalogue row). It is the only spec that is "heat".
5. `:focus-visible` outline (2 px, offset 2 px) and `::selection` (orange background, ink text).

Forbidden for orange: any text colour, links, headings, section backgrounds, borders of cards, icons, hover fills of large areas, numbers other than the efficiency underline. Orange on white is 3.1:1, so it is never text.

**Hero clip recolour:** background `#5C6066`, lines `#F4F5F6`, ducts `#F2681C` (shaded duct faces, if the source has a darker tone, map to `#B84C12`). Recolour per frame by decomposition, not hue rotation: `duct = clamp((B − max(R,G)) · k)`, `line = clamp(luma − luma_bg)` with a floor that kills the current blue haze/grid; `out = bg + line·(lineColour − bg) + duct·(ductColour − out)`. Encode with `-color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv`; then read the decoded background pixel in Chrome and Safari and set `--board` on the hero to that measured value if it differs, and feather the stage edge 24 px with `mask-image` so any 1-level mismatch is invisible. Regenerate `house.jpg` (still) and `house-720.mp4` from the recoloured frames.

## 3. Typography

Two families, both verified in `next/font/google` font data shipped with this project's Next 16 (`subsets` include `latin-ext` for ș ț ă â î and `cyrillic`):

- **IBM Plex Mono** — `subsets: ["latin","latin-ext","cyrillic"]`, weights `400, 500` (static). Display, headings, labels, numbers, buttons, nav. Chosen over the current JetBrains Mono because it is a drafting/engineering face rather than a code-editor face, and its Cyrillic caps are even in colour.
- **Onest** (already installed; `latin, latin-ext, cyrillic`, variable) — running text only, weights 400 and 500, never above 20 px, never for headings.

Remove JetBrains Mono. Remove `font-feature-settings: "ss01","cv11"`; set `font-variant-numeric: tabular-nums` on everything mono.

| Role | Family / weight | Size | Line | Tracking | Case |
|---|---|---|---|---|---|
| Display H1 (in ink boxes) | Plex Mono 500 | `clamp(28px, 4.4vw, 72px)` | 1.0 | −0.01em | UPPER |
| Series/product H1 (in ink boxes) | Plex Mono 500 | `clamp(28px, 3.6vw, 56px)` | 1.0 | −0.01em | UPPER |
| H2 section | Plex Mono 400 | `clamp(22px, 2.3vw, 34px)` | 1.18 | 0 | UPPER, `max-width: 26ch` |
| H3 card title | Plex Mono 400 | 20 px (18 phone) | 1.2 | 0.01em | UPPER |
| Lead | Onest 400 | `clamp(17px, 1.3vw, 20px)` | 1.5 | 0 | sentence |
| Body | Onest 400 | 15.5 px | 1.6 | 0 | sentence, `max-width: 62ch` |
| Label / ID line | Plex Mono 400 | 11 px | 1 | 0.08em | UPPER |
| Label box (small) | Plex Mono 500 | 11 px, padding 6px 8px | 1 | 0.06em | UPPER, white on ink |
| Button | Plex Mono 500 | 12.5 px | 1 | 0.06em | UPPER |
| Spec value | Plex Mono 400 | 14 px (table), 28–40 px (hero stats) | 1.1 | 0 | as data |
| Unit | Plex Mono 400 | 0.62em of its value, secondary colour | | 0.04em | as data |

H1 box construction (each line is its own box, widths differ, exactly as in reference 6):
```css
.boxed > span { display: table; background: var(--ink); color: #fff;
  padding: .14em .3em .1em; margin-top: -1px; }      /* one <span> per line */
```
Lines are broken by hand in the copy (already `h1a/h1b/h1c`); on phone 28 px gives 20 characters per line inside a 358 px column — the longest existing line (`СПРОЕКТИРОВАННЫЙ`, `PROIECTAT PÂNĂ LA`) fits. The current pale-blue third line becomes the same white-on-ink as the others; no coloured words in headings.

Numbers and specs: always mono, tabular; value and unit are separate elements (`<data>` + `<span class="u">`); multiplication sign `×` not `x` in dimensions (`460 × 280 × 780`); thin non-breaking space between value and unit; ranges with en dash. Model names (`DOMEKT R 400 V C8`) are set in mono caps everywhere — they are part numbers, treat them as such.

## 4. Layout system

- **Grid:** 12 columns, max content width 1360 px, column gap 24 px (16 phone), side margin `clamp(16px, 4vw, 56px)`. All cards share borders (gap 0, 1 px rules) or sit 24 px apart; nothing in between.
- **Vertical rhythm:** 8 px base. Section padding `clamp(64px, 8vw, 128px)`. Header 64 px.
- **Sheet rail:** on ≥1100 px each section has a 56 px left rail separated by a hairline; in it, top: the sheet code in a small label box (`01`, `02`…), bottom: section name rotated 90° in 11 px mono. On smaller screens the rail collapses into one line above the heading: `[01] SERVICII`. This replaces every "eyebrow" on the site.
- **Three fields, never the same twice in a row:** board `#5C6066` → white/paper → graphite `#202225`. The field tells you what kind of content you are in: board = the drawing (hero, services on white cards), white = products (photos dissolve), graphite = reference/technical reading (solutions, advantages), ink = footer.
- **Each home section has a different skeleton** (this is the cure for "eyebrow + heading + cards" ×5):

| Section | Field | Skeleton |
|---|---|---|
| Hero | board | Full-bleed drawing right, boxed H1 left, title block pinned bottom |
| Services | board (continues hero, no seam) | 4 white cards in an offset 2×2 staircase, first row overlaps the hero by 72 px |
| Equipment | white | Two full-width horizontal "plates": photo with dimension lines one side, ruled data table the other, mirrored on the second |
| Solutions | graphite | One ruled 4-column table with large line drawings; no cards |
| CTA | paper | A single drawing title block, 12 columns wide |
| Footer | ink | Title-block grid |

- **Breakpoints:** 600 / 900 / 1100 / 1360 (px in media queries, see the project's known Tailwind px-vs-rem trap). Tablet (600–1099): rail collapses, services 2×2 without offset, equipment plates stack photo over table, solutions table 2×2. Phone: single column, hero drawing above the text at 16:10 crop, title block becomes 2 columns.

## 5. Signature details

1. **Ink label boxes.** Solid `#16171A` rectangles, white mono caps, zero radius. Three sizes only: H1 lines; 11 px tags (sheet code, hero callouts, table header cells); the wordmark `KOMFOVENT` in the header sits in one. Rule: a label box always touches something (a leader line, a card edge, a rule) — it never floats.

2. **Title block (cartouche).** A bordered grid of cells, each with an 11 px label on top and a 14 px mono value, like the stamp in the corner of a drawing. Used three times: bottom edge of the hero, the CTA, the footer. Only real values:
   - `PROIECT` Ventilație cu recuperare de căldură · `SERII` Domekt / Verso Standard · `LUCRĂRI` Proiectare · Confecție · Montaj · Import · `STATUT` Distribuitor oficial Komfovent · `ȚARA` Republica Moldova · `FOAIA` 01 / 05 · `LIMBA` RO | RU (the language switch lives here in the footer).
   ```css
   .tb { display:grid; grid-template-columns:repeat(12,1fr); border:1px solid currentColor; }
   .tb > * { padding:12px 14px; border-right:1px solid var(--r); border-bottom:1px solid var(--r); }
   ```
   No scale, no drawing number, no author, no date other than the build year — those would be invented.

3. **Dimension lines from real data.** Every product photo on the product page and the two equipment plates carries overall dimensions taken from `model.dims`, drawn in SVG over the white cell: a horizontal line under the photo and a vertical line at its right, 1 px `#16171A`, with 45° architectural ticks at both ends, extension lines 8 px, and the value centred in a white-backed mono 11 px label (`780`), unit `mm` once in the corner. Third dimension as a note: `ADÂNCIME 280`. Order follows the existing spec label (the site already prints Ш×В×Д / L×Î×A — keep that mapping). The lines span a fixed 72% of the cell and are a convention for overall size, not a trace of the photo. Series-level plates use the range of the series' models (min–max from the data).

4. **Numbered balloons and leaders.** Hero hotspots become drafting balloons: 22 px circle, 1 px white stroke, mono number inside, a leader line (1 px white, one 45° elbow, drawn as SVG polyline) ending in a small ink label box. The same balloon numbers key the services cards (`01 PROIECTARE` …) — the hero drawing is the legend of the page. Hero callout texts stay the four existing strings.

5. **Line illustrations with one hot element.** White cards hold a single-weight line drawing (stroke 1.25 px `#16171A`, `fill:none`, round joins, `vector-effect: non-scaling-stroke`) bleeding off the card's right edge like the crane in reference 6, with exactly one shape filled `--heat`:
   - Proiectare: floor plan fragment, the duct run filled.
   - Confecție: rectangular-to-round duct transition piece, unfolded; one flange filled.
   - Montaj: ceiling section with hangers and a duct; the duct filled.
   - Import: the Domekt unit on a pallet in isometric; the unit's heat-exchanger wheel filled.
   - Solutions (on graphite, white strokes): house, apartment block, shopfront, hall — in each, the ventilation unit + trunk duct filled. Drawn 200 px tall, not 80 px icons.
   Hand-authored inline SVG, ≤ 40 path nodes each, all on one 4 px grid and one isometric angle (30°) so they look like one set.

6. **Ruled engineering tables.** Spec tables are real tables: three columns `PARAMETRU | VALOARE | U.M.`, header row = ink label box row, 1 px `--rule` between rows, 1 px `--rule-strong` top and bottom, values right-aligned tabular, units in their own left-aligned column, row height 44 px, groups (`AER`, `ACUSTICĂ`, `ELECTRIC`, `GABARIT`, `FILTRE`) introduced by a row in 11 px label style. The catalogue filter bar and catalogue rows reuse the same rules.

7. **Drafting hatch.** `repeating-linear-gradient(135deg, transparent 0 6px, var(--rule) 6px 7px)` — used for image-loading placeholders, empty contact cells (while company data is `null`), and disabled states. It replaces skeleton shimmer and replaces the 64 px background grid, which is deleted everywhere.

8. **Registration crosses.** A 9 px `+` (two 1 px lines) at the four corners of every sheet-like container (hero stage, plates, title block), 12 px outside the corner. Replaces the current blue corner brackets.

## 6. Page by page

### Header / menu
- Height 64 px, transparent over the board hero; after 24 px of scroll it becomes solid `--ink` with a 1 px bottom rule (plain colour switch, no blur).
- Left: `KOMFOVENT` in an ink label box (on the hero the box is `--ink`; on the solid header it inverts to white box / ink text), then `MOLDOVA` 11 px label.
- Centre: nav in Plex Mono 12 px caps, 0.06em. Current item = 6 px orange square before it. Hover = 1 px underline growing from left.
- Right: `RO | RU` (current marked with the orange square), then a small ghost button `CERE O OFERTĂ` (1 px white border; the orange fill is reserved for the hero button in the first viewport, so the header one is outlined). Phone number appears left of it only when `company.phone` is set.
- Mobile menu: full-screen `--ink` sheet; items as a ruled list, 28 px mono caps, numbered `01–05`, each row 64 px; title block with language switch at the bottom; one orange CTA at the very bottom. Opens with a 240 ms clip from the top.
- Versus now: no sans nav, no navy, wordmark boxed.

### Home — hero
- Field `--board`, min-height `100svh` (max 920 px). Recoloured clip on the right 62% (desktop), drawing itself once on load as now; orange ducts.
- Left column, bottom-aligned: sheet tag `[01] DISTRIBUITOR OFICIAL KOMFOVENT · REPUBLICA MOLDOVA` (small ink box + label), boxed H1 in three lines, lead in Onest 18 px white max 40ch, then buttons: primary orange `CERE O OFERTĂ →` (52 px high, ink text) and secondary: white box with ink text `VEZI ECHIPAMENTELE` (as the white chip-buttons in the reference), not an outline.
- Balloons 1–4 with leaders and ink labels appear after the clip ends (existing `is-done` logic).
- Bottom edge: the title block, full width, white 1 px lines on board, sitting on the fold.
- The animated dashed "flow" overlay stays but in `#FFFFFF` at 70% opacity, 1.5 px, and only on the ducts.
- Delete: hero shade gradient, blue glow, background grid, the scroll hint.
- Phone: clip first (16:10, cropped to the right 70% of the frame where the ducts are), one balloon only, then H1, lead, full-width stacked buttons, title block as 2-column grid.

### Home — services (same board field, no boundary line)
- Sheet rail `02 / SERVICII`. H2 left 5 columns: existing heading in mono caps 34 px; existing paragraph right-aligned to columns 8–12.
- Four white cards, 2×2, the right column pushed down 56 px (staircase). Card = reference 6 "TOWER CRANE" card exactly: top-left ID line in `#6B6E73` (`SRV-01`), H3 mono caps, body Onest 15 px max 34ch, bottom-left a `--chip` chip with the orange square (`BALON 01` — linking it to the hero balloon), line illustration on the right 40% bleeding off the edge. Card padding 32 px, min-height 300 px, no border, no shadow, no radius.
- Versus now: the giant-word accordion list on navy is gone.

### Home — equipment
- Field white; sheet rail `03 / ECHIPAMENTE`. H2 34 px.
- Two plates, each full width, 1 px `--rule` frame with registration crosses, split 7/5: photo cell (pure white, photo `object-contain` with 12% padding, dimension lines from the series' dims range) and data cell: series name in a boxed heading (`DOMEKT`), the existing one-sentence description, then a ruled 3-row table using the existing three facts (airflow range, model count, recovery up to / automation), then `VEZI SERIA →` as a full-width row link at the bottom of the cell (ink text, arrow slides 6 px on hover; whole plate is the link).
- Second plate mirrored (data 5 / photo 7). The efficiency value carries the orange underline.
- Versus now: no equal twin cards with oversized sans names; photos are no longer empty white boxes floating on tinted paper because the whole section is white and the frame is a drawn rule.

### Home — solutions
- Field `--graphite` (reference 5). Sheet rail `04 / SOLUȚII`.
- One table, four columns divided by `--rule-dark` verticals, top and bottom rules. Each column: number `01`, 200 px white line drawing with the orange unit+duct, H3 mono caps white, body in `#B5B8BC`, and a bottom row `SERIA RECOMANDATĂ ........ DOMEKT` with a dotted leader (`border-bottom: 1px dotted`) — the recommended series is a link to that series.
- Hover on a column: background `--graphite-2`, drawing's orange element stays, nothing moves.
- Versus now: no white cards on a gridded paper, no blue bars.

### Home — CTA
- Field `--paper`. No coloured band. A single title block spanning 12 columns, ink 1 px frame, white cells:
  - cell A (6 cols): existing headline as mono caps 30 px, not boxed.
  - cell B (3 cols): `01 TRIMIȚI` — "planul sau suprafața și numărul de camere".
  - cell C (3 cols): `02 PRIMEȘTI` — "unitatea potrivită și traseul de tubulatură". (Both are the existing sentence split in two; no new claims.)
  - bottom row: left cells show phone / messenger only when set in `company`, otherwise hatch; right-most cell is the orange button filling the whole cell (`CERE O OFERTĂ →`, 72 px high).
- Versus now: the saturated full-width blue slab — the single most "AI landing" element — is gone.

### Footer
- Field `--ink`. Top: big title block, white rules at 16%: wordmark cell, `STATUT`, `SERII` (two links), `COMPANIE` (three links), `CONTACT` (real values or hatch + "în curând" hidden entirely if null — keep current hide logic, hatch only fills the grid hole), `LIMBA`.
- Bottom line: copyright and the UAB Komfovent trademark note in 11 px labels. Unchanged content.

### Series page (`/[lang]/[series]`)
- **Header band** on `--board`: breadcrumb as label (`SERII / DOMEKT`), boxed H1 = series name, existing hero title as lead (sentence case, Onest 20 px), intro paragraph. Right: the hero unit photo in a pure-white cell with dimension lines (range) and registration crosses. Below, stats as a 3-cell title block row (white rules on board), values 36 px mono; efficiency underlined orange.
- **Unit types** on white: not three cards. A ruled comparison table: one row per subtype (R / CF / S): 160 px photo cell | code in ink box + name | bullets as a plain list with `—` in `#6B6E73` | count of models in that subtype (derived from data) linking to the filtered catalogue. On phone each row stacks.
- **Catalogue** on white, continuous with the above (one rule between): heading `DOMEKT / 29` in mono 34 px. Filter bar as a ruled strip: group labels 11 px, options as text toggles with the orange square marking the active one (no filled black pills). Add a view toggle `GRILĂ | TABEL`:
  - Grid (default): 4/3/2/1 columns, shared 1 px rules, pure white photo cell 1:1, model name mono caps 15 px, three specs in a mini ruled row; `NOU` = ink label box with orange square, top-left.
  - Table (default on ≥1100 for Verso, where buyers compare): rows `MODEL | DEBIT m³/h | RECUPERARE % | CLASĂ | MONTAJ | AUTOMATIZARE | →`, 48 px rows, 40 px thumbnail, sortable by airflow (small JS sort on the existing array). This is the "real spec table" that makes the page feel like a manufacturer's tool.
- **Advantages** on `--graphite`: groups as a two-column ruled list; group title mono caps 22 px sticky in the left 4 columns, items in the right 8 with `--rule-dark` between; where an item has an image, show it at 96 px in a white cell at the row's right.
- **Control + applications** on `--paper`: control image in a white framed cell with crosses; systems as ink label boxes (`C6`, `C8`), methods as `--chip` chips; applications as a numbered ruled list in mono 16 px caps (down from the current 26 px sans).
- Closing CTA: the same title block as home.

### Product page (`/[lang]/[series]/[slug]`)
- **Top** on white (not dark): two columns 7/5. Left: sticky photo cell, pure white, gallery thumbnails as a ruled strip under it, dimension lines from `dims` on the main photo (toggle `COTE` on/off, default on for the first image only). Right: breadcrumb label, boxed H1 = model name on two lines (`DOMEKT R` / `400 V C8`), then a 2×2 key-figure block as a title block (airflow, efficiency with orange underline, energy class, sound pressure — whichever fields are non-null, in that priority), then the orange button `CERE OFERTĂ PENTRU ACEST MODEL →` and a white/ink-bordered secondary `FIȘA TEHNICĂ (PDF, EN)`.
- **Under it**, a thin `--graphite` strip, sticky under the header after the top scrolls away: model name, airflow, and a compact orange button. 48 px high. It is the only sticky element.
- **Specifications** on white: the ruled 3-column table (detail 6), full 12-column width at 8 columns + a 4-column side note holding features as a plain `—` list. Grouped rows. On phone the unit column merges into the value.
- **Documentation**: ruled list, each row `PDF` label box | title | size if known | `↓`. 
- **Related models** (same subtype, nearest airflow from data): 4 catalogue cells.
- Versus now: the navy hero with a white photo rectangle pasted on it is gone; the photo's white is the page's white.

### Contact
- Field `--board` top band 280 px with boxed H1 `CERE O OFERTĂ` and the existing lead; the form sits on a white sheet that overlaps the band by 96 px (card on board, as in the reference).
- The form is drawn as a title block: cells `01 NUME`, `02 TELEFON`, `03 TIP SPAȚIU` (four options as toggles with the orange square), `04 DESPRE PROIECT` (textarea, 5 rows). Labels are real 11 px labels above each field (not placeholders). Fields: no box, only the cell's rules; focus = cell's bottom rule becomes 2 px ink plus the orange focus outline. Submit = orange button filling the last cell. Success = the block is stamped: an ink label box `CERERE TRIMISĂ` rotated −3° over the form, form cells dimmed to 40%.
- Right 4 columns: contact data as a ruled list; while `company.*` is null, show nothing there and let the form take 8 columns centred (no hatch on this page, no "coming soon").

## 7. Motion

Easing: `--ease: cubic-bezier(.2,.7,.2,1)` for everything; no bounce, no spring. All motion is "drawing" or "sliding into register", never fading up from below with blur.

**Page load (hero)**
- 0 ms: clip starts (5 s, plays once; keep the existing still/reduced-motion/autoplay-refused fallbacks).
- H1 boxes: each line's ink box wipes in left→right (`clip-path: inset(0 100% 0 0)` → `inset(0)`), 520 ms, stagger 90 ms, starting at 120 ms; the text is inside the box, so it is revealed by the wipe.
- Lead and buttons: opacity 0→1 + 8 px, 400 ms, at 520 ms and 620 ms.
- Title block: rules draw (scaleX from left, 600 ms at 700 ms), then cell text fades 200 ms.
- After `ended`: balloons scale 0.6→1 with opacity (220 ms, stagger 160 ms), each leader draws with `stroke-dashoffset` (360 ms), then its label box wipes (240 ms).
- Other pages: only the H1 box wipe + 300 ms content fade.

**Scroll reveals** (existing IntersectionObserver, threshold 0.2, once only, `rootMargin: 0px 0px -10% 0px`)
- Rules/hairlines of tables and title blocks: `transform: scaleX(0→1)`, origin left, 700 ms.
- Line illustrations: `stroke-dashoffset` draw, 900 ms, then the orange element appears with a 200 ms opacity step (it is filled last — the same story as the hero).
- Dimension lines: line draws 500 ms, ticks pop, value fades 150 ms.
- Text blocks and cards: opacity + 12 px translate, 500 ms, stagger 70 ms, max 4 items staggered.
- Key figures: no count-up. Numbers are simply there.

**Hover / press**
- Buttons: orange → `#D95A14` 120 ms; arrow translates 6 px 200 ms; `:active` translateY(1px).
- Row links (catalogue rows, docs, plates): background to `--paper` (or `--graphite-2`) 120 ms; arrow 6 px.
- Catalogue cell: photo scales 1.03 over 400 ms inside its white cell; nothing else.
- Nav: underline scaleX 200 ms.

**Must NOT animate:** product photos on scroll (no parallax, no zoom-in reveal), spec table values, anything scroll-linked/scrubbed, the header (colour switch only), background fields, the orange (no pulse, no glow, no shimmer), cursor followers, marquee. The duct "flow" dashes are the only loop on the site; pause them when the hero is off screen and under `prefers-reduced-motion` (where every reveal is also instant).

Budget: no animation library; transforms/opacity/clip-path/stroke-dashoffset only; the two video sources remain the only heavy assets.

## 8. Never

- Never blue, navy, teal or any second hue in the UI. Never a gradient, glow, blur, glass, shadow or rounded corner (radius is 0 everywhere, including inputs and chips).
- Never orange as text, as a section background, or more than one orange button in a viewport.
- Never a background grid, dot pattern, noise texture or "blueprint" wallpaper. Linework exists only as actual drawings.
- Never a heading in Onest; never mono for paragraphs longer than two lines; never lowercase mono headings; never coloured words inside a heading.
- Never a product photo on anything but `#FFFFFF` (or `mix-blend-mode: multiply` on `--chip`/`--paper` in thumbnails ≤ 96 px); never a white photo rectangle on a dark field.
- Never emoji, icon-font icons, stock photos, AI-generated imagery, or filled multi-colour icons. Arrows are the `→ ↓` glyphs of Plex Mono.
- Never invented content in drafting furniture: no scale, drawing numbers, revision letters, engineer names, dates, counters, "years of experience", client logos, ratings. Every cell holds data that exists in `src/data` or the existing copy; an unknown value hides its cell.
- Never three identical cards in a row with icon + title + text. Never the same section skeleton twice on one page.
- Never scroll-jacking, scroll-scrubbed video, count-up numbers, parallax, or autoplaying loops other than the duct flow.
- Never centre-aligned text blocks; everything hangs from the grid's left edges like annotations on a sheet.
