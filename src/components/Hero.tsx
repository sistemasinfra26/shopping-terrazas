import Image from "next/image";
import { urlForImage } from "@/sanity/lib/image";

export interface HeroProps {
  banner?: {
    titulo?: string;
    subtitulo?: string;
    etiqueta?: string;
    imagenDesktop?: any;
    textoBoton?: string;
    enlace?: string;
  } | null;
}

export function Hero({ banner }: HeroProps = {}) {
  const imageUrl = banner?.imagenDesktop
    ? urlForImage(banner.imagenDesktop).url()
    : "/hero-shopping-terrazas.webp";

  return (
    <section
      id="inicio"
      className="relative flex w-full flex-col items-center overflow-hidden bg-brand-bg pb-12"
    >
      <div className="relative h-[64vh] min-h-[360px] max-h-[940px] w-full overflow-hidden bg-brand-forest sm:h-[75vh] lg:h-[85vh]">
        <Image
          src={imageUrl}
          alt={banner?.titulo || "Fachada principal y terrazas al aire libre de Shopping Terrazas"}
          fill
          priority
          unoptimized={imageUrl.startsWith("/")}
          sizes="100vw"
          className="object-cover object-center sm:object-[center_35%]"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-brand-bg/35 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-brand-bg via-brand-bg/70 to-transparent sm:h-64" />
      </div>

      <div className="relative z-10 mx-auto mt-6 flex w-full max-w-5xl flex-col items-center px-4 text-center sm:mt-10 sm:px-6 lg:mt-14 lg:px-8">
        {banner?.etiqueta && (
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-caramel/35 bg-brand-surface px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-caramel shadow-sm">
            {banner.etiqueta}
          </div>
        )}

        <h1 className="max-w-5xl text-4xl font-extrabold leading-tight tracking-tight text-brand-ink sm:text-6xl md:text-7xl">
          {banner?.titulo ? (
            banner.titulo
          ) : (
            <>
              El escenario ideal para expandir y{" "}
              <span className="gold-gradient-text">hacer brillar tu marca</span>
            </>
          )}
        </h1>

        <p className="mt-6 max-w-3xl text-base font-normal leading-relaxed text-brand-ink-muted sm:text-xl">
          {banner?.subtitulo ? (
            banner.subtitulo
          ) : (
            <>
              Súmate al nuevo centro comercial de vanguardia en la zona sur de la ciudad. Más de{" "}
              <strong className="font-bold text-brand-ink">32.000 m²</strong> diseñados para captar un flujo
              proyectado de <strong className="font-bold text-brand-caramel">+250.000 visitantes mensuales</strong>{" "}
              con alto poder adquisitivo. Espacios disponibles para locales, gastronomía e islas comerciales.
            </>
          )}
        </p>

        {banner?.enlace && banner?.textoBoton && (
          <a
            href={banner.enlace}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-brand-forest px-8 py-3.5 text-sm font-bold text-brand-cream shadow-lg shadow-brand-forest/20 transition-all duration-200 hover:bg-brand-caramel active:scale-95"
          >
            <span>{banner.textoBoton}</span>
          </a>
        )}
      </div>
    </section>
  );
}
