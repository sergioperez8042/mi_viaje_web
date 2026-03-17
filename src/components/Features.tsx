'use client';

import { motion, type Variants } from 'framer-motion';
import {
  Users,
  MapPin,
  Star,
  Car,
  ShieldCheck,
  Fingerprint,
  ScanFace,
} from 'lucide-react';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0, 0, 0.2, 1] },
  },
};

export default function Features() {
  return (
    <section className="w-full px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-20 lg:px-20 bg-[#1A1A1A]">
      <div className="mb-8 sm:mb-14">
        <p className="font-[family-name:var(--font-inter)] text-[10px] sm:text-[11px] tracking-[2px] font-semibold text-[#946212] mb-3 sm:mb-4">
          BENEFICIOS DEL CLUB
        </p>
        <h2
          className="font-[family-name:var(--font-playfair)] italic text-[28px] sm:text-[34px] md:text-[42px] text-white leading-[1.1]"
          style={{ whiteSpace: 'pre-line' }}
        >
          {'Diseñado para\nMiembros Exigentes'}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {/* Membresía Dual - spans 2 cols on sm+ */}
        <motion.div
          className="clay-card glow-border sm:col-span-2 relative overflow-hidden p-6 sm:p-8 lg:p-9 min-h-[240px] sm:min-h-[280px] lg:min-h-[320px]"
          style={{ borderRadius: '24px' }}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(148,98,18,0.08), transparent 70%)' }} />
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="clay-circle flex items-center justify-center" style={{ width: 44, height: 44 }}>
              <Users size={22} color="#946212" />
            </div>
            <div className="mt-4 sm:mt-0">
              <h3 className="font-[family-name:var(--font-inter)] font-bold text-[22px] sm:text-[26px] lg:text-[28px] text-white mb-2">Membresía Dual</h3>
              <p className="font-[family-name:var(--font-inter)] text-[14px] sm:text-[15px] text-[#A0A0A0] max-w-[400px] leading-[1.6]">
                Accede como automovilista y viajero con una sola membresía. Disfruta de beneficios exclusivos en ambos roles dentro del club.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Rastreo en Vivo */}
        <motion.div
          className="clay-card glow-border p-6 sm:p-8 min-h-[240px] sm:min-h-[280px] lg:min-h-[320px]"
          style={{ borderRadius: '24px' }}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="flex flex-col h-full justify-between">
            <div className="clay-circle flex items-center justify-center" style={{ width: 44, height: 44 }}>
              <MapPin size={22} color="#946212" />
            </div>
            <div className="mt-4 sm:mt-0">
              <h3 className="font-[family-name:var(--font-inter)] font-bold text-[22px] sm:text-[26px] lg:text-[28px] text-white leading-[1.2]">Rastreo en Vivo</h3>
              <p className="font-[family-name:var(--font-inter)] text-[13px] sm:text-[14px] text-[#A0A0A0] mt-2 leading-[1.5]">Seguimiento GPS en tiempo real de cada viaje para tu tranquilidad.</p>
            </div>
          </div>
        </motion.div>

        {/* Wallet del Club */}
        <motion.div
          className="clay-card glow-border relative overflow-hidden p-6 sm:p-8"
          style={{ borderRadius: '24px' }}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="absolute top-3 right-4 sm:top-4 sm:right-6 font-[family-name:var(--font-inter)] font-bold select-none pointer-events-none text-[48px] sm:text-[72px] text-[#A0A0A020] leading-none">$</span>
          <div className="relative z-10 flex flex-col h-full justify-end min-h-[120px] sm:min-h-[160px]">
            <h3 className="font-[family-name:var(--font-inter)] font-bold text-[20px] sm:text-[22px] text-white">Wallet del Club</h3>
            <p className="font-[family-name:var(--font-inter)] text-[13px] sm:text-[14px] text-[#A0A0A0] mt-1 leading-[1.5]">Gestiona tus fondos, pagos y recompensas desde un solo lugar.</p>
          </div>
        </motion.div>

        {/* Reputación - gold bg */}
        <motion.div
          className="clay-card glow-border p-6 sm:p-8 relative overflow-hidden"
          style={{ borderRadius: '24px', border: '1px solid rgba(148,98,18,0.3)' }}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 30% 20%, rgba(148,98,18,0.1), transparent 60%)' }} />
          <div className="relative z-10 flex flex-col h-full justify-between min-h-[160px] sm:min-h-[180px]">
            <div className="clay-circle flex items-center justify-center" style={{ width: 44, height: 44 }}>
              <Star size={22} color="#946212" />
            </div>
            <div className="mt-4 sm:mt-0">
              <h3 className="font-[family-name:var(--font-inter)] font-bold text-[20px] sm:text-[22px] text-white">Reputación</h3>
              <p className="font-[family-name:var(--font-inter)] text-[13px] sm:text-[14px] text-[#A0A0A0] mt-1 leading-[1.5]">Sistema de reputación que premia tu confianza y compromiso.</p>
            </div>
          </div>
        </motion.div>

        {/* Flota Verificada */}
        <motion.div
          className="clay-card glow-border p-6 sm:p-8"
          style={{ borderRadius: '24px' }}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="flex flex-col h-full justify-between min-h-[160px] sm:min-h-[180px]">
            <div className="clay-circle flex items-center justify-center" style={{ width: 44, height: 44 }}>
              <Car size={22} color="#946212" />
            </div>
            <div className="mt-4 sm:mt-0">
              <h3 className="font-[family-name:var(--font-inter)] font-bold text-[20px] sm:text-[22px] text-white">Flota Verificada</h3>
              <p className="font-[family-name:var(--font-inter)] text-[13px] sm:text-[14px] text-[#A0A0A0] mt-1 leading-[1.5]">Vehículos inspeccionados y certificados para cada viaje.</p>
            </div>
          </div>
        </motion.div>

        {/* Miembros Certificados - full width */}
        <motion.div
          className="clay-card glow-border col-span-1 sm:col-span-2 lg:col-span-3 p-6 sm:p-8 lg:p-9"
          style={{ borderRadius: '24px' }}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8 lg:gap-10">
            <div className="flex items-center gap-3 sm:gap-5">
              <div className="clay-circle flex items-center justify-center w-[56px] h-[56px] sm:w-[70px] sm:h-[70px] lg:w-[80px] lg:h-[80px]">
                <ShieldCheck size={28} color="#946212" strokeWidth={1.2} className="sm:w-[36px] sm:h-[36px] lg:w-[40px] lg:h-[40px]" />
              </div>
              <div className="clay-circle flex items-center justify-center w-[48px] h-[48px] sm:w-[58px] sm:h-[58px] lg:w-[68px] lg:h-[68px]">
                <Fingerprint size={24} color="#946212" strokeWidth={1.2} className="sm:w-[28px] sm:h-[28px] lg:w-[32px] lg:h-[32px]" />
              </div>
              <div className="clay-circle flex items-center justify-center w-[42px] h-[42px] sm:w-[50px] sm:h-[50px] lg:w-[60px] lg:h-[60px]">
                <ScanFace size={20} color="#946212" strokeWidth={1.2} className="sm:w-[24px] sm:h-[24px] lg:w-[28px] lg:h-[28px]" />
              </div>
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-inter)] font-bold text-[22px] sm:text-[26px] lg:text-[28px] text-white mb-2">Miembros Certificados</h3>
              <p className="font-[family-name:var(--font-inter)] text-[14px] sm:text-[15px] text-[#A0A0A0] max-w-[500px] leading-[1.6]">
                Verificación de identidad, antecedentes y biometría para garantizar una comunidad segura y confiable.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
