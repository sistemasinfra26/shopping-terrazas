"use client";

import React, { useState } from "react";
import Image from "next/image";
import { urlForImage } from "@/sanity/lib/image";
import {
  Building2,
  Briefcase,
  TrendingUp,
  FileText,
  Download,
  Users,
  CheckCircle2,
  Send,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Phone,
  Mail,
} from "./Icons";

export interface TipologiaEspacio {
  id: string;
  titulo: string;
  metraje: string;
  destaque?: string;
  descripcion?: string;
  imagen?: any;
  caracteristicas?: string[];
}

export interface MetricaComercial {
  etiqueta: string;
  valor: string;
  descripcion?: string;
}

export interface BeneficioMarca {
  titulo: string;
  descripcion: string;
}

export interface TraeTuMarcaData {
  badge?: string;
  titulo?: string;
  subtitulo?: string;
  metricas?: MetricaComercial[];
  tipologiasEspacios?: TipologiaEspacio[];
  beneficiosMarcas?: BeneficioMarca[];
  telefonoComercial?: string;
  emailComercial?: string;
  brochurePdfUrl?: string;
  textoBotonContacto?: string;
}

export interface CommercialLeasingSectionProps {
  data?: TraeTuMarcaData | null;
}

export function CommercialLeasingSection({ data }: CommercialLeasingSectionProps = {}) {
  const badgeText = data?.badge || "Comercialización Abierta • Locales & Franquicias";
  const tituloText = data?.titulo || "Forma parte de Terrazas: Trae tu marca o franquicia";
  const subtituloText =
    data?.subtitulo ||
    "El nuevo centro comercial y gastronómico diseñado para conectar tu negocio con un público de alto poder adquisitivo. Posiciona tu marca en un entorno exclusivo con más de 450.000 visitas mensuales estimadas.";
  const telefonoComercial = data?.telefonoComercial || "+54 11 4890-2150 (Ext. 4)";
  const emailComercial = data?.emailComercial || "comercial@shoppingterrazas.com";
  const textoBotonContacto = data?.textoBotonContacto || "Postular mi Marca para este Espacio";

  const defaultMetrics: MetricaComercial[] = [
    {
      etiqueta: "Tráfico Estimado",
      valor: "+450K",
      descripcion: "Visitantes mensuales proyectados en el corredor de mayor poder de compra.",
    },
    {
      etiqueta: "Superficie Total",
      valor: "35.000 m²",
      descripcion: "Área comercial, gastronómica y de entretenimiento de primer nivel.",
    },
    {
      etiqueta: "Ocupación Actual",
      valor: "85%",
      descripcion: "De los locales ya reservados por marcas de primera línea nacional e internacional.",
    },
    {
      etiqueta: "Marketing Integral",
      valor: "360°",
      descripcion: "Campaña publicitaria multicanal de apertura y eventos de fidelización para clientes.",
    },
  ];

  const metricsList = data?.metricas && data.metricas.length > 0 ? data.metricas : defaultMetrics;

  const defaultSpacesRecord: Record<string, {
    title: string;
    size: string;
    highlight: string;
    description: string;
    image: string;
    features: string[];
  }> = {
    locales: {
      title: "Locales Comerciales & Flagships",
      size: "80 a 800 m²",
      highlight: "Doble altura vidriada y frente sobre Plaza Central",
      description:
        "Espacios diseñados con arquitectura de vanguardia, amplios frentes vidriados para máxima visibilidad de marca, tomas de aire acondicionado central y acometida eléctrica trifásica de alta potencia.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
      features: [
        "Vitrinas panorámicas de piso a techo",
        "Áreas de depósito y trastienda integradas",
        "Acceso directo a muelles de carga y montacargas",
        "Ideal para indumentaria, calzado y tiendas insignia",
      ],
    },
    gastronomia: {
      title: "Locales Gastronómicos & Terrazas",
      size: "120 a 450 m²",
      highlight: "Área abierta con vistas panorámicas y gas industrial",
      description:
        "Locales con infraestructura gastronómica completa: conductos de extracción de humos reglamentaria de cuatro vientos, gas natural de alta presión, cámaras frigoríficas y terrazas semicubiertas con pérgolas bioclimáticas.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
      features: [
        "Conducto de extracción y campanas homologadas",
        "Conexión a gas natural industrial e instalación de agua trifásica",
        "Área de mesas exteriores exclusivas con calefacción radiante",
        "Horario nocturno extendido con acceso independiente",
      ],
    },
    islas: {
      title: "Islas Comerciales & Pop-Up Kiosks",
      size: "15 a 45 m²",
      highlight: "Ubicadas en los nodos peatonales de mayor circulación",
      description:
        "Puntos comerciales estratégicos en los pasillos de circulación principal y plazas temáticas. Perfectos para conceptos de alta rotación, cosmética, perfumería, accesorios, tecnología o café express.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80",
      features: [
        "Visibilidad 360° en pasillos de alto tráfico",
        "Conexión eléctrica, red de datos e iluminación regulable",
        "Costos fijos optimizados y rápida puesta en marcha",
        "Flexibilidad de plazos para activaciones temporales o anuales",
      ],
    },
    wellness: {
      title: "Grandes Tiendas, Fitness & Servicios",
      size: "200 a 1.200 m²",
      highlight: "Grandes superficies para conceptos diferenciales",
      description:
        "Superficies amplias diseñadas para gimnasios premium, clínicas de belleza y salud estética, centros de coworking corporativo, ópticas de gran escala o salas de exposiciones tecnológicas.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80",
      features: [
        "Refuerzo estructural de losas para equipamiento pesado",
        "Vestuarios y núcleos sanitarios exclusivos",
        "Acceso directo desde el parking cubierto por ascensor",
        "Condiciones comerciales personalizadas según proyecto",
      ],
    },
  };

  // Si Sanity tiene tipologiasEspacios, mapearlas; si no, usar defaultSpacesRecord
  const spacesList = React.useMemo(() => {
    if (data?.tipologiasEspacios && data.tipologiasEspacios.length > 0) {
      const mapped: Record<string, {
        id: string;
        title: string;
        size: string;
        highlight: string;
        description: string;
        image: string;
        features: string[];
      }> = {};
      data.tipologiasEspacios.forEach((sp) => {
        const idKey = sp.id || sp.titulo.toLowerCase().replace(/\s+/g, "-");
        mapped[idKey] = {
          id: idKey,
          title: sp.titulo,
          size: sp.metraje,
          highlight: sp.destaque || "Espacio exclusivo",
          description: sp.descripcion || "",
          image: sp.imagen ? urlForImage(sp.imagen).url() : defaultSpacesRecord.locales.image,
          features: sp.caracteristicas || [],
        };
      });
      return mapped;
    }
    return defaultSpacesRecord;
  }, [data?.tipologiasEspacios]);

  const spaceKeys = Object.keys(spacesList);
  const [activeTab, setActiveTab] = useState<string>(spaceKeys[0] || "locales");

  const currentSpace = spacesList[activeTab] || spacesList[spaceKeys[0]] || defaultSpacesRecord.locales;

  const defaultBenefits: BeneficioMarca[] = [
    {
      titulo: "Infraestructura 100% Garantizada",
      descripcion:
        "Generadores propios de energía de respaldo total para todo el centro comercial, fibra óptica dedicada para sistemas POS y muelles independientes para recepción de mercadería sin colapsos.",
    },
    {
      titulo: "Seguridad & Gestión Integral",
      descripcion:
        "Equipo de seguridad privada 24 horas, más de 300 cámaras HD con analítica de flujo, brigada de primeros auxilios y gestión centralizada de residuos y reciclaje.",
    },
    {
      titulo: "Acompañamiento en Ventas",
      descripcion:
        "Inclusión de tu local en el programa de fidelidad Club Terrazas, promociones bancarias financiadas por el shopping y activaciones periódicas en fechas clave (Navidad, Día de la Madre, Hot Sale).",
    },
  ];

  const benefitsList = data?.beneficiosMarcas && data.beneficiosMarcas.length > 0 ? data.beneficiosMarcas : defaultBenefits;

  const [formData, setFormData] = useState({
    fullName: "",
    brandName: "",
    category: "moda",
    customCategory: "",
    sqm: "50-120",
    monthlyRevenue: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.brandName || !formData.email || !formData.monthlyRevenue) return;
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch("/api/comercial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          targetEmail: emailComercial,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result?.ok) {
        setSubmitError(
          result?.error ||
          "No pudimos enviar automáticamente el correo en este momento."
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Error de conexión al enviar la propuesta.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadBrochure = () => {
    if (data?.brochurePdfUrl) {
      window.open(data.brochurePdfUrl, "_blank");
      return;
    }
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert("¡Dossier Comercial de Shopping Terrazas descargado exitosamente!");
    }, 1200);
  };

  return (
    <section id="locatarios" className="py-24 bg-gradient-to-b from-[#08090a] via-[#0f1014] to-[#08090a] relative scroll-mt-20 overflow-hidden">
      {/* Luces Ambientales Corporativas en Oro (#FFB303) */}
      <div className="absolute top-10 left-1/4 w-[600px] h-[600px] bg-amber-500/10 blur-[180px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-amber-600/10 blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Top Header & Pitch */}
        <div id="proyecto" className="max-w-3xl mx-auto text-center mb-16 scroll-mt-28">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-bold tracking-wider uppercase mb-4 shadow-lg shadow-amber-500/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>{badgeText}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
            {tituloText.includes(":") ? (
              <>
                {tituloText.split(":")[0]}:{" "}
                <span className="gold-gradient-text drop-shadow-sm">
                  {tituloText.split(":")[1]}
                </span>
              </>
            ) : (
              <span className="gold-gradient-text drop-shadow-sm">{tituloText}</span>
            )}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
            {subtituloText}
          </p>
        </div>

        {/* Métricas Comerciales / Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {metricsList.map((m, idx) => {
            const icons = [Users, Building2, TrendingUp, Sparkles];
            const IconComponent = icons[idx % icons.length];
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-3xl border border-white/[0.08] hover:border-amber-500/40 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase font-bold tracking-wider text-amber-400">
                    {m.etiqueta}
                  </span>
                  <IconComponent className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white group-hover:text-amber-300 transition-colors">
                  {m.valor}
                </div>
                {m.descripcion && (
                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                    {m.descripcion}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Tipologías de Espacios Disponibles */}
        <div id="espacios" className="p-8 sm:p-10 rounded-3xl bg-[#12141a] border border-white/[0.09] shadow-2xl mb-16 scroll-mt-28">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-8 border-b border-white/[0.08] gap-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block mb-1">
                Tipologías de Locales Disponibles
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Espacios pensados para cada modelo de negocio
              </h3>
            </div>

            {/* Selector de pestañas */}
            <div className="flex flex-wrap gap-2">
              {Object.entries(spacesList).map(([key, sp]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${activeTab === key
                    ? "bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/30 scale-105"
                    : "bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 border border-white/[0.06]"
                    }`}
                >
                  {sp.title}
                </button>
              ))}
            </div>
          </div>

          {/* Detalle del Espacio Activo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-8">
            <div className="lg:col-span-6 relative h-[320px] sm:h-[400px] rounded-2xl overflow-hidden border border-white/10 group shadow-xl">
              <Image
                src={currentSpace.image}
                alt={currentSpace.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12141a] via-transparent to-black/30" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                  {currentSpace.highlight}
                </span>
                <h4 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  {currentSpace.title}
                </h4>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <h4 className="text-2xl font-bold text-white mb-3">{currentSpace.title}</h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {currentSpace.description}
                </p>
              </div>

              {currentSpace.features && currentSpace.features.length > 0 && (
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block">
                    Especificaciones Técnicas:
                  </span>
                  {currentSpace.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-4">
                <a
                  href="#formulario-locatarios"
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs sm:text-sm transition-all shadow-lg shadow-amber-500/20"
                >
                  {textoBotonContacto}
                </a>
                <button
                  onClick={handleDownloadBrochure}
                  disabled={isDownloading}
                  className="px-5 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs sm:text-sm border border-white/10 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>
                    {isDownloading
                      ? "Generando..."
                      : data?.brochurePdfUrl
                        ? "Descargar Dossier (PDF Oficial)"
                        : "Descargar Plano & Dossier"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Beneficios para Marcas */}
        <div id="ventajas" className="mb-16 scroll-mt-28">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase font-bold tracking-widest text-amber-400 block mb-2">
              Respaldado por Grupo Terrazas
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              ¿Por qué abrir tu local en Shopping Terrazas?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefitsList.map((ben, idx) => {
              const icons = [Zap, ShieldCheck, TrendingUp];
              const IconComponent = icons[idx % icons.length];
              return (
                <div
                  key={idx}
                  className="glass-card p-6 rounded-3xl border border-white/[0.08] hover:border-amber-500/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{ben.titulo}</h4>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {ben.descripcion}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Formulario de Contacto Comercial */}
        <div id="formulario-locatarios" className="relative rounded-3xl overflow-hidden bg-[#13151b] border border-amber-500/40 p-8 sm:p-12 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 blur-[140px] pointer-events-none -z-10" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Lado izquierdo: Información y líneas de contacto */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase mb-3">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Contacto Comercial Directo</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Hablemos sobre el futuro de tu negocio.
              </h3>
              <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                Completa el formulario para que nuestro equipo de desarrollo comercial coordine una reunión
                y te envíe los planos de ubicación, tarifas de alquiler y condiciones contractuales.
              </p>

              <div className="mt-8 space-y-4 text-xs text-zinc-300">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-zinc-400 block text-[11px]">Línea directa Comercial:</span>
                    <strong className="text-white text-sm">{telefonoComercial}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-zinc-400 block text-[11px]">Correo de Locaciones:</span>
                    <strong className="text-white text-sm">{emailComercial}</strong>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 rounded-2xl bg-zinc-900/80 border border-white/[0.08]">
                <p className="text-[11px] text-zinc-400">
                  <strong className="text-amber-300">Confidencialidad garantizada:</strong> Tu propuesta de marca será tratada con estricta reserva y evaluada por el Comité de Comercialización en un plazo máximo de 48 horas hábiles.
                </p>
              </div>
            </div>

            {/* Lado derecho: Formulario interactivo */}
            <div className="lg:col-span-7 bg-[#0b0c0f] border border-white/10 p-6 sm:p-8 rounded-2xl shadow-xl">
              {submitted ? (
                <div className="py-12 text-center animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2">
                    ¡Propuesta Recibida con Éxito!
                  </h4>
                  <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                    Gracias por tu interés en ser parte de <strong className="text-amber-400">{formData.brandName}</strong>.
                    Nuestro Gerente de Locaciones se contactará a <strong>{formData.email}</strong> o por WhatsApp al <strong>{formData.phone}</strong> en menos de 24 horas.
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={handleDownloadBrochure}
                      className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Descargar Dossier Comercial (PDF)</span>
                    </button>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2.5 rounded-xl bg-zinc-800 text-zinc-300 hover:text-white text-xs font-semibold cursor-pointer"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                        Nombre y Apellido *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Marcelo Rossi"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                        Nombre de la Marca o Franquicia *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Havanna / Cafe Martínez"
                        value={formData.brandName}
                        onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                        className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                        Rubro o Categoría Comercial
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                      >
                        <option value="moda">Indumentaria & Calzado</option>
                        <option value="gastronomia">Gastronomía & Cafetería</option>
                        <option value="belleza">Belleza & Cuidado Personal</option>
                        <option value="tecnologia">Tecnología & Telefonía</option>
                        <option value="hogar">Hogar, Bazar & Diseño</option>
                        <option value="servicios">Servicios & Entretenimiento</option>
                        <option value="otros">Otros</option>
                      </select>
                      {formData.category === "otros" && (
                        <input
                          type="text"
                          placeholder="Especificar rubro o actividad"
                          value={formData.customCategory}
                          onChange={(e) => setFormData({ ...formData, customCategory: e.target.value })}
                          className="mt-2 w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 transition-colors"
                        />
                      )}
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                        Superficie Requerida (m² est.)
                      </label>
                      <select
                        value={formData.sqm}
                        onChange={(e) => setFormData({ ...formData, sqm: e.target.value })}
                        className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                      >
                        <option value="15-45">Isla / Stand (6,00 m²)</option>
                        <option value="50-120">Local Mediano (50 a 120 m²)</option>
                        <option value="120-300">Local Grande / Gastronómico (120 a 300 m²)</option>
                        <option value="300+">Tienda Insignia / Flagship (300+ m²)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                      Promedio de Facturación Mensual *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: $ 15.000.000 ARS / mes"
                      value={formData.monthlyRevenue}
                      onChange={(e) => setFormData({ ...formData, monthlyRevenue: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+54 11 5555-5555"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                        Correo Corporativo *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="contacto@marca.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                      Detalles de tu propuesta o requerimientos particulares
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Cuéntanos brevemente sobre tu marca, experiencia previa, si buscas abrir franquicia o local propio, etc."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 transition-colors resize-none"
                    />
                  </div>

                  {submitError && (
                    <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 disabled:opacity-60 text-zinc-950 font-bold text-sm shadow-xl shadow-amber-500/25 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-zinc-950" />
                    <span>{isSubmitting ? "Enviando propuesta..." : "Enviar Postulación Comercial"}</span>
                  </button>

                  <p className="text-[10px] text-zinc-500 text-center">
                    Al enviar autorizas el contacto de nuestro equipo de desarrollo comercial. No compartimos tus datos con terceros.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
