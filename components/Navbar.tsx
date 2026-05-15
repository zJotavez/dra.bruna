'use client';

import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useMagneticEffect } from '@/hooks/useMagneticEffect';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  /* Magnetic CTA button */
  const { x: magX, y: magY, handleMouseMove: magMove, handleMouseLeave: magLeave } =
    useMagneticEffect(0.35);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isScrolled = scrollY > 60;

  /* Progressive blur: 0px → 24px as user scrolls down */
  const blurAmount = Math.min(24, (scrollY / 300) * 24);
  const bgOpacity  = Math.min(0.88, (scrollY / 300) * 0.88);

  const navLinks = ['A Clínica', 'Serviços', 'Tecnologia', 'Resultados'];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        isScrolled ? 'py-3' : 'py-7'
      }`}
      style={{
        backgroundColor: `rgba(253, 252, 251, ${bgOpacity})`, // brand-light
        backdropFilter: `blur(${blurAmount}px) saturate(180%)`,
        WebkitBackdropFilter: `blur(${blurAmount}px) saturate(180%)`,
        borderBottom: isScrolled
          ? '1px solid rgba(193,154,107,0.12)' // brand-gold soft
          : '1px solid transparent',
        transition: 'all 0.6s cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col"
        >
          <motion.span
            whileHover={{ color: '#C19A6B' }}
            transition={{ duration: 0.3 }}
            className="font-playfair text-xl md:text-2xl tracking-widest font-light text-brand-black uppercase"
          >
            Bruna Santana
          </motion.span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-brand-gold font-inter -mt-1">
            Odontologia Moderna
          </span>
        </motion.div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-').replace('ê', 'e')}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 + 0.4 }}
              className="text-[11px] uppercase tracking-widest font-inter text-brand-black/55 hover:text-brand-gold transition-colors relative group"
            >
              {item}
              {/* Underline morphing */}
              <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-brand-gold group-hover:w-full transition-all duration-500 ease-out" />
            </motion.a>
          ))}

          {/* Magnetic CTA button */}
          <motion.button
            style={{ x: magX, y: magY }}
            onMouseMove={magMove as React.MouseEventHandler<HTMLButtonElement>}
            onMouseLeave={() => magLeave()}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            whileHover={{ boxShadow: '0 0 28px rgba(193,154,107,0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-brand-black text-white text-[10px] uppercase tracking-widest font-medium hover:bg-brand-gold transition-all duration-500 rounded-sm"
          >
            Agendar Consulta
          </motion.button>
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-black p-2"
          >
            <motion.div
              animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Mobile drawer */}
      <motion.div
        initial={false}
        animate={isMobileMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
        style={{ backdropFilter: 'blur(20px)', backgroundColor: 'rgba(253,252,251,0.95)' }}
      >
        <div className="p-8 flex flex-col gap-6 border-b border-brand-gold/10">
          {navLinks.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-').replace('ê', 'e')}`}
              initial={{ opacity: 0, x: -20 }}
              animate={isMobileMenuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-xs uppercase tracking-widest font-inter text-brand-black/60 hover:text-brand-gold transition-colors"
            >
              {item}
            </motion.a>
          ))}
          <button className="w-full py-4 bg-brand-black text-white text-[10px] uppercase tracking-widest rounded-sm hover:bg-brand-gold transition-colors duration-500">
            Agendar Consulta
          </button>
        </div>
      </motion.div>
    </nav>
  );
}
