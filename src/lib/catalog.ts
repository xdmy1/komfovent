import data from "@/data/domekt.json";
import type { Card, Mount } from "@/lib/catalog-shared";
import type { T } from "@/lib/i18n";

export type Sheet = { base: string; kb: number; winter: number[] | null; preheated: boolean };

export type Model = {
  slug: string;
  name: string;
  sub: "R" | "CF" | "S";
  isNew: boolean;
  hx: T | null;
  mount: (T & { code: Mount }) | null;
  control: string | null;
  flowMax: number;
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
  sheet: Sheet;
  manuals: { name: string; url: string }[];
  accessories: { name: T; model: string | null }[];
};

export const models = (data as unknown as { models: Model[] }).models;
export const getModel = (slug: string) => models.find((m) => m.slug === slug);
export const byType = (s: Model["sub"]) => models.filter((m) => m.sub === s);

export const sheetPdf = (m: { sheet: Sheet }) => `/fise/${m.sheet.base}.pdf`;
export const sheetImg = (m: { sheet: Sheet }) => `/fise/${m.sheet.base}.webp`;

export const toCard = (m: Model): Card => ({
  slug: m.slug, name: m.name, sub: m.sub, isNew: m.isNew, flowMax: m.flowMax, eff: m.eff, energy: m.energy, lpa: m.lpa,
  dims: m.dims, weight: m.weight, image: m.image, control: m.control, mount: m.mount?.code ?? null, t15: m.sheet.winter?.[1] ?? null, pdf: sheetPdf(m),
});
