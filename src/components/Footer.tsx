"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Instagram, CheckCircle2 } from "./Icons";

export interface FooterProps {
  infoGeneral?: {
    nombre?: string;
    direccion?: string;
    telefono?: string;
    whatsapp?: string;
    emailContacto?: string;
    emailComercial?: string;
    instagramUrl?: string;
    facebookUrl?: string;
    linkedinUrl?: string;
  } | null;
}

export function Footer({ infoGeneral }: FooterProps = {}) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
      }, 3000);
    }
  };

  return (
    <footer className="bg-brand-footer border-t border-brand-camel/30 relative pt-16 pb-12 overflow-hidden text-brand-cream">
      {/* Línea superior decorativa en Pantone 136 U & Sandstone */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-brand-gold/65 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-brand-nude/15">
          {/* Brand Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-3 mb-4 group transition-opacity hover:opacity-90"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-forest-deep p-1 border border-brand-gold/45 shadow-lg shadow-black/20">
                  <Image
                    src="/logo.png"
                    alt="Shopping Terrazas"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain filter drop-shadow"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-brand-cream tracking-tight group-hover:text-brand-gold transition-colors">
                    Shopping Terrazas
                  </h3>
                  <span className="text-[11px] uppercase tracking-widest text-brand-gold font-semibold">
                    Portal Oficial • Próximamente
                  </span>
                </div>
              </Link>

              <p className="text-xs sm:text-sm text-brand-nude/85 leading-relaxed max-w-sm">
                El nuevo centro comercial de vanguardia en Santiago del Estero. Más de
                32.000 m² diseñados con arquitectura al aire libre, terrazas
                gastronómicas y una experiencia única.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={infoGeneral?.instagramUrl || "https://www.instagram.com/shoppingterrazas/"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-brand-forest-deep border border-brand-nude/20 flex items-center justify-center text-brand-nude hover:text-brand-gold hover:border-brand-gold/50 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={infoGeneral?.linkedinUrl || "https://www.linkedin.com/company/shopping-terrazas/"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-brand-forest-deep border border-brand-nude/20 flex items-center justify-center text-brand-nude hover:text-brand-gold hover:border-brand-gold/50 transition-colors font-bold text-xs"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a
                href={`mailto:${infoGeneral?.emailContacto || "rrhh@shoppingterrazas.com"}`}
                title={infoGeneral?.emailContacto || "rrhh@shoppingterrazas.com"}
                className="w-9 h-9 rounded-xl bg-brand-forest-deep border border-brand-nude/20 flex items-center justify-center text-brand-nude hover:text-brand-gold hover:border-brand-gold/50 transition-colors"
                aria-label="Email de Contacto"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold mb-4">
              Navegación
            </h4>
            <ul className="flex flex-col gap-3 text-xs sm:text-sm text-brand-nude/85">
              <li>
                <Link href="/" className="hover:text-brand-cream transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/trabaja-con-nosotros"
                  className="text-brand-nude hover:text-brand-gold transition-colors flex items-center gap-1.5"
                >
                  <span>Trabajá con Nosotros</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-gold/15 text-brand-gold border border-brand-gold/35 font-semibold">
                    HiringRoom
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/trae-tu-marca"
                  className="hover:text-brand-cream transition-colors"
                >
                  Traé tu Marca (Comercial)
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold mb-2">
              Novedades &amp; Avances de Obra
            </h4>
            <p className="text-xs text-brand-nude/85 mb-4 leading-relaxed">
              Suscribite para recibir noticias del lanzamiento, avances del
              proyecto y aperturas comerciales exclusivas.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-brand-forest-deep border border-brand-olive/50 text-brand-cream text-xs">
                <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                <span>¡Gracias por suscribirte a nuestras novedades!</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="tu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-brand-forest-deep border border-brand-nude/20 rounded-xl px-3.5 py-2 text-xs text-brand-cream placeholder-brand-nude/50 focus:outline-none focus:border-brand-gold transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-forest font-bold text-xs hover:from-brand-gold-hover hover:to-brand-gold transition-all cursor-pointer shadow-md"
                  >
                    Suscribirme
                  </button>
                </div>
                <span className="text-[10px] text-brand-nude/60">
                  Sin spam. Podés darte de baja en cualquier momento.
                </span>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-nude/65">
          <p>
            © {new Date().getFullYear()} Shopping Terrazas. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6 text-[11px]">
            <Link
              href="/terminos-y-condiciones"
              className="hover:text-brand-gold transition-colors"
            >
              Términos y Condiciones
            </Link>
            <Link
              href="/politicas-de-privacidad"
              className="hover:text-brand-gold transition-colors"
            >
              Políticas de Privacidad
            </Link>
            <span className="text-brand-sandstone">v0.2.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
