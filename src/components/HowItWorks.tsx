"use client";

import { motion, type Variants } from "framer-motion";
import { Download, ShieldCheck, Route } from "lucide-react";

const steps = [
  {
    icon: Download,
    title: "Descarga la App",
    description: "Disponible en iOS y Android.\nRegístrate en segundos.",
  },
  {
    icon: ShieldCheck,
    title: "Solicita tu Membresía",
    description:
      "Completa tu perfil y accede\na todos los beneficios del club.",
  },
  {
    icon: Route,
    title: "Viaja con el Club",
    description:
      "Conecta con otros miembros\ny disfruta cada trayecto.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const stepVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0, 0, 0.58, 1] as [number, number, number, number] },
  },
};

export default function HowItWorks() {
  return (
    <section className="bg-[#080808] px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl text-center">
        {/* Tag */}
        <p className="font-[family-name:var(--font-inter)] text-[10px] tracking-[3px] text-[#946212] uppercase mb-3 sm:mb-4">
          CÓMO UNIRTE
        </p>

        {/* Title */}
        <h2 className="font-[family-name:var(--font-playfair)] italic text-[28px] sm:text-[36px] md:text-[44px] text-white mb-10 sm:mb-16">
          Ser Miembro es Así de Fácil
        </h2>

        {/* Steps */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 md:gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                className="flex flex-col items-center"
                variants={stepVariants}
              >
                {/* Clay circle with gold glow border */}
                <div
                  className="relative flex items-center justify-center w-[70px] h-[70px] sm:w-[80px] sm:h-[80px] md:w-[90px] md:h-[90px] rounded-full mb-4 sm:mb-6"
                  style={{
                    background: "#1A1A1A",
                    boxShadow:
                      "inset 2px 2px 4px rgba(255,255,255,0.05), inset -2px -2px 4px rgba(0,0,0,0.4), 0 0 20px rgba(148,98,18,0.15)",
                    border: "1px solid rgba(148,98,18,0.25)",
                  }}
                >
                  <Icon size={28} color="#946212" strokeWidth={1.5} className="sm:w-[30px] sm:h-[30px] md:w-[32px] md:h-[32px]" />
                </div>

                {/* Title */}
                <h3 className="font-[family-name:var(--font-playfair)] italic text-[18px] sm:text-[20px] text-white mb-2 sm:mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="font-[family-name:var(--font-inter)] text-[13px] sm:text-[14px] text-[#A0A0A0] whitespace-pre-line leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
