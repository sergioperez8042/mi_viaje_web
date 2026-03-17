"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section
      ref={ref}
      className="relative h-[280px] sm:h-[340px] md:h-[400px] overflow-hidden"
      style={{ overflow: "clip" }}
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="/images/YY8rr.jpg"
          alt="Parallax background"
          fill
          className="object-cover"
          priority={false}
        />
      </motion.div>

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
        <h2 className="font-[family-name:var(--font-playfair)] italic text-[28px] sm:text-[36px] md:text-[44px] lg:text-[48px] text-white leading-tight">
          Más que un Viaje,
        </h2>
        <h2
          className="font-[family-name:var(--font-playfair)] italic text-[28px] sm:text-[36px] md:text-[44px] lg:text-[48px] leading-tight bg-clip-text text-transparent"
          style={{
            backgroundImage: "linear-gradient(to right, #946212, #7A5010)",
          }}
        >
          Una Comunidad
        </h2>
        <p className="mt-3 sm:mt-4 font-[family-name:var(--font-inter)] text-[13px] sm:text-[15px] md:text-[16px] text-[#A0A0A0] max-w-[500px]">
          Conecta con viajeros que comparten tu pasión por la carretera y las
          experiencias exclusivas.
        </p>
      </motion.div>
    </section>
  );
}
