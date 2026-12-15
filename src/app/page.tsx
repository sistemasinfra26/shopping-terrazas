import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BrandsSection } from "@/components/BrandsSection";
import { ComingSoon } from "@/components/ComingSoon";
import { CareersSection } from "@/components/CareersSection";
import { Footer } from "@/components/Footer";
import { client } from "@/sanity/lib/client";
import {
  bannersQuery,
  infoGeneralQuery,
  trabajaConNosotrosQuery,
  traeTuMarcaQuery,
} from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

async function getBanner() {
  try {
    const banners = await client.fetch(bannersQuery, {}, { cache: "no-store" });
    return Array.isArray(banners) && banners.length > 0 ? banners[0] : null;
  } catch (error) {
    console.warn("No se pudieron cargar banners desde Sanity, usando fallback local:", error);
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

async function getTrabajaConNosotros() {
  try {
    const data = await client.fetch(trabajaConNosotrosQuery, {}, { cache: "no-store" });
    return data || null;
  } catch (error) {
    console.warn("No se pudo cargar trabajaConNosotros desde Sanity, usando fallback local:", error);
    return null;
  }
}

async function getTraeTuMarca() {
  try {
    const data = await client.fetch(traeTuMarcaQuery, {}, { cache: "no-store" });
    return data || null;
  } catch (error) {
    console.warn("No se pudo cargar traeTuMarca desde Sanity, usando fallback local:", error);
    return null;
  }
}

export default async function Home() {
  const [banner, infoGeneral, trabajaConNosotros, traeTuMarca] = await Promise.all([
    getBanner(),
    getInfoGeneral(),
    getTrabajaConNosotros(),
    getTraeTuMarca(),
  ]);

  return (
    <main className="flex min-h-screen flex-col bg-brand-bg text-brand-ink selection:bg-brand-forest selection:text-brand-cream">
      <Navbar />
      <Hero banner={banner} />
      <BrandsSection data={traeTuMarca} />
      <ComingSoon />
      <CareersSection data={trabajaConNosotros} />
      <Footer infoGeneral={infoGeneral} />
    </main>
  );
}
