'use client';

import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const childVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0, 0, 0.58, 1] },
  },
};

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/WTcQW.jpg"
        alt="Hero background"
        fill
        className="object-cover"
        priority
      />

      {/* Dark Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, #0D0D0DCC, #0D0D0DF0)',
        }}
      />

      {/* Gold Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, #94621218, transparent 70%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 w-full px-5 py-20 sm:py-28 md:py-36 lg:py-44 sm:px-8 md:px-12 lg:pl-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Tag */}
        <motion.p
          variants={childVariants}
          className="font-[family-name:var(--font-inter)] text-[10px] sm:text-[11px] tracking-[2px] font-semibold text-[#946212] mb-3 sm:mb-6"
        >
          CLUB EXCLUSIVO DE AUTOMOVILISTAS Y VIAJEROS
        </motion.p>

        {/* Heading Line 1 */}
        <motion.h1
          variants={childVariants}
          className="font-[family-name:var(--font-playfair)] italic text-[38px] sm:text-[52px] md:text-[68px] lg:text-[80px] text-white leading-[1.05]"
        >
          Tu Club,
        </motion.h1>

        {/* Heading Line 2 - Gold Gradient */}
        <motion.h1
          variants={childVariants}
          className="font-[family-name:var(--font-playfair)] italic text-[38px] sm:text-[52px] md:text-[68px] lg:text-[80px] leading-[1.05] bg-gradient-to-b from-[#946212] to-[#7A5010] bg-clip-text text-transparent"
        >
          Tu Camino
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={childVariants}
          className="font-[family-name:var(--font-inter)] text-[13px] sm:text-[15px] md:text-[17px] text-[#B0B0B0] leading-[1.6] max-w-[520px] mt-4 sm:mt-8"
        >
          Únete al club que conecta a automovilistas y viajeros en una comunidad
          premium. Membresía exclusiva, beneficios únicos y experiencias que
          transforman cada trayecto.
        </motion.p>

        {/* CTA Button */}
        <motion.div variants={childVariants} className="mt-5 sm:mt-10">
          <button className="clay-button px-8 sm:px-10 py-3 sm:py-4 text-[#946212] font-bold text-sm sm:text-base">
            Únete al Club
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
