import type { T } from "@/lib/i18n";

export type Mount = "vertical" | "horizontal" | "flat";

/** What the catalogue and the calculator need on the client: no feature texts, no accessories. */
export type Card = {
  slug: string;
  name: string;
  sub: "R" | "CF" | "S";
  isNew: boolean;
  flowMax: number;
  eff: number | null;
  energy: string | null;
  lpa: number | null;
  dims: string | null;
  weight: number | null;
  image: string | null;
  control: string | null;
  mount: Mount | null;
  t15: number | null;
  pdf: string;
};

export const mountName: Record<Mount, T> = {
  vertical: { ro: "Vertical", ru: "Вертикальная" },
  horizontal: { ro: "Orizontal", ru: "Горизонтальная" },
  flat: { ro: "De tavan", ru: "Потолочная" },
};
export const dec = (n: number) => n.toString().replace(".", ",");
