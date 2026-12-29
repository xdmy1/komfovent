import type { MetadataRoute } from "next";
import { models } from "@/lib/catalog";
import { locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/domekt", "/calculator", "/documente", "/contact", ...models.map((m) => `/domekt/${m.slug}`)];
  return locales.flatMap((l) => paths.map((p) => ({ url: `${siteUrl}/${l}${p}`, alternates: { languages: { ro: `${siteUrl}/ro${p}`, ru: `${siteUrl}/ru${p}` } } })));
}
