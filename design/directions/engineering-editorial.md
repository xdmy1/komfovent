# Direction: Engineering Editorial ("Planșa 01")

Proof files (real recolour of the existing hero frame + type test, RO and RU):
`design/directions/ee/hero-paper.png`, `design/directions/ee/hero-graphite.png`, `design/directions/ee/spec-2.png` (RO), `design/directions/ee/spec-3.png` (RU), source `design/directions/ee/spec.html`.

## 1. Concept

The site is a printed engineering monograph about one building system: warm uncoated paper, graphite ink, drawing-sheet conventions (sheet frame, title block, figure numbers, dimension lines), and one spot colour, a red-lead orange, that marks only the thing the company sells: the path of the air. The hero is a LIGHT plate, ink linework on paper with solid orange ducts, because that is how an architect's drawing is actually printed, and it is the one look no template has.

Why it reads as expensive: nothing is decorated. No gradients, glows, glass, rounded cards or grid wallpaper. The budget is visibly spent on what costs money in print: whitespace, a light display weight set large, hairlines that align across the page, real numbers set in tabular figures, and a single spot colour used perhaps six times on the whole site. The dark-navy + electric-blue build signals "generated"; an off-white sheet with a title block signals "an engineer signed this".

Why a light hero although the references are dark: reference 6 works because of flat ground + thin linework + ONE solid orange element + black label boxes, and all four survive on paper (tested in `hero-paper.png`). The client's own product imagery is white/light (reference 1) and every product JPEG has a pure white background; on a paper site those become tipped-in plates instead of white holes punched into a dark page. Fallback if he insists on white lines: the same sheet as a negative (see 2, "Negative plate"), a three-hex change.

## 2. Palette

| Token | Hex | Role |
|---|---|---|
| `paper` | `#ECEAE4` | Page background everywhere, hero ground, header |
| `paper-2` | `#E2DFD7` | Alternate band (series "advantages", table header row), hover fill of rows |
| `plate` | `#FFFFFF` | ONLY behind product photos and inside form fields |
| `ink` | `#1A1A18` | Headlines, body, strong rules, sheet frame, label boxes, primary button, the one dark section |
| `ink-2` | `#4A4944` | Secondary body text, leads |
| `ink-3` | `#6B6962` | Mono captions and labels (4.6:1 on paper; do not go lighter) |
| `hair` | `#CFCCC3` | Hairlines between rows, plate borders |
| `on-ink` | `#ECEAE4` | Text on ink |
| `on-ink-2` | `#A9A69D` | Secondary text on ink |
| `hair-ink` | `#3A3936` | Hairlines on ink |
| `minium` (the ONE accent) | `#E8501C` | See below |

Accent is allowed in exactly these places, always as a flat fill, never as text colour, never as a gradient, never at reduced opacity:
1. The ducts in the hero drawing.
2. The highlighted element (`.hl`) in the four Solutions line pictograms and the one "air path" segment in the Services dimension chain.
3. The square arrow cell of the PRIMARY button (button body is ink). One primary button per viewport.
4. A 7 px square "position marker": active nav item, active filter, current language, hovered table row.
5. Focus ring (2 px, offset 2 px) and form error underline.
Text sitting on the accent is always `ink` (4.7:1). `::selection` is ink on `#F3B79F`.

Hero clip (on-screen targets): background `#ECEAE4`, lines `#1A1A18`, ducts `#E8501C`.
Recolour recipe that produced the proof, per frame: `line = clamp((min(r,g,b) - 0.145) / 0.655, 0, 1) ^ 0.8`, `duct = clamp(((b - max(r,g)) - 0.10) / 0.45, 0, 1) * (1 - line) * 1.6`, `out = mix(mix(bg, duct_colour, duct), line_colour, line)`. The floor of 0.145 deletes the old glow and background grid. Apply to `house.mp4`, `house-720.mp4` and `house.jpg`. To make codec colour drift invisible, either fade the stage edges with a `mask-image`, or encode on `#FFFFFF` with ducts `#FB571F` and put `mix-blend-mode: multiply` on the `<video>` over the paper (lands on the same on-screen colours).

Negative plate (fallback only): background `#1C1C1A`, lines `#ECEAE4`, ducts `#E8501C` (`hero-graphite.png`). Rest of the site stays paper.

## 3. Typography

