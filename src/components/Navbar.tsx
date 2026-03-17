'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Características', href: '#caracteristicas' },
  { label: 'Cómo Funciona', href: '#como-funciona' },
  { label: 'Membresía', href: '#membresia' },
];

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

  // Lock body scroll when menu is open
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
        <div className="flex items-center justify-between h-[60px] sm:h-[64px] md:h-[72px] px-4 sm:px-6 md:px-10 lg:px-[60px]">
          {/* Left: Logo + Brand */}
          <div className="flex items-center gap-2.5">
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
          </div>

          {/* Center: Nav Links (desktop) */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-[family-name:var(--font-inter)] text-[#A0A0A0] hover:text-white transition-colors duration-200 text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: CTA (desktop) + Hamburger (mobile) */}
          <div className="flex items-center gap-3">
            <button className="hidden md:flex clay-button items-center gap-2 px-5 lg:px-6 py-2.5 text-[#946212] font-bold text-sm">
              <Crown size={16} />
              Únete al Club
            </button>

            {/* Hamburger - clean minimal style */}
            <button
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl text-[#A0A0A0] hover:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#0D0D0D]/98 backdrop-blur-lg flex flex-col pt-[60px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="flex flex-col items-center justify-center flex-1 gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-[family-name:var(--font-playfair)] italic text-[28px] text-white/80 hover:text-white py-3 transition-colors"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.button
                className="mt-6 clay-button flex items-center gap-2.5 px-8 py-3.5 text-[#946212] font-bold text-base"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => setMenuOpen(false)}
              >
                <Crown size={18} />
                Únete al Club
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
