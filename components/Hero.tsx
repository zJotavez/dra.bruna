'use client';

import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useRef } from 'react';
import Image from 'next/image';

/* ── Word-by-word kinetic text animation ─────────────────── */
function KineticWord({ word, delay }: { word: string; delay: number }) {
  return (
    <span className="word-overflow mr-[0.28em]">
      <motion.span
        className="inline-block"
        initial={{ y: '110%', opacity: 0, rotateX: -40 }}
        animate={{ y: '0%', opacity: 1, rotateX: 0 }}
        transition={{
          duration: 1.1,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ display: 'inline-block', transformOrigin: 'bottom center' }}
      >
        {word}
      </motion.span>
    </span>
  );
}

/* ── Animated counter for stats ─────────────────────────── */
const stats = [
  { value: '12+', label: 'Anos de excelência' },
  { value: '2k+', label: 'Sorrisos transformados' },
  { value: '99%', label: 'Índice de satisfação' },
];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  /* ── Parallax layers ── */
  const bgY     = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.12]);
  const midY    = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fgY     = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  /* Smooth spring for parallax feel */
  const bgYSpring = useSpring(bgY, { stiffness: 60, damping: 20 });

  const titleWords   = ['Seu', 'sorriso', 'é', 'a'];
  const accentWords  = ['assinatura'];
  const trailingWords = ['da', 'sua', 'presença.'];
  const baseDelay    = 3.6;

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* ── Layer 1: Background image (slowest parallax) ── */}
      <motion.div
        style={{ y: bgYSpring, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/hero-clinica.png"
          alt="Clínica Premium Dra. Alice Pinho"
          fill
          priority
          className="object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-brand-black/50 z-10" />
      </motion.div>

      {/* ── Layer 2: Animated gradient overlay (mid parallax) ── */}
      <motion.div
        style={{ y: midY }}
        className="absolute inset-0 z-10 will-change-transform"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(212,175,55,0.08) 0%, transparent 70%)',
            animation: 'gradientShift 10s ease infinite',
            backgroundSize: '200% 200%',
          }}
        />
        {/* Bottom gradient fade to next section */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-ice z-20" />
      </motion.div>

      {/* ── Layer 3: Content (foreground) ── */}
      <motion.div
        style={{ y: fgY, opacity }}
        className="container mx-auto px-6 relative z-30 text-center will-change-transform"
      >
        <div className="max-w-5xl mx-auto">

          {/* Eyebrow label */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.5em' }}
            transition={{ duration: 1.8, delay: 3.4 }}
            className="text-[10px] md:text-xs uppercase text-brand-gold mb-8 font-inter font-light"
          >
            A Excelência em Cada Detalhe
          </motion.p>

          {/* ── Kinetic title ── */}
          <div
            className="text-4xl md:text-7xl lg:text-8xl font-playfair text-white mb-8 leading-[1.08] font-light"
            style={{ perspective: '800px' }}
          >
            <div className="mb-1">
              {titleWords.map((word, i) => (
                <KineticWord key={word} word={word} delay={baseDelay + i * 0.12} />
              ))}
            </div>
            <div>
              {accentWords.map((word, i) => (
                <span key={word} className="word-overflow mr-[0.28em]">
                  <motion.span
                    className="inline-block italic animated-gradient-gold"
                    initial={{ y: '110%', opacity: 0, rotateX: -40 }}
                    animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                    transition={{
                      duration: 1.3,
                      delay: baseDelay + (titleWords.length + i) * 0.12 + 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ display: 'inline-block' }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              {trailingWords.map((word, i) => (
                <KineticWord
                  key={word}
                  word={word}
                  delay={baseDelay + (titleWords.length + accentWords.length + i) * 0.12 + 0.1}
                />
              ))}
            </div>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 5.0 }}
            className="text-sm md:text-lg text-white/65 max-w-2xl mx-auto mb-12 font-inter font-light leading-relaxed tracking-wide"
          >
            Odontologia estética de alto padrão, tecnologia avançada e uma experiência
            criada para transformar autoestima e presença.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 5.3 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(212,175,55,0.35)' }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 bg-brand-gold text-white text-[11px] uppercase tracking-[0.25em] font-medium rounded-sm shadow-2xl shadow-brand-gold/20 transition-shadow"
            >
              Agendar Consulta
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 glass border-white/20 text-white text-[11px] uppercase tracking-[0.25em] font-medium rounded-sm hover:border-brand-gold/40 transition-all"
            >
              Conhecer a Clínica
            </motion.button>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 5.8 }}
            className="flex justify-center gap-12 mt-20"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-playfair text-2xl md:text-3xl text-brand-gold font-light">
                  {s.value}
                </p>
                <p className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-inter mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 6.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent"
        />
        <span className="text-[8px] uppercase tracking-[0.5em] text-white/40">Scroll</span>
      </motion.div>
    </section>
  );
}
