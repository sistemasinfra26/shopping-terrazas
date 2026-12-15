import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { client } from "@/sanity/lib/client";
import { infoGeneralQuery } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Políticas de Privacidad | Shopping Terrazas",
  description:
    "Políticas de privacidad y protección de datos personales de Shopping Terrazas.",
};

async function getInfoGeneral() {
  try {
    const info = await client.fetch(infoGeneralQuery, {}, { cache: "no-store" });
    return info || null;
  } catch {
    return null;
  }
}

export default async function PoliticasDePrivacidadPage() {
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
            Políticas de Privacidad
          </h1>
          <p className="mt-3 text-sm text-brand-ink-muted">
            Última actualización: Diciembre {new Date().getFullYear()} • Shopping Terrazas
          </p>
        </div>

        <div className="glass-card space-y-6 rounded-3xl border border-brand-camel/25 p-7 text-sm leading-relaxed text-brand-ink-muted sm:p-10">
          <div>
            <h2 className="text-lg font-bold text-brand-ink mb-2">
              1. Tratamiento de Datos Personales
            </h2>
            <p>
              En <strong>Shopping Terrazas</strong> protegemos la confidencialidad de los
              datos suministrados por postulantes, marcas interesadas y suscriptores,
              conforme a la Ley N.º 25.326 de Protección de Datos Personales de la
              República Argentina.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand-ink mb-2">
              2. Finalidad de la Información Recolectada
            </h2>
            <p>
              Los datos enviados mediante el formulario comercial se utilizan únicamente para
              evaluar propuestas de locación y coordinar reuniones con Gerencia Comercial.
              Los datos de postulaciones laborales se destinan exclusivamente a procesos de
              selección de talento.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand-ink mb-2">
              3. Confidencialidad y Terceros
            </h2>
            <p>
              No comercializamos, cedemos ni transferimos tus datos personales o comerciales
              a terceros ajenos a la operación y desarrollo del centro comercial, salvo
              obligación legal o requerimiento de autoridad competente.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand-ink mb-2">
              4. Derechos de Acceso y Rectificación
            </h2>
            <p>
              Podés solicitar la actualización, rectificación o eliminación de tus datos en
              cualquier momento escribiendo a{" "}
              <a
                href={`mailto:${infoGeneral?.emailContacto || "rrhh@shoppingterrazas.com"}`}
                className="font-bold text-brand-caramel hover:underline"
              >
                {infoGeneral?.emailContacto || "rrhh@shoppingterrazas.com"}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer infoGeneral={infoGeneral} />
    </main>
  );
}
