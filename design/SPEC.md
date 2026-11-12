# Komfovent Moldova — final design spec ("Planșa", edited)

Status: final, for build. Base: the judges' top-ranked direction (reference-faithful), with the type hierarchy and interior pages of engineering-editorial and the phone/catalogue ideas of baltic-industrial. Every item of `design/directions/slop-audit.md` is mapped in section 9.

Proofs rendered for this spec (in `/Users/bobernagadamian/komfovent-site/design/directions/final/`):
- `hero-final-50545A.png` — the real hero still recoloured to the final three colours.
- `compare.png` — the same still on `#5C6066`, `#45484D`, `#1F2023` (why the board was set between the first two).
- `house-white.png`, `svc-sheet.png` — the drawing as ink lines on white with orange ducts, and the four service crops.
- `recolor.py` — the recolour function that produced them.

Not yet proven, must be checked by the builder before sign-off: the video pass (only the still was recoloured), the boxed H1 in the browser in RO and RU, and the service crops cut from the 4K source.

---

## 1. Concept

The home page opens on one engineering drawing: a mid-grey board, a house in thin white lines, and the ventilation system as the only solid colour. Everything after it is a light, quiet product catalogue set like a manufacturer's data book: white plates, hairline tables, real numbers.

Why it reads expensive:
- **Neutral material.** Greys with no hue, pure white, one orange. No blue, no tinted black.
- **One loud object per page.** Home: the drawing. Series: the product plate. Product: the photo. Nothing else competes.
- **Only true things.** Every figure is computed from `src/data` (63 models, 50–7000 m³/h, per-model dimensions). No drafting props without data in them.
- **Two voices.** IBM Plex Mono caps in solid black boxes for labels and the home headline (reference 6); IBM Plex Sans Light, sentence case, for everything that is read.
- **No two sections share a skeleton.**

Devices kept (six, no more): ink label box, title block (twice on home, nowhere else), white plate with caption, ruled table, airflow ruler, scale bars. Cut from the source direction: rotated sheet rail, registration crosses, hatch placeholders, balloons, invented IDs (`SRV-01`, `BALON 01`, `FOAIA 01/05`), staircase overlap, hand-drawn SVG illustrations, the perpetual duct flow, mono caps headings.

## 2. Palette

All colours are tokens in `@theme`. Components reference tokens only; no hex in TSX.

| Token | Hex | Role |
|---|---|---|
| `--color-ink` | `#131416` | Label boxes, footer ground, primary text on light, button body, strong rules |
| `--color-board` | `#50545A` | Home hero ground only. Equals the clip background |
| `--color-graphite` | `#1E1F22` | The one dark band per page (home: Solutions; series: Advantages), mobile menu |
| `--color-graphite-2` | `#2A2B2F` | Row hover on graphite |
| `--color-paper` | `#F0EFEC` | Page ground between white sheets |
| `--color-white` | `#FFFFFF` | Plates, cards, catalogue, product page top, form sheet |
| `--color-rule` | `#D8D7D3` | 1 px hairlines on light |
| `--color-rule-dark` | `#3B3C40` | 1 px hairlines on graphite and ink |
| `--color-rule-board` | `#7C8086` | 1 px hairlines on board (title block) |
| `--color-text-2` | `#55575B` | Secondary text on light (7.3:1 on white) |
| `--color-text-3` | `#66686C` | Labels on light (5.5:1 white, 4.8:1 paper). Nothing lighter carries text |
| `--color-on-dark` | `#F2F1EE` | Primary text on graphite/ink |
| `--color-on-dark-2` | `#B4B6B9` | Secondary text on graphite/ink |
| `--color-on-board-2` | `#E4E5E7` | Secondary text on board (5.9:1). Primary on board is `#FFFFFF` (7.6:1) |
| `--color-line` | `#F4F5F6` | Drawing lines, leader lines |
| `--color-heat` | `#F2681C` | THE accent |
| `--color-heat-press` | `#D9570F` | Hover/pressed state of orange UI only |
| `--color-heat-shade` | `#C4500F` | Shaded duct faces inside drawings only, never UI |
| `--color-error` | `#B3261E` | Form error text only |

Deleted tokens and literals: `--color-blue`, `#2f6bff`, `#010922`, `#07122e`, `#0e1c40`, `#7fa5ff`, `#4a80ff`, `#b9c3d6`, `#cfd6e4`, `#dfe5f0`, `#93a0b8`, `#4d5a72`, `#6f7c96`, `#f3f5f8`, `#e9edf5`, `#ff9b8a`, `fog`, `slate`.

**Orange is allowed in exactly four places:**
1. Ducts and the unit in the hero drawing and in the four service crops.
2. The primary action: the full orange button in the home hero; everywhere else the 52 px arrow cell of the ink button. One per viewport.
3. A 6 × 6 px solid square as the "current" marker: active nav item, current language, active filter, this model's tick on the ruler.
4. `:focus-visible` outline: 2 px, offset 2 px.

Never: orange text, links, headings, icons, hairlines, backgrounds, underlines under values, `::selection` (selection is ink ground, white text). Review rule: no viewport shows more than three orange things besides the drawing.

**Hero clip:** background `#50545A`, lines `#F4F5F6`, ducts `#F2681C` (shaded faces `#C4500F`). `compare.png` shows why: `#5C6066` matches reference 6 literally but the 18 px white text and the faint construction lines lose punch; `#1F2023` is strong but is a dark-mode hero again. `#50545A` keeps the reference's grey-board look with 7.6:1 white text. Escape hatch if the client finds it muddy on his screen: `--color-board` and the clip background become `#1F2023`; nothing else changes.

