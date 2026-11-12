export const locales = ["ro", "ru"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale =>
  (locales as readonly string[]).includes(v);

/** A piece of text in both site languages. */
export type T = { ro: string; ru: string };
export const t = (v: T, l: Locale) => v[l];
