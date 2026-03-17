'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Crown, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Características', href: '#caracteristicas' },
  { label: 'Cómo Funciona', href: '#como-funciona' },
  { label: 'Membresía', href: '#membresia' },
];

const navContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const navItemVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0D0D0D]/95 backdrop-blur-md shadow-lg shadow-black/20'
            : 'bg-[#1A1A1A]/80 backdrop-blur-sm'
        }`}
      >
        <motion.div
          className="flex items-center justify-between h-[60px] sm:h-[64px] md:h-[72px] px-4 sm:px-6 md:px-10 lg:px-[60px]"
          variants={navContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left: Logo + Brand */}
          <motion.div className="flex items-center gap-2.5" variants={navItemVariants}>
            <div className="relative w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] md:w-[48px] md:h-[48px] rounded-full overflow-hidden">
              <Image
                src="/images/miviaje_logo_black.jpeg"
                alt="Mi Viaje Logo"
                fill
                className="object-cover scale-[1.35]"
              />
            </div>
            <span className="font-[family-name:var(--font-playfair)] text-white text-[17px] sm:text-lg md:text-xl font-semibold">
              Mi Viaje
            </span>
          </motion.div>

          {/* Center: Nav Links (desktop) */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                variants={navItemVariants}
                className="font-[family-name:var(--font-inter)] text-[#A0A0A0] hover:text-[#946212] transition-colors duration-200 text-sm"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Right: CTA (desktop) + Hamburger (mobile) */}
          <motion.div className="flex items-center gap-3" variants={navItemVariants}>
            <button className="hidden md:flex clay-button items-center gap-2 px-5 lg:px-6 py-2.5 text-[#946212] font-bold text-sm">
              <Crown size={16} />
              Únete al Club
            </button>

            <button
              className="md:hidden relative w-10 h-10 flex items-center justify-center text-[#A0A0A0] hover:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </motion.div>
        </motion.div>
      </nav>

      {/* Mobile menu - Apple style */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop blur */}
            <motion.div
              className="absolute inset-0"
              style={{ background: 'rgba(13,13,13,0.92)', backdropFilter: 'blur(40px)', WebkitBackdropFilter: 'blur(40px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Content */}
            <div className="relative flex flex-col h-full pt-[68px] px-6">
              {/* Links */}
              <div className="flex-1 flex flex-col pt-4">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="group relative py-4 border-b border-white/[0.06]"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{
                      delay: 0.05 + i * 0.05,
                      duration: 0.35,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                  >
                    <span className="font-[family-name:var(--font-inter)] text-[28px] font-semibold text-white tracking-[-0.02em] group-active:text-[#946212] transition-colors duration-150">
                      {link.label}
                    </span>
                  </motion.a>
                ))}
              </div>

              {/* Bottom CTA */}
              <motion.div
                className="pb-10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.35 }}
              >
                <button
                  className="w-full py-4 rounded-2xl text-center font-[family-name:var(--font-inter)] text-[16px] font-semibold text-[#0D0D0D] tracking-[-0.01em]"
                  style={{
                    background: 'linear-gradient(135deg, #946212, #B8941F)',
                  }}
                  onClick={() => setMenuOpen(false)}
                >
                  Únete al Club
                </button>
                <p className="font-[family-name:var(--font-inter)] text-[11px] text-white/20 text-center mt-4 tracking-wide">
                  Membresía por invitación
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
