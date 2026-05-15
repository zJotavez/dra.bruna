'use client';

import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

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
  { value: 'UPE', label: 'Formação Acadêmica' },
  { value: '2k+', label: 'Vidas transformadas' },
  { value: 'Premium', label: 'Atendimento Exclusivo' },
];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  useEffect(() => {
    if (imageRef.current) {
      gsap.fromTo(imageRef.current, 
        { scale: 1.15, opacity: 0, filter: 'blur(20px)' }, 
        { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 3, ease: "power2.out", delay: 0.5 }
      );
    }
  }, []);

  /* ── Parallax layers ── */
  const bgY     = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.05]);
  const fgY     = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  const titleWords   = ['Transformando', 'sorrisos', 'com'];
  const accentWords  = ['cuidado,'];
  const trailingWords = ['estética', 'e', 'naturalidade.'];
  const baseDelay    = 1.2;

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-light"
    >
      {/* ── Layer 1: Background Subtle Texture ── */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform opacity-30"
      >
        <Image
          src="/images/hero-clinica.png"
          alt="Ambiente Clínico Dra. Bruna Santana"
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      {/* ── Layer 2: Soft Gradient Overlays ── */}
      <div className="absolute inset-0 z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light/80 via-brand-light/40 to-brand-light" />
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-nude/20 rounded-full blur-[120px] animate-pulse" 
          style={{ animationDuration: '8s' }}
        />
      </div>

      {/* ── Layer 3: Content ── */}
      <div className="container mx-auto px-6 relative z-20 grid md:grid-cols-2 gap-12 items-center h-full pt-20">
        
        {/* Text Side */}
        <motion.div
          style={{ y: fgY, opacity }}
          className="text-left will-change-transform"
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-[10px] md:text-xs uppercase text-brand-gold mb-6 font-inter font-medium tracking-[0.4em]"
          >
            Odontologia Moderna & Humanizada
          </motion.p>

          <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-playfair text-brand-black mb-8 leading-[1.1] font-light"
            style={{ perspective: '1000px' }}
          >
            <div className="flex flex-wrap">
              {titleWords.map((word, i) => (
                <KineticWord key={word} word={word} delay={baseDelay + i * 0.1} />
              ))}
            </div>
            <div className="flex flex-wrap">
              {accentWords.map((word, i) => (
                <span key={word} className="word-overflow mr-[0.28em]">
                  <motion.span
                    className="inline-block italic text-brand-gold"
                    initial={{ y: '110%', opacity: 0, rotateX: -40 }}
                    animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                    transition={{
                      duration: 1.3,
                      delay: baseDelay + (titleWords.length + i) * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              {trailingWords.map((word, i) => (
                <KineticWord
                  key={word}
                  word={word}
                  delay={baseDelay + (titleWords.length + accentWords.length + i) * 0.1}
                />
              ))}
            </div>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.2 }}
            className="text-sm md:text-lg text-brand-black/60 max-w-lg mb-10 font-inter font-light leading-relaxed tracking-wide"
          >
            Odontologia moderna, preventiva e estética para você sorrir com confiança e naturalidade. 
            Atendimento exclusivo focado no seu bem-estar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 2.5 }}
            className="flex flex-wrap gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#1A1A1A', color: '#FFF' }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-brand-gold text-white text-[11px] uppercase tracking-[0.25em] font-medium rounded-sm transition-all"
            >
              Agendar Consulta
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border border-brand-black/10 text-brand-black text-[11px] uppercase tracking-[0.25em] font-medium rounded-sm hover:bg-brand-nude/20 transition-all"
            >
              Falar no WhatsApp
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3.0 }}
            className="flex gap-10 mt-16 border-t border-brand-black/5 pt-10"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-playfair text-2xl text-brand-gold font-light">{s.value}</p>
                <p className="text-[9px] uppercase tracking-[0.2em] text-brand-black/40 font-inter mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Image Side */}
        <div className="relative h-[500px] md:h-[700px] flex items-center justify-center">
          <div 
            ref={imageRef}
            className="relative w-full h-full max-w-[500px] z-10"
          >
            <div className="absolute inset-0 bg-brand-nude/30 rounded-t-full -z-10 translate-y-10 scale-95 blur-2xl" />
            <Image
              src="/images/bruna-perfil.png"
              alt="Dra. Bruna Santana"
              fill
              className="object-contain object-bottom drop-shadow-2xl"
              priority
            />
          </div>
          
          {/* Decorative Elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-brand-gold/10 rounded-full -z-0 opacity-50"
          />
          <div className="absolute top-20 right-10 w-24 h-24 border-l border-t border-brand-gold/20 rounded-tl-3xl" />
          <div className="absolute bottom-40 left-0 w-32 h-32 border-r border-b border-brand-gold/20 rounded-br-[50px]" />
        </div>

      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 3.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent"
        />
        <span className="text-[8px] uppercase tracking-[0.5em] text-brand-black/40">Descobrir</span>
      </motion.div>
    </section>
  );
}