Recolour recipe (tested on the still, see `recolor.py`), per frame on 0–1 RGB:
```
line = clamp((min(r,g,b) - 0.145) / 0.655, 0, 1) ^ 0.65
duct = clamp(((b - max(r,g)) - 0.10) / 0.45, 0, 1) * (1 - line) * 1.6, clamped to 1
tone = clamp((luma - (median_duct_luma - 0.10)) / 0.08, 0, 1)      # two flat duct tones
out  = mix(mix(bg, mix(#C4500F, #F2681C, tone), duct), #F4F5F6, line)
```
- The 0.145 floor removes the baked grid, the vignette and the glow. The 0.65 gamma keeps the faint construction lines readable on mid-grey.
- Use one fixed `median_duct_luma` (0.305, measured on the last frame) for all frames.
- Pipeline: decode the best master available (`design/hero/v1.mp4` if it is the same clip, else `public/hero/house.mp4`) to raw RGB frames, recolour, encode `libx264 -crf 16 -preset slow -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -movflags +faststart -an`. Outputs: `house.mp4` (1920, ≤ 2.0 MB), `house-720.mp4` (1280, ≤ 0.9 MB), `house.jpg` = the last frame of the recoloured clip (quality 90), so poster and video end identical.
- Acceptance: inspect the first, middle and last frame at 200 %; no blue fringe on duct edges, no haze, no banding. Read the decoded background pixel in Chrome and in Safari; if it is not `#50545A`, set `--color-board` to the measured value. The stage keeps a 24 px `mask-image` feather on its left, top and bottom edges as a safety net; no other mask, shade or gradient.
- Also generate from the same pass: `public/hero/house-white.png` source for the service crops (background `#FFFFFF`, lines `#16171A`, gamma 0.8), cut from `design/hero/b_4k.png` if it matches the last frame, so crops are sharp at 2×.

## 3. Typography

Two families from `next/font/google`, one superfamily. Both verified in this project's `node_modules/next/dist/compiled/@next/font/dist/google/font-data.json`: subsets include `latin`, `latin-ext` (ș ț ă â î) and `cyrillic`.

```ts
IBM_Plex_Sans({ variable: "--font-sans", subsets: ["latin","latin-ext","cyrillic"], weight: ["300","400","500"], display: "swap" })
IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin","latin-ext","cyrillic"], weight: ["400","500"], display: "swap" })
```
Remove Onest and JetBrains Mono. Remove `font-feature-settings: "ss01","cv11"`. Do not use Sofia Sans (Bulgarian-default Cyrillic), Space Grotesk, Hanken Grotesk or any family without a `cyrillic` subset.

| Role | Family / weight | Size | Line | Tracking | Case |
|---|---|---|---|---|---|
| Home H1 (boxed) | Plex Mono 500 | `clamp(22px, 6.6vw, 34px)` below 900; `clamp(30px, 2.9vw, 46px)` from 900 | 1.0 | 0 | UPPER |
| Page H1 (series, product, contact) | Plex Sans 300 | series/contact `clamp(40px, 5.2vw, 72px)`; product `clamp(30px, 3.4vw, 52px)` | 1.02 | −0.02em | sentence |
| H2 | Plex Sans 300 | `clamp(28px, 3vw, 44px)` | 1.1 | −0.015em | sentence, `max-width: 20ch`, `text-wrap: balance` |
| H3 | Plex Sans 400 | 22 px (20 phone) | 1.2 | −0.005em | sentence |
| Lead | Plex Sans 400 | `clamp(17px, 1.35vw, 20px)` | 1.5 | 0 | sentence, max 44ch |
| Body | Plex Sans 400 | 16 px | 1.6 | 0 | max 62ch |
| Label | Plex Mono 500 | 12 px (11 px only in table headers) | 1.2 | 0.06em | UPPER, `--color-text-3` |
| Label box | Plex Mono 500 | 12 px, padding 7px 9px | 1 | 0.06em | UPPER, white on ink, radius 0 |
| Button | Plex Mono 500 | 13 px | 1 | 0.05em | UPPER |
| Data (tables, catalogue) | Plex Mono 400 | 14 px (13 px minimum on phone) | 1.3 | 0 | as data, `tabular-nums` |
| Key figure | Plex Sans 300 | `clamp(28px, 2.6vw, 40px)` | 1 | −0.02em | `tabular-nums`; unit in Plex Mono 12 px `--color-text-3` on the same baseline |

Rules:
- Mono is for the boxed home H1, labels, buttons, table headers and numbers. Nothing else. Nothing mono above 14 px except the home H1. No mono below 11 px anywhere (kills the 9 px and 10 px labels).
- Sans weights 300/400/500 only. Headings never end with a period and never contain a coloured word.
- Russian: `:lang(ru) .h1, :lang(ru) .h2 { font-size: 0.9em }` (applied to the sans H1/H2 only).
- Boxed H1: one `<span>` per line, lines broken by hand in the copy, **every line ≤ 21 characters** in both languages (21 mono characters + padding = 13.2em, which fits a 328 px column at 23.8 px). Verify at 360, 390, 768, 1440 px in RO and RU.
```css
.boxed > span { display: table; background: var(--color-ink); color: #fff;
  padding: .16em .3em .12em; margin-top: -1px; white-space: nowrap; }
```
- Numbers: U+202F between value and unit (`428 m³/h`); thousands grouped with U+202F from 10 000 up, none below (`7000 m³/h`); en dash for ranges (`50–1000`); decimal comma in both languages (`0,34`); dimensions formatted at render from the `dims` string with a real multiplication sign (`460 × 280 × 780 mm`). One helper `fmt.ts` does all of this.

## 4. Layout system

- **Grid:** 12 columns, max content width 1360 px, gutter 24 px (16 px below 600), side margin `clamp(16px, 4vw, 56px)`. `.wrap` keeps its current logic.
- **Breakpoints, written in px** in `@theme` (Tailwind 4 px-vs-rem trap): `--breakpoint-sm: 600px; --breakpoint-md: 900px; --breakpoint-lg: 1100px; --breakpoint-xl: 1360px`. Review widths: 360, 390, 768, 834, 1024, 1440.
- **Three spacing tiers** (replace the single `.section` padding):
  - `.sec-tight`: `padding-block: 48px` (data blocks that belong to the section above; they butt together, no rule between).
  - `.sec`: `padding-block: clamp(72px, 8vw, 120px)`.
  - `.sec-pause`: `padding-block: clamp(120px, 14vw, 200px)`. Used once per page (home: Equipment; series: the catalogue heading; product: none).