All via `next/font/google`, subsets `["latin","latin-ext","cyrillic"]`. Cyrillic subsets confirmed in Next's `font-data.json`; ș ț ă â î and Russian rendered and checked in the proof.

- **IBM Plex Sans** (variable, use 300 / 400 / 500): display, headings, body.
- **IBM Plex Mono** (400, 500): labels, captions, title blocks, every number with a unit.
- **Source Serif 4** (variable with `opsz`, italic only, 300/400): the "editor's voice", used for leads and figure notes only.

Rejected after testing: Sofia Sans (its default Cyrillic is the Bulgarian form: в, д, т, к, л look wrong to Russian readers, see `ee/spec-1.png`), Hanken Grotesk / IBM Plex Sans Condensed / Fragment Mono (no `cyrillic` subset), Newsreader, Instrument Sans (no Cyrillic at all).

| Style | Family | Size | Weight | Tracking | Leading | Notes |
|---|---|---|---|---|---|---|
| Display (hero h1, series name) | Plex Sans | `clamp(40px, 5.4vw, 88px)` | 300 | -0.035em | 0.98 | `text-wrap: balance`; sentence case |
| H2 | Plex Sans | `clamp(30px, 3.4vw, 56px)` | 300 | -0.03em | 1.04 | |
| H3 / model names | Plex Sans | 22-28px | 400 | -0.015em | 1.15 | |
| Lead | Source Serif 4 italic | `clamp(19px, 1.5vw, 23px)` | 300 | 0 | 1.4 | colour `ink-2`, max 34em |
| Body | Plex Sans | 17px (16px phone) | 400 | 0 | 1.55 | max 62ch |
| Label / caption | Plex Mono | 10.5-11px | 500 | 0.08em | 1.3 | UPPERCASE, `ink-3` |
| Label box | Plex Mono | 10.5px | 500 | 0.08em | 1 | `on-ink` on `ink`, padding 7px 9px, radius 0 |
| Spec value | Plex Mono | 14px | 400 | 0 | 1.3 | right-aligned, `tabular-nums` |
| Key figure | Plex Sans | `clamp(28px, 2.6vw, 40px)` | 300 | -0.02em | 1 | unit in Plex Mono 12px, baseline-aligned, `ink-3` |

Rules: Russian runs about 20% longer, so `:lang(ru) .display { font-size: 0.86em }` relative to the RO clamp, and the hero h1 gets `max-width: 9.5em`. Numbers: thin space before the unit (`428 m³/h`), real `×` with thin spaces in dimensions (`598 × 645 × 900 mm`), en dash for ranges (`50–1000`), decimal comma in both languages. Never bold above 500. No letter-spaced sans; tracking belongs to mono only.

## 4. Layout system

- Wrap max 1440px, margins `clamp(20px, 4vw, 56px)`. 12 columns, 24px gutter (4 columns, 16px on phone).
- Vertical rhythm on an 8px unit; section padding `clamp(88px, 11vw, 176px)`. A section starts with a full-width 1px `ink` rule carrying a mono running head (`02 — Echipamente` left, `Planșa 02 / 05` right). That running head replaces the "eyebrow"; it sits ON the rule, not floating above a headline.
- Radius 0 everywhere. Borders 1px. No shadows. No background patterns: delete `.blueprint-grid` and `.blueprint-grid-light`.
- Each home section has a different skeleton so the page never repeats "eyebrow + heading + cards":
  1. Hero = framed sheet with title block.
  2. Services = one horizontal dimension chain, four segments.
  3. Equipment = two offset plates plus a shared airflow ruler.
  4. Solutions = 2 × 2 detail grid with shared hairlines.
  5. CTA + footer = one ink "back cover".
- Only one dark surface on the whole site: the back cover (plus the phone menu overlay). Every page top is paper.

## 5. Signature details

1. **Sheet frame + title block.** The hero sits inside a 1px ink frame inset 24px (12px phone). Bottom-right, a 430px title block: a 3 × 2 CSS grid with 1px ink cell borders; each cell has an 8.5px mono caption and a 10px mono value. Content is factual only: Title (`Schemă de ventilație, casă P+1`), System (`Domekt`), Sheet (`01 / 05`), Distributor (`Komfovent Moldova`), Medium (`Aer: introducere / evacuare`), Language (`RO`). The same block, reused, is the page header of series and product pages.
2. **Label boxes.** The four hero callouts become solid ink boxes with mono text (`03 — AER PROASPĂT ÎN FIECARE CAMERĂ`), tied to the drawing by a 1px ink leader ending in a 5px open circle. No pulsing dots.
3. **Dimension lines.** One SVG/CSS component: a 1px line with 6px perpendicular end ticks and a mono value centred in a paper-coloured gap. Used for the Services chain, the airflow ruler, and product dimensions.
   ```css
   .dim{position:relative;border-top:1px solid var(--ink)}
   .dim::before,.dim::after{content:"";position:absolute;top:-4px;width:1px;height:7px;background:var(--ink)}
   .dim::before{left:0}.dim::after{right:0}
   ```
