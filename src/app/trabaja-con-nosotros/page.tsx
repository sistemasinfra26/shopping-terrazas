import { Navbar } from "@/components/Navbar";
import { CareersSection } from "@/components/CareersSection";
import { Footer } from "@/components/Footer";
import { client } from "@/sanity/lib/client";
import { trabajaConNosotrosQuery, infoGeneralQuery } from "@/sanity/lib/queries";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trabajá con Nosotros | Shopping Terrazas",
  description:
    "Oportunidades laborales y bolsa de empleo oficial de Shopping Terrazas.",
};

async function getTrabajaConNosotros() {
  try {
    const data = await client.fetch(trabajaConNosotrosQuery, {}, { cache: "no-store" });
    return data || null;
  } catch (error) {
    console.warn("No se pudo cargar trabajaConNosotros desde Sanity, usando fallback local:", error);
    return null;
  }
}

async function getInfoGeneral() {
  try {
    const info = await client.fetch(infoGeneralQuery, {}, { cache: "no-store" });
    return info || null;
  } catch (error) {
    console.warn("No se pudo cargar infoGeneral desde Sanity, usando fallback local:", error);
    return null;
  }
}

export default async function TrabajaConNosotrosPage() {
  const [trabajaConNosotros, infoGeneral] = await Promise.all([
    getTrabajaConNosotros(),
    getInfoGeneral(),
  ]);

  return (
    <main className="flex min-h-screen flex-col bg-brand-bg text-brand-ink selection:bg-brand-forest selection:text-brand-cream">
      <Navbar />
      <CareersSection data={trabajaConNosotros} />
      <Footer infoGeneral={infoGeneral} />
    </main>
  );
}