- **Surfaces:** radius 0, no shadow, no gradient, no blur, no background pattern. Cards either share 1 px rules (gap 0) or sit 24 px apart. Card padding 32 px (24 px phone), plates 40–48 px.
- **Section openers:** no eyebrow, no number. A section has either an H2 or nothing (its content is the heading). At most two visible H2 per page; other sections get an `sr-only` h2 for the outline.
- **Numbering:** exactly one numbered sequence per page. Home: the hero legend 1–4. Contact: the three "what happens next" steps. Series and product: none. No numbers on service cards, equipment, solutions, the mobile menu or applications.
- **Sticky:** one sticky element per page per breakpoint. Home: none. Series: none. Product ≥ 900 px: the photo plate; product < 900 px: the bottom bar. Header is fixed and not counted.

Home skeletons:

| Section | Ground | Tier | Skeleton |
|---|---|---|---|
| Hero | board | — | Boxed H1 left, drawing right, title block on the bottom edge |
| Services | paper | `.sec` | H2 + lead in cols 1–4; four white cards 2 × 2 in cols 5–12, each with a crop of the drawing |
| Equipment | white | `.sec-pause` | Two full-width plates split 7/5 and 5/7, then the shared airflow ruler. No visible H2 |
| Solutions | graphite | `.sec` | H2 + one ruled table, four link rows |
| CTA | paper | `.sec` | One title block, 12 columns |
| Footer | ink | — | Three-column ruled grid |

## 5. Signature details

**5.1 Ink label box.** Solid `#131416`, white Plex Mono 500 12 px caps, zero radius. Uses: home H1 lines (large), hero legend labels, `NOU`, `PDF`, subtype code (`R`, `CF`, `S`), control systems (`C6`, `C8`), table header rows, the header wordmark. On graphite/ink grounds the box inverts (`#F2F1EE` ground, ink text). It always sits on an edge or a rule; it never floats in empty space.

**5.2 Title block.** A bordered grid of cells: 12 px label on top, value below. Used exactly twice, both on home. Every cell answers a visitor question with computed data.
- Hero strip (4 cells, `--color-rule-board` lines, white text): `SERII` Domekt · Verso Standard | `DEBIT DE AER` 50–7000 m³/h (min of `range.min`, max of `range.max`) | `MODELE` 63 (sum of `models.length`) | `LUCRĂRI` Proiectare · Confecție · Montaj · Import.
- CTA block (section 6).
```css
.tb { display: grid; border: 1px solid var(--tb-line); }
.tb > * { padding: 16px 20px; border-right: 1px solid var(--tb-line); }
.tb > *:last-child { border-right: 0; }
```
A cell with no value is not rendered and the grid closes up. No status, country, sheet number, language, scale, date or author cells.

**5.3 Plate + caption.** Every product photo sits in a pure white cell (`#FFFFFF`), `object-fit: contain`, product at 70 % of the cell, rendered photo never wider than 560 CSS px (the JPEGs are ~1000 px). On white pages the plate has a 1 px `--color-rule` border; on paper it has none (the white/paper step is the edge). Under the plate, outside it: a mono caption line, `MODEL NAME` left, `flowMax m³/h` right. No figure numbers. The three subtype images that carry Komfovent's own pale gradient are `object-fit: cover`, full-bleed, no padding.

**5.4 Ruled table.** Real `<table>`: 1 px ink rule on top, 1 px `--color-rule` between rows, 1 px ink at the bottom, row height 44 px. Label in Plex Sans 15 px `--color-text-2`, value right-aligned in Plex Mono 14 px, unit in `--color-text-3`. Group rows (`Aer`, `Acustică`, `Electric`, `Filtre`, `Gabarit și masă`) are 11 px labels on a 1 px ink rule. No zebra, no row hover unless the row is a link.

**5.5 Airflow ruler.** Inline SVG generated from data, no library. Square-root scale: `x = (√v − √min) / (√max − √min)`. 1 px axis, 7 px end ticks, mono 12 px labels.
- Home: one axis 50–7000 m³/h, two 3 px ink bars (Domekt 50–1000, Verso Standard 800–7000), each labelled with its name and range.
- Series: one lane per subtype, every model a 1 × 14 px tick at `flowMax`; hover/focus thickens the tick to 2 px and shows an ink label box with name and flow; click opens the product. Below 600 px it is a non-interactive overview.
- Product: the series axis, small, with this model's tick preceded by the orange square.