4. **Airflow ruler.** A horizontal scale built from real data (`range.min/max` per series, `flowMax` per model): on the home page both series as two ink bars on one axis (50–1000 and 800–7000 m³/h, square-root scale, tick labels in mono); on the series page every model is a tick, the hovered or filtered ones marked with the accent square; on the product page a single tick shows where this model sits in its series.
5. **Plates with figure captions.** Product photos sit on a pure white `plate` with a 1px `hair` border, product at 68-72% of the plate, and a mono caption line underneath: `Fig. 03` left, model name centre-left, `m³/h` right. The white rectangle becomes a deliberate printed plate.
6. **Real schedule tables.** Specs and the model list are true `<table>`s: 1px ink top rule, `hair` row rules, label in Plex Sans, value in Plex Mono right-aligned, units in `ink-3`. The envelope drawing (product page) is an SVG box drawn to scale from the `dims` string with three dimension lines; the engineer must confirm the axis order against one Komfovent datasheet first, otherwise show the three values on a single dimension line and draw no box.

## 6. Page by page

**Header.** Paper, 64px, no blur, no shadow, 1px `hair` rule appears after 8px of scroll. Left `KOMFOVENT` in Plex Sans 500 with 0.16em tracking (the only tracked sans, it is the wordmark) + `MOLDOVA` mono. Centre nav in mono 11px uppercase; active item gets the accent square before it. Right `RO / RU` mono. Phone: `MENIU` text button; overlay is full-screen ink, links in display 300 at 40px numbered 01–05 in mono, language switch and contact CTA at the bottom. Now: translucent dark bar.

**Home / hero.** Paper sheet, 100svh, min 640px. Text in columns 1–5, vertically centred low: h1, serif-italic lead (max 400px), primary button (`CERE O OFERTĂ` + orange arrow cell) and a text link `Vezi echipamentele ↓`. Drawing stage in columns 5–12, right-anchored, never under the text. Remove: eyebrow with blue square, blue third headline line, bottom shade gradient, ghost button, pulsing dots. Phone: h1, lead and button first, then the drawing full-bleed (crop to the right 62% of the frame, where the ducts are), one label box only, title block below as a full-width 2-column table.

**Home / services.** No cards, no rows. Left columns 1–7: the statement as H2. Below, full width: one dimension chain with five ticks and four equal segments; over each segment a mono `01`–`04`, under it the service name (H3) and its text (15px, `ink-2`). The third segment ("Montaj") is the single accent segment (3px orange line). Phone: the chain turns vertical on the left edge. Existing copy unchanged.

**Home / equipment.** Two plates, asymmetric: Domekt in columns 1–7 (plate 4:3), Verso Standard in columns 8–12 (plate 4:5), pushed down 96px. Under each: figure caption, series name in display 300, one paragraph, three key figures separated by vertical hairlines (the existing real ones), text link `Vezi seria →`. Below both, full width: the airflow ruler. Remove the blue corner brackets.

**Home / solutions.** A 2 × 2 grid with shared 1px ink outer frame and hair inner lines, no gaps. Each cell: `Detaliu A`–`D` mono top-left, recommended series in a label box top-right, the existing SVG pictogram enlarged to about 180px (1.25px ink stroke, `.hl` in accent), name as H3, text. Phone: one column.

**CTA + footer (back cover).** One ink section. Top: the CTA sentence in display 300 across 9 columns with the primary button (ink-on-paper inverted body, orange arrow cell) and the supporting text in serif italic. A hair rule, then the footer as a colophon: three mono columns (series links, pages, contacts) and a bottom line with wordmark and language. Contact rows render only when `company.*` is non-null; nothing is invented, and no empty placeholders show. Now: solid blue band.

