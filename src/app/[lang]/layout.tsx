import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { company } from "@/data/company";
import RevealRoot from "@/components/Reveal";
import { isLocale, locales } from "@/lib/i18n";

// One family for display and text: Geist (variable). Carries Romanian and Russian glyphs.
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return lang === "ru"
    ? {
        icons: { icon: "/icon.svg" },
        title: "Komfovent Молдова — системы вентиляции с рекуперацией",
        description: "Официальный дистрибьютор Komfovent в Молдове: проектирование, изготовление, монтаж и импорт систем вентиляции Domekt и Verso Standard.",
      }
    : {
        icons: { icon: "/icon.svg" },
        title: "Komfovent Moldova — sisteme de ventilație cu recuperare",
        description: "Distribuitor oficial Komfovent în Moldova: proiectare, confecție, montaj și import de sisteme de ventilație Domekt și Verso Standard.",
      };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={geist.variable}>
      <body>
        {/* without JS nothing would ever get .is-in: show everything */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] .ln>span,[data-reveal] img{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <Header lang={lang} phone={company.phone} />
        {children}
        <Footer lang={lang} />
        <RevealRoot />
      </body>
    </html>
  );
}
