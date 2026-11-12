import domekt from "@/data/domekt.json";
import verso from "@/data/verso-standard.json";
import type { T } from "@/lib/i18n";

export type Model = {
  slug: string;
  name: string;
  sub: string;
  isNew: boolean;
  hx: T | null;
  mount: (T & { code: string }) | null;
  control: string | null;
  flowMax: number | null;
  flowNom: number | null;
  flowRef: number | null;
  eff: number | null;
  energy: string | null;
  dims: string | null;
  weight: number | null;
  lwa: number | null;
  lpa: number | null;
  voltage: string | null;
  heaterKw: number | null;
  fanMaxW: number | null;
  spi: number | null;
  filterDims: string | null;
  filterSupply: string | null;
  filterExhaust: string | null;
  panel: number | null;
  maintenance: number | null;
  ducts: string | null;
  features: T[];
  image: string | null;
  gallery: string[];
  datasheet: string | null;
  manuals: { name: string; url: string }[];
  accessories: { name: T; model: string | null }[];
};

export type Series = {
  key: SeriesKey;
  name: T;
  heroTitle: T;
  heroImage: string | null;
  range: { min: number; max: number } | null;
  intro: T[];
  sections: { title: T; paragraphs: T[]; image: string | null }[];
  subtypes: { code: string; title: T; bullets: T[]; image: string | null }[];
  advantages: { group: T; items: { text: T; image: string | null }[] }[];
  control: { systems: string[]; methods: T[]; description: T[] };
  applications: T[];
  models: Model[];
};

export const seriesKeys = ["domekt", "verso-standard"] as const;
export type SeriesKey = (typeof seriesKeys)[number];
export const isSeries = (v: string): v is SeriesKey => (seriesKeys as readonly string[]).includes(v);

const all = { domekt: domekt as unknown as Series, "verso-standard": verso as unknown as Series };
export const getSeries = (k: SeriesKey) => all[k];
export const seriesLabel = { domekt: "Domekt", "verso-standard": "Verso Standard" } as const;

/** The flow figure Komfovent leads with: max for Domekt, nominal (ErP 2018) for Verso. */
export const mainFlow = (m: Pick<Model, "flowMax" | "flowNom">, k: SeriesKey) => (k === "domekt" ? (m.flowMax ?? m.flowNom) : (m.flowNom ?? m.flowMax));

export type CardModel = Pick<Model, "slug" | "name" | "sub" | "isNew" | "eff" | "energy" | "image"> & { flow: number | null; mount: string | null };
export const toCard = (m: Model, k: SeriesKey): CardModel => ({
  slug: m.slug,
  name: m.name,
  sub: m.sub,
  isNew: m.isNew,
  eff: m.eff,
  energy: m.energy,
  image: m.image,
  flow: mainFlow(m, k),
  mount: m.mount?.code ?? null,
});
