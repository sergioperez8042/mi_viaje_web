'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';

const stats = [
  { value: '10K+', numeric: 10, suffix: 'K+', label: 'Miembros Activos' },
  { value: '500+', numeric: 500, suffix: '+', label: 'Conductores Verificados' },
  { value: '4.9', numeric: 4.9, suffix: '', label: 'Satisfacción' },
  { value: '24/7', numeric: null, suffix: '', label: 'Soporte al Miembro' },
];

function AnimatedNumber({
  numeric,
  suffix,
  fallback,
  isInView,
}: {
  numeric: number | null;
  suffix: string;
  fallback: string;
  isInView: boolean;
}) {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!isInView) return;

    if (numeric === null) {
      setDisplay(fallback);
      return;
    }

    const duration = 1500;
    const steps = 40;
    const stepTime = duration / steps;
    const isDecimal = numeric % 1 !== 0;
    let current = 0;

    const timer = setInterval(() => {
      current += 1;
      const progress = current / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = eased * numeric;

      if (isDecimal) {
        setDisplay(val.toFixed(1) + suffix);
      } else {
        setDisplay(Math.round(val) + suffix);
      }

      if (current >= steps) {
        clearInterval(timer);
        if (isDecimal) {
          setDisplay(numeric.toFixed(1) + suffix);
        } else {
          setDisplay(numeric + suffix);
        }
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, numeric, suffix, fallback]);

  return <>{display}</>;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0, 0, 0.58, 1],
    },
  },
};

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section className="w-full px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-14 lg:px-20 lg:py-[60px] bg-[#1A1A1A]">
      <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            className="clay-card glow-border text-center p-5 sm:p-6 md:p-8"
            style={{ borderRadius: '24px' }}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="font-[family-name:var(--font-playfair)] text-[32px] sm:text-[40px] md:text-[48px] lg:text-[52px] font-bold text-[#946212] leading-none mb-2 sm:mb-3">
              <AnimatedNumber
                numeric={stat.numeric}
                suffix={stat.suffix}
                fallback={stat.value}
                isInView={isInView}
              />
            </p>
            <p className="font-[family-name:var(--font-inter)] text-[10px] sm:text-[11px] md:text-[13px] lg:text-[14px] tracking-[1px] sm:tracking-[2px] font-semibold text-[#A0A0A0] uppercase">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