**Series page.** Top is paper: breadcrumbs in mono on the top rule, series name in display at up to 120px, serif-italic lead from `heroTitle`, intro in two text columns (columns 1–8), hero product on a white plate (columns 8–12) with figure caption; the three key figures as a title-block row closing the header. Then: subtypes as three columns divided by hairlines (image on plate, name, bullets with en-dash markers); models section with the airflow ruler, filters as text toggles (mono, active = accent square + underline, no pill chips), and the catalogue as a plate grid with shared hairlines (4/3/2 columns), each card = plate + caption line + name + one mono row `233 m³/h · 80% · A`; "Nou" is an ink label box. Advantages on `paper-2` as a numbered two-column list, not a dark band. Control and applications as text plus plate. Now: navy hero with a white photo box, cards with blue brackets, dark advantages band.

**Product page.** Header is a title block spanning the wrap: model name in display (columns 1–7), right a 2 × 2 cell block (series/type, airflow, sound pressure, energy class) in mono. Below, two columns: left sticky white plate with gallery thumbnails as a strip of small plates (active = ink border) and the envelope drawing; right: features as a plain list with hairlines, then the full spec `<table>`, then documents as a table (name, `PDF`, arrow). Primary button once at the top, repeated in the back cover. Phone: plate, name, key figures, button, specs. Now: navy header with a white box, blue dashes.

**Contact.** Two columns on paper. Left: H2 and the serif-italic sentence, then contact details as a title-block table (only non-null fields). Right: the form as a ruled order sheet, each field a row with a mono label above and an input with only a bottom 1px ink rule (white `plate` background on focus), textarea ruled the same; submit = primary button. Errors: orange underline + ink mono message. The honeypot and API stay as they are.

## 7. Motion

Easing `cubic-bezier(0.22, 1, 0.36, 1)` everywhere; exits 150ms linear. Everything runs once.

- **Page load (hero):** text is visible at first paint (opacity fade 300ms, no translate, so LCP is not delayed). Sheet frame draws from top-left: top and left edges `scaleX/scaleY` 0→1 in 700ms, right and bottom follow at +150ms. The clip plays once (5s), then freezes on its last frame. On `ended`: leaders draw (300ms), label boxes wipe in with `clip-path: inset(0 100% 0 0)` → `inset(0)` 320ms, staggered 120ms; title block cells fade 400ms. Existing fallbacks (reduced motion, refused autoplay → still image) stay.
- **Duct flow:** the existing dashed `.flow` overlay may stay as ink dashes at 35% opacity moving slowly (one cycle per 6s), paused by IntersectionObserver when the hero is off-screen and under reduced motion. It is the only loop on the site.
- **Scroll reveals:** "the rule draws, then the text arrives": section rule `scaleX` 0→1 from the left, 700ms; text blocks opacity 0→1 with 12px rise, 500ms, stagger 60ms, max 5 items. Dimension chain and ruler: line draws 800ms, ticks appear in sequence 40ms apart, labels fade. Trigger at 15% visibility, once.
- **Hover:** primary button arrow cell widens 52→60px, 220ms. Text links: 1px underline wipes left to right, 250ms. Plate cards: photo `scale(1.03)` 600ms, caption arrow shifts 4px. Table rows: `paper-2` fill 150ms plus accent square at the row start. Filter change: grid cross-fades 200ms, no layout animation.
- **Must NOT animate:** spec values (no count-up), product photos on scroll (no parallax), the header (no shrink, no hide), headline letters or words, background, page transitions, cursor. Nothing is scroll-scrubbed.

## 8. Never

- Never blue, navy, or any second hue; never a gradient, glow, blur, glass, shadow, or rounded corner.
- Never the accent as text, as a section background, as a border on cards, or more than once as a button in one viewport.
- Never a grid/dot wallpaper behind content, corner brackets on cards, pulsing dots, or "tech HUD" ornaments. Drawing conventions appear only where they carry real information.
- Never product photos directly on paper or on ink; always on a white plate with a hairline.
- Never invented content in title blocks, captions or rulers: no project numbers, dates, scales, revision letters, statistics, logos, testimonials. Every figure comes from the JSON data.
- Never Sofia Sans or any font with Bulgarian-default Cyrillic; never a family without a `cyrillic` subset; never weights above 500; never all-caps or tracked sans except the wordmark.
- Never centred body text, pill chips, icon-in-circle feature cards, emoji, or stock photography.
- Never WebGL, scroll-jacking, animation libraries, or a second looping animation.
- Never regenerate the hero clip: recolour it.
