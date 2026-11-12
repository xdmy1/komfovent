# Direction: Baltic Industrial ("Foaia de desen")

## 1. Concept

The site is a manufacturer's drawing set printed on warm mineral paper: graphite, stone, concrete and bone, with one burnt-copper mark, where every ornament is a real piece of engineering apparatus (title blocks, legends, scale bars, ledgers) filled with real Komfovent data. It reads as expensive because nothing is decorative: no glow, no gradient, no rounded card, no coloured headline word; large quiet white plates, small exact type and a great deal of empty stone do the work, the way a Vola or Swegon catalogue does.

Why it stops being "AI slop": the slop signature is dark navy + electric blue + glow + 64px grid + huge medium-weight headings + wide-tracked mono eyebrows on every section. All six are removed. Only the hero is dark; the rest of the site is light and warm.

## 2. Palette

| Token | Hex | Role |
|---|---|---|
| `graphite-900` | `#1D1C1A` | Primary text on light; CTA + footer ground; strong rules |
| `graphite-800` | `#2B2A27` | Hero ground; label boxes on light surfaces; mobile menu |
| `graphite-600` | `#45433E` | Hairlines on dark |
| `stone` | `#E6E3DC` | Default page ground (html/body, series, product, equipment) |
| `paper` | `#F5F3EE` | Lighter alternate ground (services, contact, spec ledger) |
| `concrete` | `#B4B0A8` | One mid-tone band only: Solutions |
| `plate` | `#FFFFFF` | ONLY product-photo plates, the Solutions info cards, form fields |
| `rule` | `#CBC7BF` | Hairlines on stone/paper (1px, never thicker) |
| `ink-2` | `#5C5952` | Secondary text and all labels on light (5.4:1 on stone, 6.3:1 on paper) |
| `ink-3` | `#7C7870` | Decorative only: index numerals, ruler ticks. Never body text |
| `bone` | `#ECE8DF` | Primary text and drawing lines on dark (11.7:1 on graphite-800) |
| `bone-2` | `#A8A399` | Secondary text on dark (5.7:1) |
| `copper` | `#C2532A` | THE accent. White text on it = 4.6:1 |
| `copper-ink` | `#8F3A16` | Same accent darkened, only for the pressed/hover state of the button and for a text link that must be accent on light (5.9:1 on stone) |

Accent is allowed in exactly four places:
1. The ducts in the hero drawing.
2. The primary CTA button fill (max one visible per viewport).
3. The one solid highlighted element inside each line illustration (Solutions cards), as in his reference 6.
4. The "current" marker: a 6x6px square before the active nav item / active filter / the model's own tick on the airflow ruler, and the 2px bottom border of a focused form field.

Never: accent headings, accent words inside headings, accent section backgrounds, accent icons, accent hairlines, accent numerals.

Hero clip recolour: background `#2B2A27`, lines `#ECE8DF`, ducts `#C2532A`. Flat: drop the glow and the background grid during recolour (decompose each pixel as bg + a*(line-bg) + b*(duct-bg) against the source colours, clamp, recompose with the target colours; the small white dashes inside the ducts map to bone). Recolour `house.jpg` poster and `house-720.mp4` identically; set `<meta name="theme-color">` and the hero section background to `#2B2A27` so the video edge is invisible.

`::selection` = graphite-900 on bone. Focus ring: 2px graphite-900 (bone on dark), offset 3px, square.

## 3. Typography

Two families, both checked in `node_modules/next/dist/compiled/@next/font/dist/google/font-data.json` for subsets `latin, latin-ext, cyrillic, cyrillic-ext` (latin-ext carries ș ț ă â î). Glyph rendering in RO and RU still has to be eyeballed once in the browser.

- **Sofia Sans** (`Sofia_Sans`, variable, wght 1-1000): display, headings, body. A DIN-descended grotesk, i.e. the lettering of technical drawings, made in Bulgaria with first-class Cyrillic. Keep `<html lang>` correct so Russian gets standard (not Bulgarian) letterforms.
- **IBM Plex Mono** (`IBM_Plex_Mono`, static, load 400 and 500 only): labels, table values, codes, dimensions. Replaces JetBrains Mono (reads "developer tool").

Remove Onest and JetBrains Mono. Remove `font-feature-settings: "ss01","cv11"`.

