import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import Equipment from "@/components/Equipment";
import Hero from "@/components/Hero";
import Marks from "@/components/Marks";
import Services from "@/components/Services";
import Solutions from "@/components/Solutions";
import { isLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main>
      <Hero lang={lang} />
      <Marks lang={lang} />
      <Services lang={lang} />
      <Equipment lang={lang} />
      <Solutions lang={lang} />
      <Cta lang={lang} />
    </main>
  );
}