**5.6 Scale bars.** Under the product plate, three horizontal bars for the three `dims` values, drawn to a common scale (`width: calc(var(--v) / var(--max) * 100%)`, longest = 280 px), 1 px ink, 5 px end ticks, value in mono above, prefixed by the letters the spec table already uses (`L`, `Î`, `l` / `Ш`, `В`, `Д`). They sit outside the photo; nothing is drawn over the photo. The middle value is the height (confirmed by the catalogue's own text for Domekt R 150 F: "Înălțime de doar 280 mm" with dims `460x280x780`); the other two keep the existing label order and are not otherwise asserted. Omitted when `dims` is null.

**5.7 Hero legend.** Four callouts with the four existing strings. Desktop: a 1 px `--color-line` leader with one 45° elbow from the duct to an ink label box (`1 UNITATE DOMEKT CU RECUPERARE`), static, no dot, no pulse, no blur. Below 900 px: four 18 px numbered circles (1 px white stroke, mono 11 px) on the drawing, and a numbered ruled list under it.

**5.8 One arrow.** A single inline SVG component (`Arrow`, 16 × 16, 1.25 px stroke, square caps) replaces every `→`, `↓`, `+`, `/` glyph.

## 6. Page by page

### Header and menu
- 64 px, fixed. Opaque at all times, no blur. On the home hero: ground `--color-board`, white text, no rule. After 24 px of scroll and on every other page: ground `--color-white`, ink text, 1 px `--color-rule` bottom. Colour switch 150 ms, nothing moves.
- Left: `KOMFOVENT` in a label box (Plex Mono 500 13 px, 0.06em), then the label `DISTRIBUITOR OFICIAL · MOLDOVA` (hidden below 600 px). This is the one place the distributor status is stated above the fold. It is a text lockup in the site's own label style; replace with the manufacturer's logo file only if the client supplies one with permission.
- Centre (≥ 1100 px): nav in Plex Sans 400 15 px, sentence case. Current item preceded by the orange square. Hover: 1 px underline grows from the left, 200 ms.
- Right: `RO · RU` labels (current one with the orange square), then a text link `Cere o ofertă` with the arrow. No button in the header. Phone number label only when `company.phone` is set.
- Mobile menu (< 1100 px): full-screen `--color-graphite`; links as a ruled list, Plex Sans 300 28 px, 64 px rows, no numbers; language switch and one ink-inverted button at the bottom. Keep the grid-rows expansion and scroll lock; opening is a 240 ms clip from the top.

### Home — hero
- Ground `--color-board`. `min-height: min(100svh, 900px)`, `padding-top: 64px`.
- ≥ 900 px: stage is 74vw wide, 16:9, anchored to the right viewport edge, vertically centred above the title block. The frame's empty left quarter lies under the text column, so type never sits on a line. Text column: cols 1–5, bottom-aligned 40 px above the title block.
- Text: boxed H1 (three lines), lead in white 18 px (max 40ch), then the full orange button `CERE O OFERTĂ` (52 px high, ink text, arrow) and a text link `Vezi echipamentele` with a down arrow. No eyebrow, no ghost button.
- Title block strip pinned to the bottom edge, full wrap width.
- Clip plays once on load and holds its last frame. Keep the existing logic in `Hero.tsx` (720 source below 860 px, still on reduced motion / refused autoplay / error, 2.5 s timeout). Legend appears on `is-done`.
- Deleted: `.hero-shade`, edge masks other than the 24 px feather, `.spot-dot` and `ping`, glass labels, the `.flow` overlay and its keyframes (the clip draws once and then nothing moves), the eyebrow, the tinted third line, the scroll hint strings.
- 600–899 px: stage first, full width, 16:9 uncropped; then H1, lead, button, link; title block 2 × 2.
- < 600 px: stage first, full bleed, `aspect-ratio: 4/3`, `object-fit: cover; object-position: 100% 50%` (shows x 25–100 % of the frame: the whole house, both roof terminals and the unit; the full height is kept). Numbered circles on it. Then H1, lead, one full-width button, the text link, the legend list, the title block 2 × 2.

### Home — services (paper)
- Cols 1–4: H2 `Proiectare, confecție, montaj, import`, then the lead. Not sticky.
- Cols 5–12: four white cards, 2 × 2, gap 24 px, padding 32 px, min-height 280 px, no border. Each: H3 (service name), body 15 px `--color-text-2` (max 34ch) in the left 56 %; on the right 44 % a crop of the drawing (ink lines on white, orange ducts), bleeding off the card's right and bottom edges, `object-fit: cover`.
- Crops, as fractions of the 16:9 frame (x0, y0, x1, y1), exported as WebP at 2×: Proiectare = whole house (0.26, 0.02, 1.00, 1.00); Confecție = branch and elbow (0.70, 0.18, 0.90, 0.42); Montaj = duct and ceiling diffuser in a room (0.40, 0.27, 0.62, 0.52); Import Komfovent = the unit (0.76, 0.66, 0.94, 0.96). See `svc-sheet.png`.
- Gate: if a crop is not crisp at 2× from the 4K source, that card ships typographic (no image) rather than soft. No hand-drawn replacement.
- Cards are not links: no hover, no arrow, no number.
- 600–1099 px: H2 and lead on top, cards 2 × 2. < 600 px: one column, crop on top of each card at 16:9.

### Home — equipment (white, the pause)
- No visible H2. Two plates, each a full-width row with a 1 px `--color-rule` frame, split 7/5; the second mirrored 5/7. Each row is one link.
- Photo cell: plate per 5.3, `aspect-ratio: 4/3`.
- Data cell (padding 40 px): label (`Rezidențial` / `Comercial`), series name in Plex Sans 300 `clamp(36px, 4vw, 56px)`, one sentence, a ruled table of three rows (airflow range, number of models, and recovery up to N % for Domekt / automation systems for Verso Standard — the values already computed in `Equipment.tsx`), then the text link `Vezi seria` with the arrow.
- Below both, 48 px gap: the airflow ruler (5.5, home form).
- Hover on a plate (pointer only): the series name gets a 1 px underline and the arrow moves 4 px. No image zoom, no colour change.
- < 900 px: photo over data, both plates in the same order.

### Home — solutions (graphite)
- H2 `Ce serie se potrivește`.
- One ruled table of four link rows (`--color-rule-dark`), each `min-height: 112px`: space type in Plex Sans 300 28 px (cols 1–3) | existing description in 15 px `--color-on-dark-2` (cols 4–8) | recommended series name plus its real airflow range in mono (cols 9–11) | arrow (col 12). The row links to the series page.
- Hover (pointer only): row ground `--color-graphite-2`, arrow 4 px. No icons, no cards, no numbers.
- < 900 px: each row stacks: type, text, then series and range on one line with the arrow.

### Home — CTA (paper)
- One title block, 12 columns, 1 px ink frame, white cells, no colour band:
  - Cell A (7 cols): `Trimite planul sau suprafața și numărul de camere` in H2 style.
  - Cell B (5 cols): label `PRIMEȘTI`, value `Unitatea potrivită și traseul de tubulatură`.
  - Bottom row: phone / messenger cells only for non-null `company` fields; the last cell is the ink button with the orange arrow cell, filling the cell, 64 px high. With all contacts null the bottom row is the button alone, right-aligned at 5 cols (full width on phone).
- `Cta` keeps its `model` prop and the `?model=` link. Reused unchanged on series and product pages.

### Footer (ink)
- Three columns separated by `--color-rule-dark`: wordmark box (inverted) with the one-line description | `Echipamente` (two links) | `Companie` (three links).
- A fourth `Contact` column exists only when at least one of phone, email, address is non-null; otherwise it is not rendered and the grid is three columns. Remove the "Lasă o cerere →" filler link.
- Bottom line: copyright and the UAB Komfovent trademark note in 12 px labels, `--color-on-dark-2`. Language switch lives here too.

### Series page (`/[lang]/[series]`)
1. **Top (paper, `padding-top: 64px`):** breadcrumb as a label. Cols 1–7: H1 = series name (Plex Sans 300), `heroTitle` as lead, first intro paragraph. Cols 8–12: hero photo on a plate with caption. No dark band, no grid wallpaper, no eyebrow.
2. **Figures (paper, tight):** the three existing figures as one ruled row of three cells divided by vertical hairlines: label on top, key figure below, all values on one baseline. On phone: three stacked ruled rows, label left, value right.
3. **Ruler (paper, tight):** 5.5 series form.
4. **Subtypes (white, `.sec`):** H2 = existing `types` string. Columns divided by hairlines (three or two, as now): image full-bleed `cover` at 4:3, subtype code in a label box overlapping the image's bottom-left corner, name as H3, bullets as a plain list with en dashes.
5. **Catalogue (white, `id="modele"`, pause above):** heading line: series name and model count in H2 style (`Domekt · 29 modele`).
   - Filter bar: one ruled strip. Group labels 12 px; options are text toggles in Plex Sans 15 px, the active one in ink with the orange square, inactive `--color-text-2`. Keep `aria-pressed`. Right end: count, then the view toggle `Grilă · Tabel` (≥ 900 px only).
   - Grid (default at every width): 4 / 3 / 2 columns at 1360 / 1100 / 600, shared 1 px rules. Cell: white 1:1 photo area with the product bottom-aligned on a common baseline (`object-position: 50% 100%`, padding 12 % sides / 10 % bottom, `max-height: 72 %`) and a hairline under it; name in Plex Sans 400 17 px; one mono 13 px line `233 m³/h · 80 % · A`. `NOU` is an ink label box top-left.
   - Below 600 px: one column of rows, photo 96 × 96 left, name and the mono line right, arrow at the end.
   - Table (toggle): `Model | Schimbător | Montaj | Debit m³/h | Recuperare % | Clasă | Dimensiuni mm | arrow`, 56 px rows, 48 px white thumbnail, whole row is a link, sortable by airflow (plain array sort).
   - Filter change swaps content with a 120 ms opacity change. No `key` remount, no `cardIn` entrance.
6. **Advantages (graphite, `.sec`):** H2 = existing `adv` string in cols 1–4; cols 5–12 a ruled list: group title H3 in `--color-on-dark`, items in 15 px `--color-on-dark-2`. An item image, where present, sits at 96 px on a white cell at the row's right.
7. **Control + applications (paper, `.sec`):** left: control title as H3, description, systems as label boxes, methods as plain comma text; right: control image `cover` in a white cell. Applications: a two-column plain list in Plex Sans 17 px, unnumbered, ruled.
8. `Cta`.

### Product page (`/[lang]/[series]/[slug]`)
1. **Top (white, `padding-top: 64px`), 7/5:**
   - Left (cols 1–7), sticky at `top: 88px` from 900 px: `Gallery` plate, `aspect-ratio: 5/4`; thumbnails as a strip of 72 px white cells, active one with a 1 px ink border; scale bars (5.6) under the strip.
   - Right (cols 8–12): breadcrumb label; H1 = model name in Plex Sans 300; a line of label boxes (subtype code, control system, `NOU`); four key rows as a ruled table (max airflow, recovery, energy class, sound pressure; non-null ones in that priority), label left, key figure right; the primary button `CERE OFERTĂ` (ink body, orange arrow cell, full column width, links to `/contact?model=`); the datasheet as a text link with a `PDF` label box; the mini ruler (5.5 product form).
2. **Specifications (paper, `.sec`):** H2 = existing string. Cols 1–8: the grouped ruled table (5.4). Cols 9–12: features as a plain en-dash list, 15 px. On phone the features follow the table.
3. **Documents and accessories (white, `.sec-tight`):** ruled list rows `PDF` box | title | download arrow; accessories keep the accordion with the SVG arrow rotating 90°.
4. **Related (white, `.sec`):** H3 heading, four catalogue cells.
5. `Cta` with `model`.
- < 900 px order: plate, thumbnails, name, label boxes, key rows, button, datasheet link, scale bars, ruler, specs. A 56 px fixed bottom bar (white, 1 px ink top rule: model name in mono 13 px, the ink button with orange cell) appears once the first button leaves the viewport (IntersectionObserver) and hides when the `Cta` section is visible. `main` gets 56 px bottom padding at this width.
- Gone: the navy hero, the white slab pasted on dark, the 2 × 2 metric tiles, section numbers, the 330 px caps button.

### Contact (`/[lang]/contact`)
- Ground paper, `padding-top: 64px`. H1 `Cere o ofertă` and the lead in cols 1–7.
- Cols 1–8: the form on a white sheet, padding 40 px (24 px phone), drawn as ruled cells:
  - Model cell first, read-only, only when `?model=` is present: label `MODEL`, value in mono, a small "remove" text button.
  - `Nume` and `Telefon` side by side (stacked below 600 px), then `Tip spațiu` as four equal tiles in a row (2 × 2 on phone), then `Despre proiect` (textarea, 5 rows).
  - Real `<label>`s above every field in label style; the placeholder is only an example hint in the textarea. Inputs have no box: 16 px text, 48 px high, a 1 px ink bottom rule; focus = 2 px ink bottom rule plus the orange focus outline.
  - Tiles: 56 px high, 1 px `--color-rule` border, Plex Sans 15 px; selected = 1 px ink border, ink text, orange square. Keep `aria-pressed`.
  - Submit: the ink button with orange cell, full width of the sheet on phone. Error: `--color-error` text with `role="alert"`.
  - Success: the sheet's content is replaced by an ink label box `CERERE TRIMISĂ` and the existing confirmation sentence in H3 style. No rotation, no stamp.
- Cols 9–12: the page's numbered sequence, three ruled lines (`1`, `2`, `3` in mono, text in 15 px): what happens next, built from the existing copy. Under it the contact rows as a ruled list, only for non-null `company` fields. With every field null, nothing more is shown and nothing is hatched.
- Honeypot, `/api/lead` payload and states unchanged.

### Copy changes (RO and RU together; everything not listed stays)

| Where | RO | RU |
|---|---|---|
| Hero H1 line 1 | `VENTILAȚIE KOMFOVENT` | `ВЕНТИЛЯЦИЯ KOMFOVENT` |
| Hero H1 line 2 | `PROIECTARE · CONFECȚIE` | `ПРОЕКТ · ИЗГОТОВЛЕНИЕ` |
| Hero H1 line 3 | `MONTAJ ÎN MOLDOVA` | `МОНТАЖ В МОЛДОВЕ` |
| Hero | delete `eyebrow` (moves to header) and `scroll` | same |
| Services H2 | Proiectare, confecție, montaj, import | Проектирование, изготовление, монтаж, импорт |
| Services lead | Calculăm, desenăm, confecționăm și montăm sistemul, apoi răspundem pentru felul în care funcționează. | Рассчитываем, чертим, изготавливаем и монтируем систему, а затем отвечаем за то, как она работает. |
| Equipment title | sr-only: Echipamente | sr-only: Оборудование |
| Equipment Domekt | Unități de ventilație cu recuperare de căldură pentru case și apartamente. | Вентиляционные установки с рекуперацией тепла для домов и квартир. |
| Equipment Verso | Centrale de tratare a aerului pentru birouri, magazine, restaurante și spații de producere. | Приточно-вытяжные установки для офисов, магазинов, ресторанов и производственных помещений. |
| Solutions H2 | Ce serie se potrivește | Какая серия подходит |
| CTA cell A | Trimite planul sau suprafața și numărul de camere | Пришлите план или площадь и количество комнат |
| CTA cell B | Primești · Unitatea potrivită și traseul de tubulatură | Вы получаете · Подходящую установку и трассу воздуховодов |
| CTA | delete `eyebrow` ("Hai să vorbim") | delete |
| Buttons | Cere o ofertă / Cere ofertă (product) / Trimite cererea | Получить предложение / Запросить предложение / Отправить заявку |
| Contact H1 | Cere o ofertă | Запросить предложение |
| Contact lead | Lasă-ne numărul și câteva detalii despre spațiu. Revenim cu unitatea potrivită și traseul de tubulatură. | Оставьте номер и несколько деталей о помещении. Мы вернёмся с подходящей установкой и трассой воздуховодов. |
| Contact steps | 1 Trimiți numărul și câteva detalii despre spațiu. 2 Alegem unitatea și traseul de tubulatură. 3 Te sunăm cu oferta. | 1 Оставляете номер и несколько деталей о помещении. 2 Подбираем установку и трассу воздуховодов. 3 Перезваниваем с предложением. |
| All H1/H2 | no trailing period | no trailing period |

The four service descriptions and the four solution descriptions keep their text.

## 7. Motion

One easing: `--ease: cubic-bezier(0.2, 0.7, 0.2, 1)`. Only `opacity`, `transform`, `clip-path`, `stroke-dashoffset`. Everything runs once. Nothing is scroll-linked. No animation library.

**Home load**
- All hero text is in the DOM and visible at first paint (LCP is the H1). On top of it: each H1 box wipes in with `clip-path: inset(0 100% 0 0)` → `inset(0)`, 360 ms, 70 ms stagger, no start delay.
- Lead, button, link: opacity 0 → 1, 300 ms, at 200 ms. Title block: its top rule draws `scaleX(0→1)` in 500 ms at 250 ms; cells are simply there.
- The clip starts immediately and plays once (5 s).
- On `ended`: each leader draws by `stroke-dashoffset` (300 ms, 100 ms stagger) and its label box wipes in (220 ms). Phone: circles and list fade 200 ms.
- Other pages: content fades 300 ms; nothing else.

**Scroll reveals** (existing `Reveal.tsx` observer; `threshold: 0.15`, `rootMargin: "0px 0px -8% 0px"`; if the observer is unsupported or a reveal has not fired 1.5 s after load while in view, everything is shown). One reveal type per section, nothing delayed more than 300 ms after entering:

| Section | The one reveal |
|---|---|
| Services | The crops wipe in left to right (`clip-path`, 500 ms, 80 ms stagger). Text does not animate |
| Equipment | Plate photo reveal: `clip-path: inset(0 0 100% 0)` → `inset(0)`, 700 ms. Ruler: axis draws 600 ms, then bars `scaleX` 500 ms |
| Solutions | Row rules draw `scaleX(0→1)`, 600 ms, 60 ms stagger |
| CTA | Frame rules draw, 600 ms |
| Series figures, spec tables | Top rule draws 600 ms (keep `data-reveal="line"`) |
| Series ruler | Axis draws 600 ms, ticks fade with 12 ms stagger |
| Product scale bars | Bars draw from the left, 500 ms |
| Product photo, catalogue cells, body text, headings | No reveal |

**Hover and press** (all inside `@media (hover: hover)`; only on real links and buttons)
- Ink button: arrow cell `--color-heat` → `--color-heat-press`, 120 ms; arrow 4 px, 200 ms. Hero button: fill to `--color-heat-press`. `:active` `scale(0.98)`.
- Text links: 1 px underline grows from the left, 200 ms.
- Link rows and catalogue cells: ground to `--color-paper` (or `--color-graphite-2`), 120 ms; arrow 4 px. Catalogue cell: nothing else (no zoom, no title colour).
- Header: colour switch only.

**Must not animate:** numbers (no count-up), body text, headings other than the home H1 wipe, product photos on scroll, backgrounds, the orange (no pulse, glow), anything on non-interactive elements, the hero after its single play. No parallax, scrub, pinning, marquee, cursor effects, or loops of any kind. `scroll-behavior: smooth` is removed from `html`; in-page anchor clicks on the home page scroll smoothly via `scrollIntoView({ behavior: "smooth" })` only when already on that page. `prefers-reduced-motion`: poster frame, all reveals instant.

## 8. Never

- Never blue, navy, teal, tinted greys or a second accent. Never a gradient, glow, blur, glass, shadow or rounded corner.
- Never orange as text, link, icon, rule, underline or background; never more than one orange action in a viewport.
- Never a background grid, dot pattern, noise, corner brackets, registration marks, hatch, pulsing dots or any "tech" ornament. Linework exists only in the drawing and its crops.
- Never mono for headings (except the home H1), for paragraphs, or below 11 px. Never caps sans. Never a coloured word or a trailing period in a heading. Never weights above 500.
- Never an eyebrow + number + giant heading opener. Never a second numbered sequence on a page. Never the same section skeleton twice on a page.
- Never a product photo on anything but `#FFFFFF`; never a white photo rectangle on a dark ground; never lines or dimensions drawn over a photo.
- Never hover effects on things that are not links. Never image zoom on hover.
- Never invented content: no counters, years, testimonials, logos, awards, IDs, sheet numbers, scales, dates, delivery or price promises. A value that does not exist in `src/data` or the existing copy is not rendered, and its cell or column closes up.
- Never hand-drawn icons or illustrations, emoji, icon fonts, stock or generated imagery. Only Komfovent product photos, the house drawing and its crops.
- Never WebGL, animation libraries, scroll-jacking, count-ups, parallax, or a looping animation.
- Never regenerate the hero clip; recolour it.

## 9. Slop-audit coverage

| Audit items | Resolved by |
|---|---|
| A1–A4, A6 | Section 2: neutral tokens, one orange, all literals deleted, one-colour headline |
| A5, H4 | CTA title block on paper, ink button; no colour band; no speed or price promise |
| B1, B2 | 5.7 static leaders and opaque label boxes |
| B3, B4 | Flat recolour with the 0.145 floor; shades and masks deleted except the 24 px feather |
| B5 | `.flow` overlay deleted |
| B6, B7, H7 | New H1 copy, eyebrow moved into the header lockup, `scroll` strings deleted |
| B8, B9 | Text column / stage geometry; one button plus a text link |
| B10, I (hero, tablet) | Dedicated < 600 and 600–899 compositions |
| C1, C2, H6 | Section 4 opener and numbering rules; headings as labels |
| C3, C4, C5, C6 | Three spacing tiers; mostly light page, one board and one graphite moment; wallpaper and `.frame` deleted |
| C7, G1 | Solutions as a ruled link table, icons deleted |
| C8 | Hero title block with computed figures, equipment plates, airflow ruler, service crops |
| C9 | Six different skeletons |
| C10, C11 | Contact page and footer rules for null company data |
| D1, D3 | Section 3 scale (H1 capped at 72 px), features line removed |
| D2 | Mono 12 px labels, 11 px floor |
| D4 | Header lockup in the label-box style |
| D5 | Ruled key rows with shared baselines |
| D6, E4, E10, G2 | One button (ink + orange cell), one hero variant, text link; short labels; one SVG arrow |
| E1, E2, E3 | Hover only on links; no flood, inversion or zoom |
| E5, E6 | Section 7 reveal table; filter swap without remount |
| E7, E8, E9 | Opaque header; light form with real labels; smooth scroll removed |
| F1–F4 | Light series and product tops, plates, subtype `cover`, baseline-aligned thumbnails, ink thumbnail border |
| H1–H3, H5 | Copy table |
| I (product, catalogue) | Ruled key rows, single-column phone catalogue at 13 px, bottom bar |

## 10. Build order and acceptance

1. Recolour pass (clip, 720 clip, poster, white source, four crops). Check frames at 200 % and the decoded background in Chrome and Safari.
2. `globals.css` tokens and type, `layout.tsx` fonts. Home hero in RO and RU at 360 / 390 / 768 / 1440 before any other component.
3. Home sections, then series, product, contact.
4. Captures at 390, 834, 1440 for `/ro`, `/ru`, `/ro/domekt`, `/ro/domekt/domekt-r-400-v`, `/ro/verso-standard`, `/ro/contact`. Check: `grep -rniE "#[0-9a-f]{3,8}\b" src/components src/app --include=*.tsx` returns nothing; no `blue`, `fog`, `slate`, `frame`, `blueprint`, `eyebrow` class remains; no text under 11 px; no more than three orange elements per viewport; all routes, filters, `?model=` prefill and the lead form still work.

## 11. File-by-file change list

**`src/app/globals.css`**
- Replace the `@theme` colour block with the section 2 tokens; add the four px breakpoints, `--font-sans`, `--font-mono`, `--ease`.
- `html`/`body`: ground `--color-paper`, text `--color-ink`, Plex Sans 16/1.6; remove `scroll-behavior: smooth` and `font-feature-settings`; `::selection` ink/white; `:focus-visible` 2 px `--color-heat`, offset 2 px.
- Delete: `.blueprint-grid`, `.blueprint-grid-light`, `.frame`, `.eyebrow`, `.display`, `.hero-shade`, the stage masks, `.spot-dot`, `.spot-label`, `@keyframes ping`, `.flow`, `@keyframes flow`, `.svc*`, `.sol*`, `.btn-ghost`, `.btn-dark`, `.btn-line`, `.chip` (filled), `.field` (glass), `.pcard` hover zoom and `cardIn`, `.hero-in` delays, the 138vw phone hero block.
- Add: `.h1`, `.h2`, `.h3`, `.lead`, `.label`, `.lbox` (+ `.lbox-inv`), `.boxed`, `.data`, `.fig`; `.sec-tight`, `.sec`, `.sec-pause`; `.btn` (ink body + `.btn-cell`), `.btn-heat`, `.link`; `.tb`; `.plate`, `.plate-cap`; `table.spec` restyle per 5.4; `.ruler`, `.bars`; `.mark` (6 px square); `.toggle`; `.field` (bottom-rule input), `.tile`; hero layout for the three breakpoints; `.legend`, `.leader`; `.bottombar`.
- Reveals: keep `[data-reveal="line"]`; replace the generic fade-up with `[data-reveal="wipe"]`, `[data-reveal="plate"]`, `[data-reveal="draw"]`; durations per section 7; keep the reduced-motion block and extend it to the new reveals.

**`src/app/[lang]/layout.tsx`**
- Swap `Onest` / `JetBrains_Mono` for `IBM_Plex_Sans` / `IBM_Plex_Mono` (config in section 3); class names on `<html>` follow the new variables.
- Add `export const viewport = { themeColor: "#50545A" }` (check the Next 16 docs in `node_modules/next/dist/docs/` for the current form).
- Pass `company.phone` to `Header` as now. No structural change.

**`src/components/Header.tsx`**
- Opaque bar, 64 px, two states (board on the home hero top, white elsewhere and after 24 px); remove `backdrop-blur` and the translucent ground. The component needs to know it is on the home route (`pathname === "/" + lang`).
- Wordmark → `.lbox` + distributor label. Nav in Plex Sans with the `.mark` on the current item; language switch as labels; `Cere o ofertă` text link.
- Mobile menu on graphite, unnumbered ruled list, breakpoint at 1100 px. Keep scroll lock and expansion mechanics.

**`src/components/Hero.tsx`**
- New copy keys (`h1a/h1b/h1c` per the table); delete `eyebrow`, `scroll`.
- Markup: `.boxed` H1 with three spans, lead, `.btn-heat`, `.link`; stage with video/still as now; delete `.flow` SVG, `.hero-shade`, `.spot-dot`.
- Legend: one SVG overlay (`viewBox="0 0 1600 900"`) with four leader polylines and four `.lbox` labels positioned from the existing `spots` percentages (re-tune so no label covers a duct); numbered circles plus an `<ol>` legend below 900 px.
- Title block strip with values computed from `getSeries("domekt")` and `getSeries("verso-standard")` (pass them in as props from the page, since this is a client component).
- Keep all playback, fallback and `is-done` logic untouched.

**`src/components/Services.tsx`**
- Paper ground, `.sec`. H2 + lead (new copy) in cols 1–4; four white cards with `next/image` crops from `public/hero/svc-{proiectare,confectie,montaj,import}.webp` (`alt=""`).
- Delete eyebrow, numbers, rules, `.svc` hover, the arrow.

**`src/components/Equipment.tsx`**
- White ground, `.sec-pause`, sr-only H2. Two mirrored plate rows (7/5, 5/7), each a `Link`; ruled three-row table from the existing computed values; trimmed texts; `.link` with arrow.
- Add the home `Ruler` under the plates. Delete `.frame`, the image zoom, the card numbers, 10 px labels.

**`src/components/Solutions.tsx`**
- Graphite ground. H2 (new copy) and a ruled list of four `Link` rows; add the series slug per item and print that series' `range` from data.
- Delete the `icons` array, `.sol` cards, numbers, the grid wallpaper.

**`src/components/Cta.tsx`**
- Paper ground; `.tb` with cells A and B, optional contact cells from `company`, and the ink button cell. New copy; delete the eyebrow and `bg-blue`. Keep the `model` prop.

**`src/components/Footer.tsx`**
- Ink ground; three ruled columns, a fourth only when contact data exists; wordmark as `.lbox-inv`; language switch; delete the filler link and all hard-coded colours.

**`src/components/Catalog.tsx`**
- Filters as `.toggle` text buttons with the `.mark`; count and `Grilă · Tabel` toggle (state `view`, shown ≥ 900 px).
- Grid cell per section 6 (baseline-aligned photo, one mono line, `NOU` as `.lbox`); single-column rows below 600 px.
- Table view with sort by airflow. `CardModel` needs `hx`, `dims` in addition to the current fields: extend the mapper in `src/lib/catalog` (data layer otherwise untouched).
- Remove the `key` on the grid and the entrance animation; 120 ms opacity on change.

**`src/components/Gallery.tsx`**
- White plate with 1 px rule border, `aspect-ratio: 5/4`, photo capped at 560 px; thumbnails 72 px with a 1 px ink border on the active one; delete `.frame` and the blue outline. Accept an optional `caption` prop.

**`src/components/ContactForm.tsx`**
- White sheet with ruled cells; real `<label>`s; `.field` inputs; space-type `.tile`s; read-only model cell with remove; ink button; error in `--color-error`; success state as `.lbox` + sentence. Add label strings for the textarea hint in RO/RU. Logic, payload and honeypot unchanged.

**Series page — `src/app/[lang]/[series]/page.tsx`**
- Rebuild in the eight blocks of section 6: paper top with plate, ruled figures row, `Ruler`, subtypes with `cover` images and code boxes, catalogue heading + `Catalog`, graphite advantages list, control + applications, `Cta`.
- Delete every eyebrow/number pair, `.blueprint-grid`, `bg-ink` hero, `.frame`. Keep `generateStaticParams`, metadata and all data access.

**Product page — `src/app/[lang]/[series]/[slug]/page.tsx`**
- White 7/5 top: sticky `Gallery` + `ScaleBars`; right column with H1, label boxes, ruled key rows, `.btn`, datasheet link, mini `Ruler`.
- Specs as the grouped `table.spec` (group the existing rows; keep labels and the `u()` helper, route values through `fmt.ts`), features list, documents and accessories rows, related cells, `Cta model=`.
- Add the phone bottom bar (small client component `BottomBar.tsx`). Delete the dark header, metric tiles and section numbers.

**Contact page — `src/app/[lang]/contact/page.tsx`**
- Paper ground; H1 + lead (new copy) in cols 1–7; `ContactForm` in cols 1–8; steps list and non-null contact rows in cols 9–12. Delete the eyebrow, grid wallpaper, dark ground and hover tint.

**Also touched (supporting, not in the list above)**
- `src/app/[lang]/page.tsx`: pass the series summaries to `Hero`; order stays Hero, Services, Equipment, Solutions, Cta.
- `src/components/Reveal.tsx`: new threshold/rootMargin and the 1.5 s safety reveal.
- New small files: `src/components/Arrow.tsx`, `Ruler.tsx`, `ScaleBars.tsx`, `TitleBlock.tsx`, `BottomBar.tsx`, `src/lib/fmt.ts`.
- `public/hero/`: recoloured `house.mp4`, `house-720.mp4`, `house.jpg`, plus the four `svc-*.webp` crops.

HERO_COLORS bg=#50545A line=#F4F5F6 duct=#F2681C