| Style | Font | Size | Weight | Line | Tracking |
|---|---|---|---|---|---|
| Display (hero h1, series name) | Sofia Sans | `clamp(44px, 6.2vw, 104px)` | 300 | 0.96 | -0.02em |
| Product name | Sofia Sans | `clamp(36px, 4.4vw, 68px)` | 300 | 1.0 | -0.015em |
| H2 (section) | Sofia Sans | `clamp(28px, 3vw, 44px)` | 400 | 1.08 | -0.01em |
| H3 | Sofia Sans | 22px (20 phone) | 500 | 1.2 | 0 |
| Lead | Sofia Sans | 21px (18 phone) | 400 | 1.45 | 0 |
| Body | Sofia Sans | 17px | 400 | 1.55 | 0 |
| Small | Sofia Sans | 15px | 400 | 1.5 | 0 |
| Label | IBM Plex Mono | 11px | 500 | 1.2 | 0.06em, uppercase |
| Data | IBM Plex Mono | 13px (table), 14px (key rows) | 400 | 1.4 | 0 |
| Big figure | Sofia Sans | `clamp(36px, 3.6vw, 56px)` | 300 | 1 | -0.01em, `tabular-nums lining-nums` |

Rules: headings are light and smaller than now (H2 max 44px, not 70px); the only very large type per page is one display line. Max measure 62ch body, 18ch display. No italics, no all-caps headings, no gradient or two-colour headings.

Numbers and specs: value in graphite-900, unit in ink-2, separated by a thin no-break space (U+202F): `1 000 m³/h`. Thousands with thin space, decimal comma in both RO and RU (`0,34`), ranges with en dash (`50–1 000`), dimensions with a real multiplication sign and spaces (`460 × 280 × 780 mm`, formatted from the `dims` string at render), real superscript `³`. Big figures: number in Sofia Sans 300, unit beside it in Plex Mono 12px ink-2 on the baseline. All table values right-aligned in mono so digits column-align.

## 4. Layout system

- 12 columns, max width 1560px, side margin `clamp(20px, 4.4vw, 72px)`, gutter 24px (phone: 4 columns, gutter 16px; tablet 768-1099: 8 columns).
- 8px base. Section padding `clamp(88px, 11vw, 176px)` top and bottom; hairline-separated subsections 48px.
- Radius 0 everywhere. No shadows anywhere. No background grid pattern anywhere (delete `.blueprint-grid*`).
- **Margin rail**: on >=1100px columns 1-2 are a rail holding the sheet label (see 5.1) and nothing else; content starts at column 3. The rail is `position: sticky; top: 96px` inside its section. Below 1100px the rail collapses to one line above the section.

Each section has its own composition and ground, so the page is not eyebrow + heading + cards repeated:

| Section | Ground | Composition |
|---|---|---|
| Hero | graphite-800 | Drawing bleeding off the right edge, text bottom-left, title block strip along the bottom |
| Services | paper | Sticky heading left, a 4-row schedule with a drawn duct line right |
| Equipment | stone | Two white plates, 5/12 + 7/12, almost no text |
| Solutions | concrete | Four separate white info cards with line illustrations |
| CTA + footer | graphite-900 | One sentence + a title block holding the button; footer as a hairline grid |

Only Services and Solutions carry an H2. Equipment and CTA have none (the plates and the sentence are the heading).

## 5. Signature details

**5.1 Sheet label instead of eyebrows.** Each section's rail shows a two-cell bordered label: `02` | `SERVICII`, Plex Mono 11px, 1px `rule` border, cells 28px high, number cell 36px wide. On the home page the hero's bottom strip also shows `FOAIA 01 / 05` (real count of home sections). No other eyebrow text exists on the site.

**5.2 Title block (cartuș).** A bordered table of hairline cells, as in the corner of a drawing. Used three times: hero bottom strip (4 cells: "Distribuitor oficial Komfovent" | "Republica Moldova" | "Proiectare · Confecție · Montaj · Import" | "Foaia 01 / 05"), the CTA block (cells: label, sentence, button), and the top of product pages (Serie | Tip | Montaj | Automatizare, all from data). CSS grid with `gap:1px` over a `rule`-coloured background, cells painted in the ground colour. Cell label in Label style ink-2, value in Data style.

**5.3 Label boxes + leader lines.** Hero callouts are solid bone boxes with graphite-900 Plex Mono 11px uppercase text, 26px high, 10px padding, number first (`01 UNITATE DOMEKT CU RECUPERARE`). A 1px bone leader line (inline SVG) runs from the box to a 7px hollow circle on the duct. The same box, inverted (graphite-800 with bone text), is the tag on light surfaces: `NOU`, `PDF`, the subtype code `R` / `CF`, active filter chips.

**5.4 Scale bars from real dimensions.** Under every product plate: three horizontal dimension lines (1px graphite, 5px end ticks, value centred above in Data style) for the three values in the model's `dims`, drawn to a common scale (longest = 100% of 280px), prefixed with the same letters the spec table already uses for the dimension order. Pure CSS: `width: calc(var(--v) / var(--max) * 100%)`. Omit if `dims` is null.

