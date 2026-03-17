"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Apple, Play } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative h-[420px] sm:h-[460px] md:h-[500px] overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/Qqvsu.jpg"
        alt="CTA background"
        fill
        className="object-cover"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, #0D0D0DCC, #0D0D0DF0)",
        }}
      />

      {/* Gold glow overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, #94621225, transparent)",
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 flex h-full flex-col items-center justify-center text-center px-5 sm:px-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0, 0, 0.58, 1] as [number, number, number, number] }}
        viewport={{ once: true }}
      >
        {/* Title */}
        <h2 className="font-[family-name:var(--font-playfair)] italic text-[32px] sm:text-[40px] md:text-[48px] lg:text-[52px] text-white mb-3 sm:mb-5">
          Únete al Club Hoy
        </h2>

        {/* Subtitle */}
        <p className="font-[family-name:var(--font-inter)] text-[14px] sm:text-[15px] md:text-[16px] text-[#A0A0A0] max-w-[500px] sm:max-w-[600px] text-center mb-6 sm:mb-8">
          Membresía por invitación. Plazas limitadas para nuevos miembros este
          trimestre.
        </p>

        {/* CTA Button */}
        <button
          className="clay-button px-6 sm:px-7 py-3 sm:py-3.5 text-[#946212] font-bold font-[family-name:var(--font-inter)] rounded-full mb-6 sm:mb-8 text-sm sm:text-base"
          style={{
            background: "#1A1A1A",
            boxShadow:
              "inset 2px 2px 4px rgba(255,255,255,0.05), inset -2px -2px 4px rgba(0,0,0,0.4), 0 4px 15px rgba(0,0,0,0.3)",
            border: "1px solid rgba(148,98,18,0.25)",
          }}
        >
          Solicitar Invitación
        </button>

        {/* Store badges */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {/* App Store */}
          <button
            className="clay-button flex items-center gap-3 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full"
            style={{
              background: "#1A1A1A",
              boxShadow:
                "inset 2px 2px 4px rgba(255,255,255,0.05), inset -2px -2px 4px rgba(0,0,0,0.4), 0 4px 15px rgba(0,0,0,0.3)",
              border: "1px solid rgba(148,98,18,0.25)",
            }}
          >
            <Apple size={22} color="#946212" />
            <div className="flex flex-col items-start">
              <span className="font-[family-name:var(--font-inter)] text-[10px] text-[#A0A0A0]">
                Descárgala en
              </span>
              <span className="font-[family-name:var(--font-inter)] text-[13px] sm:text-[14px] font-bold text-white">
                App Store
              </span>
            </div>
          </button>

          {/* Google Play */}
          <button
            className="clay-button flex items-center gap-3 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full"
            style={{
              background: "#1A1A1A",
              boxShadow:
                "inset 2px 2px 4px rgba(255,255,255,0.05), inset -2px -2px 4px rgba(0,0,0,0.4), 0 4px 15px rgba(0,0,0,0.3)",
              border: "1px solid rgba(148,98,18,0.25)",
            }}
          >
            <Play size={22} color="#946212" />
            <div className="flex flex-col items-start">
              <span className="font-[family-name:var(--font-inter)] text-[10px] text-[#A0A0A0]">
                Descárgala en
              </span>
              <span className="font-[family-name:var(--font-inter)] text-[13px] sm:text-[14px] font-bold text-white">
                Google Play
              </span>
            </div>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
