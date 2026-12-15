"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Briefcase,
  ArrowUpRight,
  Users,
  X,
  ChevronDown,
  Sparkles,
  Building2,
  CheckCircle2,
  ShieldCheck,
} from "./Icons";

export interface VacanteDestacada {
  _key?: string;
  puesto: string;
  area?: string;
  modalidad?: string;
  descripcion?: string;
  linkPostulacion?: string;
}

export interface BeneficioColaborador {
  _key?: string;
  titulo: string;
  descripcion: string;
}

export interface PasoProcesoSeleccion {
  _key?: string;
  titulo: string;
  descripcion: string;
}

export interface TrabajaConNosotrosData {
  badge?: string;
  titulo?: string;
  subtitulo?: string;
  textoOportunidades?: string;
  descripcionOportunidades?: string;
  hiringRoomUrl?: string;
  mostrarIframe?: boolean;
  emailRrhh?: string;
  textoBaseGeneral?: string;
  descripcionBaseGeneral?: string;
  enlaceBaseGeneral?: string;
  tituloProcesoSeleccion?: string;
  pasosProcesoSeleccion?: PasoProcesoSeleccion[];
  beneficios?: BeneficioColaborador[];
  vacantesDestacadas?: VacanteDestacada[];
}

export interface CareersSectionProps {
  data?: TrabajaConNosotrosData | null;
}

const DEFAULT_PASOS_PROCESO: PasoProcesoSeleccion[] = [
  {
    titulo: "Postulación",
    descripcion: "elegí una vacante o dejá tu CV en nuestro portal.",
  },
  {
    titulo: "Evaluación",
    descripcion: "revisamos tu perfil y su ajuste a cada búsqueda.",
  },
  {
    titulo: "Contacto",
    descripcion:
      "si tu perfil avanza, nos comunicamos con vos para coordinar las entrevistas.",
  },
];

const DEFAULT_BENEFICIOS: BeneficioColaborador[] = [
  {
    titulo: "Desarrollo Continuo",
    descripcion:
      "Capacitación permanente y planes de crecimiento en un centro comercial en plena expansión.",
  },
  {
    titulo: "Entorno de Vanguardia",
    descripcion:
      "Instalaciones modernas, terrazas abiertas, áreas de descanso y tecnología de última generación.",
  },
  {
    titulo: "Beneficios Exclusivos",
    descripcion:
      "Descuentos corporativos en locales comerciales, gastronomía gourmet y servicios del shopping.",
  },
  {
    titulo: "Estabilidad & Respaldo",
    descripcion:
      "Excelente clima laboral, políticas de inclusión y solidez institucional para tu futuro.",
  },
];