**5.5 Airflow ruler.** On a series page, one horizontal axis from `range.min` to `range.max` m³/h with labelled major ticks; one lane per subtype; every model is a 1px x 14px tick at its `flowMax`. Hover/focus a tick: it thickens to 2px and an inverted label box shows name + flow; click goes to the product. On the product page the same ruler appears small with that model's tick preceded by the copper square. Inline SVG generated from `models`, no library. On the home Equipment plates, a mini ruler (axis + range only).

**5.6 Ledger spec tables.** Real tables (`<table>`), not card grids: 1px graphite-900 rule above each group header, 1px `rule` between rows, row height 44px, label left in Small ink-2, value right in Data. Grouped (Aer, Energie, Acustică, Electric, Filtre, Dimensiuni și masă) with the group name in the rail. No zebra, no row hover fill.

**5.7 The white plate.** Photos never float on the page: each sits on a pure-white rectangle with a 1px `rule` border, on stone, with a mono caption strip beneath outside the plate (`PL. 03 — DOMEKT R 400 V`, numbering = index in the list). White on warm stone reads as a sheet of coated paper laid on a table, which makes the JPEG's white background the design. Photo padded 9% inside the plate, `object-fit: contain`. The three subtype images that carry Komfovent's own pale gradient are set `object-fit: cover`, full-bleed in the plate, no padding.

## 6. Page by page

**Header.** 72px (60 phone). Over the hero: transparent, bone text. After the hero and on all other pages: stone ground with a 1px `rule` bottom line, graphite text. Left: wordmark as text `KOMFOVENT` Sofia Sans 600 15px tracking 0.18em + `MOLDOVA` Label ink-2. Centre-right: nav in Sofia Sans 15px 400, current item preceded by the copper square. Far right: `RO / RU` Label. Hides on scroll down, returns on scroll up. Phone menu: full-screen graphite-800 sheet, links as a numbered list in Product-name size (300), hairlines between, a title block at the bottom with language switch and the CTA. Change: no blue, no ghost boxes.

**Home / Hero.** `min-height: 100svh` (max 980px), graphite-800. Recoloured clip on columns 5-12, bleeding 4vw past the right margin, plays once on load, exactly as now. Text bottom-aligned in columns 1-5: h1 in Display, all bone, three lines, no coloured line; lead in Lead bone-2, max 34ch; primary button (copper, white Label text, 52px high, square, arrow) and a second action as a plain underlined text link, not a boxed ghost button. The eyebrow moves into the title block strip pinned to the hero's bottom edge. Callouts as 5.3. Phone: drawing first at 16:10, then h1, lead, button; callouts are replaced by a numbered legend list (01-04) under the drawing with the matching numbers shown as small hollow circles on the drawing.

**Home / Services (paper).** Rail label `02 SERVICII`. Columns 3-6: H2 + one paragraph, sticky. Columns 7-12: four rows; each row = number (Label ink-3), name (H3 at 28px, weight 400), description (Small, ink-2, max 44ch). To the left of the rows a 1px graphite vertical line with a 7px hollow node at each row, ending in a short elbow and a diffuser glyph after row 4: the services drawn as one duct run. Change: the 70px service names go; the composition becomes asymmetric and compact.

**Home / Equipment (stone).** No H2. Two plates side by side, equal height (`clamp(420px, 44vw, 680px)`): Domekt on columns 1-5, Verso Standard on columns 6-12. Below each plate: series name in Product-name size, one line of Small, then a title block row with the real figures already shown today (airflow range, model count from `models.length`, and the third figure only if it is derived from data) and the mini ruler. Whole block is one link; `Vezi seria →` as text link. Phone: stacked, plates 4:3.

**Home / Solutions (concrete).** Rail label `04 SOLUȚII`, H2 in graphite-900. Four separate white cards (gap 24px, 2x2 on tablet, stacked on phone), each: `01 / 04` Label top-right, the existing line illustration redrawn at 1.25px graphite stroke, 140px high, with its ventilation element as the one solid copper shape; H3; Small text; a hairline; footer row `Seria recomandată` Label + series name as link. Change: joined blue-accent grid on a patterned ground becomes four paper cards on concrete, the direct echo of his reference 6.

**Home / CTA + Footer (graphite-900).** The blue slab is deleted. CTA: columns 1-7 one sentence in Display size at 300, bone; columns 9-12 a title block: label cell, the helper text, and the copper button filling the last cell full-width. A 1px graphite-600 line, then the footer as a 4-column hairline grid (wordmark + one-line description, Echipamente, Companie, Contact). Contact column and any null company field stay hidden exactly as now. Bottom line: copyright and trademark note in Label bone-2.

