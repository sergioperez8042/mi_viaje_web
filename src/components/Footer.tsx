"use client";

import Image from "next/image";
import { Instagram, Twitter, Facebook } from "lucide-react";

const empresaLinks = ["Sobre Nosotros", "Carreras", "Blog", "Contacto"];
const legalLinks = ["Términos de Servicio", "Política de Privacidad", "Cookies"];
const soporteLinks = ["Centro de Ayuda", "Seguridad", "FAQ"];

export default function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-10 lg:px-6 py-10 sm:py-14 md:py-16">
        {/* Top: Brand + Links */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 mb-10 sm:mb-14">
          {/* Brand column */}
          <div className="lg:max-w-[280px]">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-[40px] h-[40px] rounded-full overflow-hidden">
                <Image
                  src="/images/miviaje_logo_black.jpeg"
                  alt="Mi Viaje"
                  fill
                  className="object-cover scale-[1.35]"
                />
              </div>
              <span className="font-[family-name:var(--font-playfair)] text-white text-lg font-semibold">
                Mi Viaje
              </span>
            </div>
            <p className="font-[family-name:var(--font-inter)] text-[13px] sm:text-[14px] text-[#666] leading-relaxed mb-5">
              El club exclusivo de automovilistas y viajeros que comparten la
              pasión por la carretera.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Instagram" className="text-[#946212] hover:text-[#B8941F] transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Twitter" className="text-[#946212] hover:text-[#B8941F] transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" aria-label="Facebook" className="text-[#946212] hover:text-[#B8941F] transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-3 gap-6 sm:gap-8 lg:gap-12 flex-1">
            {/* Empresa */}
            <div>
              <h4 className="font-[family-name:var(--font-inter)] text-white text-[12px] sm:text-[13px] tracking-[1.5px] uppercase font-semibold mb-4 sm:mb-5">
                Empresa
              </h4>
              <ul className="flex flex-col gap-2.5 sm:gap-3">
                {empresaLinks.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-[family-name:var(--font-inter)] text-[12px] sm:text-[13px] text-[#555] hover:text-[#A0A0A0] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-[family-name:var(--font-inter)] text-white text-[12px] sm:text-[13px] tracking-[1.5px] uppercase font-semibold mb-4 sm:mb-5">
                Legal
              </h4>
              <ul className="flex flex-col gap-2.5 sm:gap-3">
                {legalLinks.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-[family-name:var(--font-inter)] text-[12px] sm:text-[13px] text-[#555] hover:text-[#A0A0A0] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Soporte */}
            <div>
              <h4 className="font-[family-name:var(--font-inter)] text-white text-[12px] sm:text-[13px] tracking-[1.5px] uppercase font-semibold mb-4 sm:mb-5">
                Soporte
              </h4>
              <ul className="flex flex-col gap-2.5 sm:gap-3">
                {soporteLinks.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-[family-name:var(--font-inter)] text-[12px] sm:text-[13px] text-[#555] hover:text-[#A0A0A0] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 mb-6" />

        {/* Copyright */}
        <p className="font-[family-name:var(--font-inter)] text-[11px] sm:text-[12px] text-[#333] text-center">
          © 2026 MiViaje. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
