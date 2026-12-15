import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { client } from "@/sanity/lib/client";
import { infoGeneralQuery } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Términos y Condiciones | Shopping Terrazas",
  description:
    "Términos y condiciones de uso del portal oficial de Shopping Terrazas.",
};

async function getInfoGeneral() {
  try {
    const info = await client.fetch(infoGeneralQuery, {}, { cache: "no-store" });
    return info || null;
  } catch {
    return null;
  }
}

export default async function TerminosYCondicionesPage() {
  const infoGeneral = await getInfoGeneral();

  return (
    <main className="flex min-h-screen flex-col bg-brand-bg text-brand-ink selection:bg-brand-forest selection:text-brand-cream">
      <Navbar />

      <section className="mx-auto w-full max-w-4xl flex-1 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-caramel hover:underline"
          >
            ← Volver al inicio
          </Link>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-5xl">
            Términos y Condiciones
          </h1>
          <p className="mt-3 text-sm text-brand-ink-muted">
            Última actualización: Diciembre {new Date().getFullYear()} • Shopping Terrazas
          </p>
        </div>

        <div className="glass-card space-y-6 rounded-3xl border border-brand-camel/25 p-7 text-sm leading-relaxed text-brand-ink-muted sm:p-10">
          <div>
            <h2 className="text-lg font-bold text-brand-ink mb-2">
              1. Aceptación de los Términos
            </h2>
            <p>
              El acceso y uso del sitio web oficial de <strong>Shopping Terrazas</strong> implica
              la aceptación plena de los presentes Términos y Condiciones. La información
              publicada tiene carácter informativo y comercial respecto del desarrollo,
              propuestas para locatarios y oportunidades laborales del centro comercial.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand-ink mb-2">
              2. Propuestas Comerciales y Locaciones
            </h2>
            <p>
              El envío de formularios a través de la sección &quot;Traé tu Marca&quot;
              constituye una manifestación de interés preliminar y no genera obligación
              contractual ni reserva de espacios hasta la suscripción de los acuerdos
              comerciales correspondientes con la administración del shopping.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand-ink mb-2">
              3. Bolsa de Empleo y Postulaciones
            </h2>
            <p>
              Las postulaciones laborales se canalizan a través del portal oficial integrado
              de HiringRoom y los canales autorizados de Recursos Humanos. Los datos
              ingresados serán utilizados exclusivamente para procesos de selección y búsqueda
              de personal.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand-ink mb-2">
              4. Propiedad Intelectual
            </h2>
            <p>
              Las marcas, logotipos, renders arquitectónicos, diseños y contenidos visuales
              exhibidos en este sitio pertenecen a Shopping Terrazas y están protegidos por
              la normativa vigente sobre propiedad intelectual.
            </p>
          </div>
        </div>
      </section>

      <Footer infoGeneral={infoGeneral} />
    </main>
  );
}
