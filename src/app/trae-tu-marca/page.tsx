import { Navbar } from "@/components/Navbar";
import { BrandsSection } from "@/components/BrandsSection";
import { Footer } from "@/components/Footer";
import { client } from "@/sanity/lib/client";
import { traeTuMarcaQuery, infoGeneralQuery } from "@/sanity/lib/queries";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Traé tu Marca | Shopping Terrazas",
  description:
    "Forma parte de Shopping Terrazas. Locales comerciales, gastronomía e islas disponibles en el nuevo centro comercial de vanguardia.",
};

async function getTraeTuMarca() {
  try {
    const data = await client.fetch(traeTuMarcaQuery, {}, { cache: "no-store" });
    return data || null;
  } catch (error) {
    console.warn("No se pudo cargar traeTuMarca desde Sanity, usando fallback local:", error);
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

export default async function TraeTuMarcaPage() {
  const [traeTuMarca, infoGeneral] = await Promise.all([
    getTraeTuMarca(),
    getInfoGeneral(),
  ]);

  return (
    <main className="flex min-h-screen flex-col bg-brand-bg text-brand-ink selection:bg-brand-forest selection:text-brand-cream">
      <Navbar />
      <BrandsSection data={traeTuMarca} />
      <Footer infoGeneral={infoGeneral} />
    </main>
  );
}
