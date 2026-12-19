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
  const imageUrl = banner?.imagenDesktop?.asset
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

        <h1 className="max-w-5xl text-3xl font-extrabold leading-tight tracking-tight text-brand-ink sm:text-5xl md:text-6xl">
          {banner?.titulo ? (
            banner.titulo
          ) : (
            <>
              <span className="gold-gradient-text">Shopping Terrazas</span>, el nuevo centro comercial de la zona sur de Santiago del Estero, nace como un espacio de encuentro, consumo y entretenimiento.
            </>
          )}
        </h1>

        <p className="mt-6 max-w-3xl text-base font-normal leading-relaxed text-brand-ink-muted sm:text-xl">
          {banner?.subtitulo ? (
            banner.subtitulo
          ) : (
            <>
              Con <strong className="font-bold text-brand-ink">22.000 m²</strong>, una ubicación estratégica y una propuesta comercial innovadora, ofrecemos nuevas oportunidades de expansión y posicionamiento para marcas locales y nacionales.
            </>
          )}
        </p>

        {!banner?.subtitulo && (
          <a
            href="#espacios"
            className="mt-5 inline-flex items-center justify-center rounded-full border border-brand-caramel/30 bg-brand-surface/90 px-5 py-2.5 text-sm font-semibold text-brand-caramel shadow-sm transition-all duration-200 hover:border-brand-caramel hover:bg-brand-forest hover:text-brand-cream sm:text-base"
          >
            Descubrí nuestros espacios disponibles para locales comerciales, propuestas gastronómicas e islas.
          </a>
        )}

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