**Series page.** Light, not dark. Top on stone: rail label = series key; series name in Display, `heroTitle` as Lead, first intro paragraph in Body (columns 3-7); hero image on a plate (columns 8-12). Then the three real figures as Big figures in a full-width title block. Then the airflow ruler (5.5) full width on paper. Subtypes: three plates with full-bleed images, subtype code as a label box, bullets as a plain hairline list. Catalogue: on >=900px a ledger table, one row per model: 64px white thumbnail, name, heat exchanger, mounting, max airflow, efficiency, energy class, dimensions, arrow; row hover = name underlines and thumbnail border turns graphite. Filters above as label-box chips (inactive: 1px rule border; active: graphite-800 fill + copper square). Phone: each model a compact row (thumbnail, name, airflow, arrow). Advantages, control and applications sections keep their data, set as two-column ledgers with small plates for images. Change: dark header band, corner brackets and the card grid go; the catalogue becomes a real catalogue.

**Product page.** Light. Row 1: breadcrumb in Label; title block (Serie | Tip | Montaj | Automatizare). Row 2: columns 1-7 the plate (4:3, photo contained) with gallery thumbnails as 72px plates beneath and the scale bars (5.4); columns 8-12, sticky: name in Product-name size, four key rows (max airflow, efficiency, energy class, sound pressure; label left, Big figure right, hairlines between), copper button "Cere ofertă pentru acest model", datasheet as a text link with a `PDF` label box. Row 3 on paper: the full ledger (5.6), group names in the rail, with the mini ruler above the Aer group. Row 4: features as numbered notes (`N1`, `N2` in Label, text in Body), two columns. Row 5: documents and accessories as hairline lists. Phone: a 56px fixed bottom bar with the model name and the copper button appears after the first button scrolls out. Change: the dark top half is gone; the product sits on a white plate on stone like a catalogue page.

**Contact (paper).** Columns 3-6: H2, one paragraph, and the company details as a title block that renders only the non-null fields (nothing shown today). Columns 7-12: the existing form fields restyled as a request sheet: one bordered grid of white cells, Label above each value, no rounded inputs, focus = 2px copper bottom border; submit is the copper button in the last cell. A model name passed from a product page appears as a read-only first cell.

## 7. Motion

Easing for everything: `cubic-bezier(0.2, 0.7, 0.1, 1)`. Reveals run once, via one IntersectionObserver (threshold 0.2, rootMargin `0px 0px -8% 0px`). Only `opacity`, `transform`, `clip-path`, `stroke-dashoffset`.

- **Page load (home):** clip plays once (5 s, not scroll-linked). H1 lines rise out of an overflow mask, 700ms, 80ms stagger, starting at 150ms. Lead and buttons fade 500ms at 600ms. When the clip ends: each leader line draws (stroke-dashoffset, 400ms, 120ms stagger), then its label box fades in 200ms. Title block strip fades 500ms at 900ms.
- **Other pages load:** display name mask-rise 700ms; plate reveals with `clip-path: inset(0 0 100% 0)` to `inset(0)` in 800ms while the photo settles from `scale(1.04)` to 1 in 1200ms.
- **Scroll:** hairlines draw `scaleX(0→1)` from the left, 900ms. Text blocks rise 12px + fade, 600ms, 60ms stagger within a group, max 5 staggered items. Services duct line: each segment `scaleY(0→1)` 500ms when its row enters, node pops with opacity only. Ruler: axis draws 700ms, then ticks fade with 12ms stagger. Scale bars draw from the left 600ms. Plates use the clip-path reveal.
- **Hover (pointer devices only):** text links: 1px underline grows from the left, 250ms. Plates: photo `scale(1.02)` 600ms, caption arrow moves 4px. Primary button: fill to `copper-ink`, arrow 4px, 180ms. Table rows: underline only.
- **Header:** hide/show translateY 240ms.
- **Must not animate:** numbers (no count-up), spec table rows, body paragraphs line by line, the hero after its single play, backgrounds, anything on scroll position (no parallax, no scrub, no pinning), no cursor effects, no marquee, no looping motion of any kind. `prefers-reduced-motion`: poster frame, everything visible immediately.

## 8. Never

- Any blue, navy, or cool grey. Any second accent. Any gradient, glow, blur, glass, shadow or rounded corner.
- Pure black (`#000`) or pure white as a page ground; white is only for plates, cards and form cells.
- Background grid patterns, corner brackets, dotted textures, noise overlays.
- Coloured words in headings; headings heavier than 500; display type more than once per page; uppercase tracked wider than 0.06em.
- Product photos directly on stone, on dark, in circles, with drop shadows, cut out, tilted or multiplied.
- Full-width colour slabs (the old blue CTA). Ghost-outline secondary buttons. Pills, badges with icons, emoji, icon-in-a-circle feature grids.
- Stock or AI lifestyle imagery, people, interiors. Only Komfovent product photos and line drawings.
- Invented content: counters, "years of experience", testimonials, logos, awards, fake drawing scales, fake IDs or dates in title blocks. Every cell holds real site or product data, or it is not rendered.
- Count-up numbers, parallax, scroll-scrubbed video, WebGL, animation libraries.
