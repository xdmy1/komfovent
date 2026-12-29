// Turns the scraped Komfovent research (~/komfovent-research) into the slim data the site uses.
// Run: node scripts/build-data.mjs [path-to-research]
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const SRC = process.argv[2] ?? path.join(os.homedir(), "komfovent-research");
const OUT = path.join(import.meta.dirname, "..", "src", "data");
const IMG = path.join(import.meta.dirname, "..", "public", "products");
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(IMG, { recursive: true });
const PDF = path.join(import.meta.dirname, "..", "public", "fise");
fs.mkdirSync(PDF, { recursive: true });

/** Official data sheet: copied unchanged to public/fise, plus a WebP preview of its only page. */
async function sheet(d) {
  if (!d?.local) return null;
  const src = path.join(SRC, d.local);
  const base = path.basename(new URL(d.url).pathname, ".pdf");
  fs.copyFileSync(src, path.join(PDF, `${base}.pdf`));
  const tmp = path.join(os.tmpdir(), base);
  execFileSync("pdftoppm", ["-r", "170", "-png", "-singlefile", src, tmp]);
  await sharp(`${tmp}.png`).webp({ quality: 82 }).toFile(path.join(PDF, `${base}.webp`));
  const txt = execFileSync("pdftotext", ["-layout", src, "-"], { encoding: "utf8" });
  // "After heat exchanger" row: winter -23 -15 -10 -5 0, summer 25 30 35 (indoor +22 °C)
  const row = txt.match(/After heat exchanger\*?, °C(.*)/)?.[1];
  const n = row?.match(/\d+(,\d+)?/g)?.map((x) => Number(x.replace(",", ".")));
  const kb = Math.round(fs.statSync(src).size / 1024);
  return { base, kb, winter: n && n.length === 8 ? n.slice(0, 5) : null, preheated: !!row?.includes("*") };
}

const tx = (v) => (v && typeof v === "object" && ("ro" in v || "ru" in v) ? { ro: v.ro ?? v.en ?? "", ru: v.ru ?? v.en ?? "" } : null);
const used = new Set();
const img = (o) => {
  const f = o?.local;
  if (!f || !fs.existsSync(path.join(SRC, "images", f))) return null;
  used.add(f);
  return f;
};

async function series(file, key) {
  const d = JSON.parse(fs.readFileSync(path.join(SRC, file), "utf8"));
  const s = d.series;
  const out = {
    key,
    name: tx(s.name),
    heroTitle: tx(s.heroTitle),
    heroImage: img(s.heroImage),
    range: s.capacityRangeM3h ? { min: s.capacityRangeM3h.min, max: s.capacityRangeM3h.max } : null,
    intro: (s.whatItIs ?? []).map(tx).filter(Boolean),
    sections: (s.sections ?? []).map((x) => ({ title: tx(x.title), paragraphs: (x.paragraphs ?? []).map(tx).filter(Boolean), image: img(x.image) })),
    subtypes: (s.subtypes ?? []).map((x) => ({ code: x.code, title: tx(x.title), bullets: (x.bullets ?? []).map(tx).filter(Boolean), image: img(x.image) })),
    advantages: (s.advantages ?? []).map((g) => ({ group: tx(g.group), items: (g.items ?? []).map((i) => ({ text: tx(i.text), image: img(i.image) })) })),
    control: {
      systems: s.controlOptions?.systemsNamedOnSeriesPage ?? s.controlOptions?.systemsInModelData ?? [],
      methods: (s.controlOptions?.controlMethods ?? []).map(tx).filter(Boolean),
      description: (s.controlOptions?.description ?? []).map(tx).filter(Boolean),
    },
    applications: (s.typicalApplications ?? []).map(tx).filter(Boolean),
    models: await Promise.all(d.models.map(async (m) => ({
      slug: m.slug,
      name: m.name,
      sub: (m.subseries ?? "").replace(/^(Domekt|Verso)\s+/, "").replace(/\s+Standard$/, ""),
      isNew: !!m.isNew,
      hx: m.heatExchangerType ? { ro: m.heatExchangerType.ro, ru: m.heatExchangerType.ru } : null,
      mount: m.mounting ? { code: m.mounting.code, ro: m.mounting.ro, ru: m.mounting.ru } : null,
      control: m.controlSystem ?? null,
      flowMax: m.airFlow?.maxM3h ?? null,
      flowNom: m.airFlow?.nominalErP2018M3h ?? null,
      flowRef: m.airFlow?.referenceM3h ?? null,
      eff: m.heatRecoveryEfficiencyPct ?? null,
      energy: m.energyClass ?? null,
      dims: m.dimensionsMm?.raw ?? null,
      weight: m.weightKg ?? null,
      lwa: m.noise?.soundPowerLwaDbA ?? null,
      lpa: m.noise?.soundPressureLpaDbA3m ?? null,
      voltage: m.electrical?.voltageV ?? null,
      heaterKw: m.electrical?.electricHeaterKw ?? null,
      fanMaxW: m.electrical?.fanPowerAtMaxW ?? null,
      spi: m.electrical?.spiWperM3h ?? null,
      filterDims: m.filters?.dimensionsMm ?? null,
      filterSupply: m.filters?.supplyClass ?? null,
      filterExhaust: m.filters?.exhaustClass ?? null,
      panel: m.panelThicknessMm ?? null,
      maintenance: m.maintenanceSpaceMm ?? null,
      ducts: m.ductsDiameterMm ?? null,
      features: (m.features ?? []).map(tx).filter(Boolean),
      image: img(m.image),
      gallery: [...new Set((m.gallery ?? []).map(img).filter(Boolean))],
      sheet: await sheet(m.datasheet),
      manuals: (m.manuals ?? []).map((x) => ({ name: x.name, url: x.url })).filter((x) => x.url),
      accessories: (m.accessories ?? []).map((a) => ({ name: tx(a.name), model: a.model ?? null })).filter((a) => a.name),
    }))),
  };
  fs.writeFileSync(path.join(OUT, `${key}.json`), JSON.stringify(out));
  console.log(key, out.models.length, "models");
}

await series("domekt.json", "domekt");
for (const f of used) fs.copyFileSync(path.join(SRC, "images", f), path.join(IMG, f));
console.log(used.size, "images copied");
