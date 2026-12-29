import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { company } from "@/data/company";
import { isLocale, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

const geist = Geist({ variable: "--font-geist", subsets: ["latin", "latin-ext", "cyrillic"], display: "swap" });

export const viewport: Viewport = { themeColor: "#dbe7ee", colorScheme: "light" };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const m =
    lang === "ru"
      ? { title: "Komfovent Молдова — системы вентиляции с рекуперацией", description: "Официальный дистрибьютор Komfovent в Молдове: проектирование, изготовление, монтаж и импорт систем вентиляции Domekt." }
      : { title: "Komfovent Moldova — sisteme de ventilație cu recuperare", description: "Distribuitor oficial Komfovent în Moldova: proiectare, confecție, montaj și import de sisteme de ventilație Domekt." };
  return { metadataBase: new URL(siteUrl), icons: { icon: "/icon.svg" }, ...m, openGraph: { ...m, images: [`/og/home-${lang === "ru" ? "ru" : "ro"}.jpg`], type: "website" }, twitter: { card: "summary_large_image" } };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={geist.variable}>
      <body>
        <Header lang={lang} phone={company.phone} />
        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}
