"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight, Briefcase } from "./Icons";

interface NavbarProps {
  onOpenMapModal?: () => void;
  onOpenHoursModal?: () => void;
}

export function Navbar({ onOpenMapModal, onOpenHoursModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Inicio", href: "/" },
    { label: "Traé tu Marca", href: "/#trae-tu-marca" },
    {
      label: "Trabajá con Nosotros",
      href: "/#trabaja-con-nosotros",
      highlight: true,
    },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-brand-bg/92 backdrop-blur-xl border-b border-brand-camel/25 shadow-lg shadow-brand-forest/10 py-3"
          : "bg-brand-bg/80 backdrop-blur-md border-b border-brand-camel/15 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo e Identidad de Marca */}
          <a
            href="/"
            className="flex items-center gap-3 group transition-transform duration-200 active:scale-95"
          >
            <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-brand-forest p-1 border border-brand-gold/60 group-hover:border-brand-caramel transition-colors shadow-md shadow-brand-forest/15">
              <Image
                src="/logo.png"
                alt="Shopping Terrazas Isotipo"
                width={44}
                height={44}
                className="w-full h-full object-contain filter drop-shadow"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-brand-ink group-hover:text-brand-caramel transition-colors flex items-center gap-1.5">
                Shopping Terrazas
                <span className="w-1.5 h-1.5 rounded-full bg-brand-caramel inline-block animate-pulse" />
              </span>
              <span className="text-[10px] uppercase tracking-widest text-brand-ink-subtle font-semibold">
                Portal Oficial • Próximamente
              </span>
            </div>
          </a>

          {/* Enlaces de Navegación */}
          <nav className="hidden md:flex items-center gap-1.5 bg-brand-surface/85 p-1.5 rounded-full border border-brand-camel/25 backdrop-blur-md shadow-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-xs xl:text-sm font-medium transition-all duration-200 ${
                  link.highlight
                    ? "bg-brand-forest text-brand-cream border border-brand-forest hover:bg-brand-caramel hover:border-brand-caramel font-semibold shadow-sm"
                    : "text-brand-ink hover:text-brand-caramel hover:bg-brand-camel/10"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Botón de Acción Principal (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/#trabaja-con-nosotros"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-dark hover:from-brand-gold-hover hover:to-brand-gold text-brand-forest font-bold text-xs lg:text-sm tracking-wide shadow-md shadow-brand-camel/20 hover:shadow-brand-camel/35 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <Briefcase className="w-4 h-4 text-brand-forest" />
              <span>Oportunidades Laborales</span>
            </a>
          </div>

          {/* Botón de Menú Móvil (Hamburguesa) */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="/#trabaja-con-nosotros"
              className="p-2 rounded-xl bg-brand-forest text-brand-gold border border-brand-forest"
              aria-label="Ver oportunidades laborales"
            >
              <Briefcase className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-brand-surface text-brand-ink border border-brand-camel/25 hover:bg-brand-elevated transition-colors cursor-pointer"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Desplegable Móvil */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-brand-surface/98 backdrop-blur-2xl border-b border-brand-camel/25 px-6 py-6 shadow-2xl transition-all animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between py-3 px-3.5 rounded-xl text-sm font-medium transition-colors ${
                  link.highlight
                    ? "bg-brand-forest text-brand-cream font-semibold"
                    : "text-brand-ink hover:text-brand-caramel hover:bg-brand-camel/10"
                }`}
              >
                <span className="flex items-center gap-2">
                  {link.highlight && (
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                  )}
                  {link.label}
                </span>
                <ArrowUpRight className="w-4 h-4 text-brand-camel" />
              </a>
            ))}

            <div className="pt-2 flex flex-col gap-2 border-t border-brand-camel/20 mt-1">
              <a
                href="/#trabaja-con-nosotros"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-forest font-bold text-sm shadow-md shadow-brand-camel/25"
              >
                <Briefcase className="w-4 h-4" />
                <span>Ver Búsquedas en HiringRoom</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