export function CareersSection({ data }: CareersSectionProps = {}) {
  const hiringRoomPortalUrl =
    data?.enlaceBaseGeneral ||
    process.env.NEXT_PUBLIC_HIRINGROOM_URL ||
    "https://terrazas.hiringroom.com/jobs";

  const hiringRoomIframeUrl =
    data?.hiringRoomUrl ||
    process.env.NEXT_PUBLIC_HIRINGROOM_IFRAME_URL ||
    "https://hiringroom.com/api/vacancies/get_vacancy_list_frame/terrazas";

  const mostrarIframe = data?.mostrarIframe ?? true;
  const badgeText =
    data?.badge || "OPORTUNIDADES LABORALES • BOLSA DE EMPLEO OFICIAL";
  const tituloText = data?.titulo || "Trabajá con Nosotros";
  const subtituloText =
    data?.subtitulo ||
    "Estamos formando el equipo de Shopping Terrazas que acompañará la apertura de un nuevo punto de encuentro para Santiago del Estero. Te invitamos a conocer nuestras oportunidades laborales.";
  const textoOportunidades =
    data?.textoOportunidades || "Oportunidades laborales";
  const descripcionOportunidades =
    data?.descripcionOportunidades ||
    "Conocé el listado de vacantes disponibles en Shopping Terrazas y postulate a través de nuestro portal.";
  const textoBase =
    data?.textoBaseGeneral || "Sumate a nuestra base de talentos";
  const descripcionBase =
    data?.descripcionBaseGeneral ||
    "¿Ninguna vacante se ajusta a tu perfil hoy? Cargá tu CV y quedá en nuestra base para futuras búsquedas.";
  const emailRrhh = data?.emailRrhh || "rrhh@shoppingterrazas.com";

  const tituloProceso =
    data?.tituloProcesoSeleccion || "Cómo inicia nuestro proceso de selección";
  const pasosProceso =
    data?.pasosProcesoSeleccion && data.pasosProcesoSeleccion.length > 0
      ? data.pasosProcesoSeleccion
      : DEFAULT_PASOS_PROCESO;

  const beneficiosList =
    data?.beneficios && data.beneficios.length > 0
      ? data.beneficios
      : DEFAULT_BENEFICIOS;
  const vacantesList = data?.vacantesDestacadas || [];

  const [isIframeOpen, setIsIframeOpen] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeHeight, setIframeHeight] = useState<string>("750px");
  const iframeContainerRef = useRef<HTMLDivElement>(null);

  // Escuchar mensajes de HiringRoom para autoajustar la altura del iframe en tiempo real
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.height) {
        const newHeight = `${e.data.height}px`;
        setIframeHeight(newHeight);
        const iframeElement = document.getElementById(
          "hiringroom-iframe-id"
        ) as HTMLIFrameElement | null;
        if (iframeElement) {
          iframeElement.height = newHeight;
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const handleToggleIframe = () => {
    if (!isIframeOpen) {
      setIsIframeOpen(true);
      setTimeout(() => {
        iframeContainerRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } else {
      setIsIframeOpen(false);
    }
  };

  return (
    <section
      id="trabaja-con-nosotros"
      className="relative w-full overflow-hidden bg-brand-bg py-20 lg:py-28"
    >
      {/* Luces Ambientales Pantone (Sandstone & 136 U) */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand-sandstone/20 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 -z-10 h-[400px] w-[400px] rounded-full bg-brand-gold/15 blur-[140px]" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* 1. ENCABEZADO SUPERIOR EDITORIAL */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge Oficial */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-brand-caramel/30 bg-brand-surface px-4 py-1.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-caramel opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-caramel" />
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-caramel">
              {badgeText}
            </span>
          </div>

          {/* Título Principal */}
          <h2 className="text-3xl font-extrabold tracking-tight text-brand-ink sm:text-5xl md:text-6xl">
            {tituloText.includes(" ") ? (
              <>
                {tituloText.split(" ").slice(0, -1).join(" ")}{" "}
                <span className="gold-gradient-text">
                  {tituloText.split(" ").slice(-1).join("")}
                </span>
              </>
            ) : (
              <span className="gold-gradient-text">{tituloText}</span>
            )}
          </h2>

          {/* Subtítulo Descriptivo */}
          <p className="mt-5 text-base leading-relaxed text-brand-ink-muted sm:text-lg">
            {subtituloText}
          </p>
        </div>

        {/* 2. VACANTES DESTACADAS URGENTES (SI MARKETING LAS DEFINIÓ EN SANITY) */}
        {vacantesList.length > 0 && (
          <div className="mt-12">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand-caramel animate-pulse" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-caramel">
                  Búsquedas Prioritarias
                </h3>
              </div>
              <span className="text-xs font-medium text-brand-ink-subtle">
                {vacantesList.length} vacante{vacantesList.length > 1 ? "s" : ""} urgente{vacantesList.length > 1 ? "s" : ""}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {vacantesList.map((vac, idx) => (
                <div
                  key={vac._key || idx}
                  className="glass-card flex flex-col justify-between rounded-2xl border border-brand-camel/25 p-5 transition-all duration-300 hover:border-brand-caramel/45 shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-base font-bold text-brand-ink">{vac.puesto}</h4>
                      {vac.area && (
                        <span className="shrink-0 rounded-md border border-brand-olive/35 bg-brand-olive/15 px-2 py-0.5 text-[10px] font-bold text-brand-forest">
                          {vac.area}
                        </span>
                      )}
                    </div>
                    {vac.modalidad && (
                      <p className="mt-1 text-xs text-brand-ink-subtle font-medium">
                        {vac.modalidad}
                      </p>
                    )}
                    {vac.descripcion && (
                      <p className="mt-2 text-xs leading-relaxed text-brand-ink-muted">
                        {vac.descripcion}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-brand-camel/20 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-brand-ink-subtle">Ref: RRHH-{idx + 101}</span>
                    <a
                      href={vac.linkPostulacion || hiringRoomPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-caramel hover:underline"
                    >
                      <span>Postular ahora</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. TARJETAS INTERACTIVAS DE ACCESO (VISTA PREVIA ELEGANTE) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* OPCIÓN A: Oportunidades laborales */}
          <div className="glass-card group flex flex-col justify-between rounded-2xl border border-brand-camel/25 p-7 transition-all duration-300 hover:border-brand-caramel/50 hover:shadow-xl hover:shadow-brand-camel/15">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-forest text-brand-gold transition-transform group-hover:scale-105 shadow-sm">
                  <Briefcase className="h-6 w-6 text-brand-gold" />
                </div>
                <span className="rounded-full border border-brand-caramel/30 bg-brand-caramel/10 px-3 py-1 text-[11px] font-bold text-brand-caramel">
                  Vacantes Activas
                </span>
              </div>

              <h3 className="text-xl font-bold text-brand-ink transition-colors group-hover:text-brand-caramel">
                {textoOportunidades}
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-brand-ink-muted">
                {descripcionOportunidades}
              </p>
            </div>

            <div className="mt-6 border-t border-brand-camel/20 pt-4">
              {mostrarIframe ? (
                <button
                  type="button"
                  onClick={handleToggleIframe}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-dark py-3 text-xs sm:text-sm font-bold text-brand-forest shadow-md shadow-brand-camel/20 transition-all duration-200 hover:from-brand-gold-hover hover:to-brand-gold hover:shadow-lg hover:shadow-brand-camel/30 active:scale-95 cursor-pointer"
                >
                  <span>
                    {isIframeOpen
                      ? "Ocultar Portal de Búsquedas"
                      : "Ver Búsquedas Activas"}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-brand-forest transition-transform duration-300 ${
                      isIframeOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              ) : (
                <a
                  href={hiringRoomPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-dark py-3 text-xs sm:text-sm font-bold text-brand-forest shadow-md shadow-brand-camel/20 transition-all duration-200 hover:from-brand-gold-hover hover:to-brand-gold hover:shadow-lg hover:shadow-brand-camel/30 active:scale-95"
                >
                  <span>Ver Búsquedas en HiringRoom</span>
                  <ArrowUpRight className="h-4 w-4 text-brand-forest" />
                </a>
              )}
            </div>
          </div>

          {/* OPCIÓN B: Sumate a nuestra base de talentos */}
          <div className="glass-card group flex flex-col justify-between rounded-2xl border border-brand-camel/25 p-7 transition-all duration-300 hover:border-brand-forest/45 hover:shadow-xl hover:shadow-brand-forest/10">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-caramel text-brand-cream transition-transform group-hover:scale-105 shadow-sm">
                  <Users className="h-6 w-6 text-brand-cream" />
                </div>
                <span className="rounded-full border border-brand-olive/35 bg-brand-olive/15 px-3 py-1 text-[11px] font-bold text-brand-forest">
                  Postulación Espontánea
                </span>
              </div>

              <h3 className="text-xl font-bold text-brand-ink transition-colors group-hover:text-brand-caramel">
                {textoBase}
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-brand-ink-muted">
                {descripcionBase}
              </p>
            </div>

            <div className="mt-6 border-t border-brand-camel/20 pt-4">
              <a
                href={hiringRoomPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-brand-forest bg-brand-forest py-3 text-xs sm:text-sm font-bold text-brand-cream transition-all duration-200 hover:bg-brand-caramel hover:border-brand-caramel hover:shadow-lg hover:shadow-brand-caramel/25 active:scale-95"
              >
                <span>Cargar Currículum en HiringRoom</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* 4. CONTENEDOR ENMARCADO DEL IFRAME DE HIRINGROOM (ANCHO CONTROLADO max-w-5xl) */}
        {mostrarIframe && isIframeOpen && (
          <div
            ref={iframeContainerRef}
            className="mt-12 overflow-hidden rounded-2xl border border-brand-camel/35 bg-brand-forest-deep shadow-2xl shadow-brand-forest/30 scroll-mt-28 animate-in fade-in slide-in-from-top-6 duration-500"
          >
            {/* Barra superior minimalista */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-nude/15 bg-brand-forest px-5 py-3.5 backdrop-blur-md">
              <div className="flex items-center gap-2.5 text-xs text-brand-nude">
                <span className="h-2 w-2 rounded-full bg-brand-gold animate-pulse" />
                <span className="font-semibold text-brand-cream">
                  Portal oficial en tiempo real
                </span>
                <span className="text-brand-camel hidden sm:inline">•</span>
                <span className="text-brand-nude/75 text-[11px] hidden sm:inline">
                  Shopping Terrazas &amp; HiringRoom
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={hiringRoomPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-nude/20 bg-brand-forest-deep px-3 py-1.5 text-xs font-semibold text-brand-nude transition-colors hover:border-brand-gold/50 hover:bg-brand-gold hover:text-brand-forest"
                >
                  <span>Abrir en nueva pestaña</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setIsIframeOpen(false)}
                  className="inline-flex items-center gap-1 rounded-lg border border-brand-nude/20 bg-brand-forest-deep px-3 py-1.5 text-xs font-semibold text-brand-nude transition-colors hover:bg-brand-olive/40 hover:text-brand-cream cursor-pointer"
                  title="Cerrar vista del portal"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Cerrar</span>
                </button>
              </div>
            </div>

            {/* Iframe con auto-ajuste dinámico de altura y loader */}
            <div
              className="relative w-full bg-white transition-[height] duration-300"
              style={{ minHeight: "650px", height: iframeHeight }}
            >
              {!iframeLoaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-brand-forest-deep text-center">
                  <div className="h-10 w-10 animate-spin rounded-full border-2 border-brand-gold border-t-transparent" />
                  <p className="text-sm font-medium text-brand-cream">
                    Cargando búsquedas de empleo...
                  </p>
                  <p className="text-xs text-brand-nude/75 font-mono">
                    Conectando con HiringRoom
                  </p>
                </div>
              )}

              <iframe
                id="hiringroom-iframe-id"
                src={hiringRoomIframeUrl}
                title="Bolsa de Empleo Shopping Terrazas - HiringRoom"
                width="100%"
                style={{
                  height: iframeHeight,
                  minHeight: "650px",
                  overflowY: "auto",
                }}
                onLoad={() => setIframeLoaded(true)}
                className="w-full border-0 bg-white"
                allow="camera; microphone; clipboard-write; encrypted-media"
              />
            </div>
          </div>
        )}

        {/* 5. CÓMO INICIA NUESTRO PROCESO DE SELECCIÓN (Seccionamiento Forest Night) */}
        {pasosProceso.length > 0 && (
          <div className="mt-16 rounded-3xl border border-brand-camel/40 bg-brand-forest p-7 sm:p-10 shadow-2xl text-brand-cream">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block rounded-full border border-brand-gold/35 bg-brand-gold/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-brand-gold mb-3">
                Proceso de Selección
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-cream tracking-tight">
                {tituloProceso}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {pasosProceso.map((paso, idx) => (
                <div
                  key={paso._key || idx}
                  className="relative flex flex-col rounded-2xl border border-brand-nude/15 bg-brand-forest-deep/75 p-6 transition-all duration-300 hover:border-brand-gold/50"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gold to-brand-gold-dark text-sm font-extrabold text-brand-forest shadow-md shadow-brand-gold/20">
                      {idx + 1}
                    </span>
                    <h4 className="text-base font-bold text-brand-cream">
                      {paso.titulo}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-brand-nude/90">
                    {paso.descripcion}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contacto RRHH directo */}
        <div className="mt-10 text-center">
          <p className="text-xs font-medium text-brand-ink-muted">
            ¿Tenés dudas sobre el proceso de selección? Escribinos a{" "}
            <a
              href={`mailto:${emailRrhh}`}
              className="text-brand-caramel hover:underline font-bold"
            >
              {emailRrhh}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
