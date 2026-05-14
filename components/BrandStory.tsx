'use client';

import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';

/* ── Animated counter ──────────────────────────────────── */
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / 60; // ~1s at 60fps
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const brandStats = [
  { value: 12, suffix: '+', label: 'Anos de Excelência' },
  { value: 2000, suffix: '+', label: 'Sorrisos Transformados' },
  { value: 99, suffix: '%', label: 'Satisfação' },
];

export default function BrandStory() {
  const imageRef = useRef<HTMLDivElement>(null);
  const inView   = useInView(imageRef, { once: true, margin: '-100px' });

  return (
    <section id="a-clínica" className="py-24 md:py-40 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">

          {/* ── Visual: Clip-path reveal + parallax ── */}
          <div className="relative group" ref={imageRef}>

            {/* Main photo with clip-path curtain reveal */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
              animate={inView ? { scale: 1, opacity: 1, rotate: 0 } : {}}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full aspect-square max-w-[500px] mx-auto"
            >
              <div className="absolute inset-0 rounded-full border-2 border-brand-gold/30 animate-pulse scale-105" />
              <div className="absolute inset-0 rounded-full border border-brand-gold/20 scale-110" style={{ animation: 'pulseGold 4s ease-in-out infinite' }} />
              
              <Image
                src="/images/dra-alice-perfil.jpg"
                alt="Dra. Alice Pinho - Perfil"
                fill
                className="object-cover rounded-full shadow-2xl border-4 border-white"
              />
            </motion.div>

            {/* Gold curtain that reveals */}
            <motion.div
              initial={{ scaleX: 1, originX: 0 }}
              animate={inView ? { scaleX: 0 } : {}}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
              className="absolute inset-0 z-20 bg-brand-gold rounded-sm origin-left"
            />

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-8 -right-8 px-8 py-10 bg-brand-black text-white z-20 hidden md:block rounded-sm"
              style={{ animation: 'floatY 4s ease-in-out infinite', animationDelay: '1.5s' }}
            >
              <p className="font-playfair text-3xl leading-tight">
                Mestre em <br />
                <span className="text-brand-gold italic">Estética Dental</span>
              </p>
            </motion.div>

            {/* Decorative bg rectangle */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.6 }}
              className="absolute -bottom-10 -left-10 w-64 h-80 bg-brand-champagne/30 -z-10 hidden md:block rounded-sm"
            />

            {/* Stats counter row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="flex gap-8 mt-8 md:hidden"
            >
              {brandStats.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-playfair text-2xl text-brand-gold">
                    <AnimatedCounter target={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-[9px] uppercase tracking-widest text-brand-black/40 mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Text content ── */}
          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-xs uppercase tracking-[0.5em] text-brand-gold font-inter mb-4 block">
                A Filosofia
              </span>
              <h2 className="text-4xl md:text-5xl font-playfair text-brand-black leading-tight mb-8">
                Acreditamos que um sorriso transforma mais do que aparência.
              </h2>
              <p className="text-brand-black/60 font-inter text-lg leading-relaxed mb-6 font-light">
                O sorriso é a marca da sua essência. Meu propósito é unir a tecnologia mais
                avançada do mundo a um olhar artístico e humano, criando resultados que são
                simultaneamente naturais e extraordinários.
              </p>
              <p className="text-brand-black/60 font-inter text-lg leading-relaxed mb-8 font-light">
                Cada tratamento na nossa clínica é uma jornada personalizada de cuidado e
                sofisticação, onde o seu bem-estar e a sua autoconfiança são as nossas maiores
                prioridades.
              </p>
            </motion.div>

            {/* Desktop stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden md:grid grid-cols-3 gap-6 py-8 border-y border-brand-gold/10"
            >
              {brandStats.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-playfair text-4xl text-brand-gold font-light mb-1">
                    <AnimatedCounter target={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-[9px] uppercase tracking-widest text-brand-black/40 font-inter">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col gap-4 border-l-2 border-brand-gold/40 pl-8"
            >
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-8 bg-brand-gold" />
                <span className="font-playfair italic text-xl">Dra. Alice Pinho</span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-brand-black/40 font-inter">
                Diretora Clínica & Especialista
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Watermark */}
      <div className="absolute bottom-0 right-0 opacity-[0.025] select-none pointer-events-none translate-y-1/2 translate-x-1/4">
        <span className="text-[18vw] font-playfair font-black text-brand-black">EXCELLENCE</span>
      </div>
    </section>
  );
}
