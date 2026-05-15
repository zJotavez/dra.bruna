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
  { value: 21591, suffix: '', label: 'CRO/PE' },
  { value: 100, suffix: '%', label: 'Cuidado & Acolhimento' },
  { value: 5, suffix: '★', label: 'Avaliações Google' },
];

export default function BrandStory() {
  const imageRef = useRef<HTMLDivElement>(null);
  const inView   = useInView(imageRef, { once: true, margin: '-100px' });

  return (
    <section id="a-clinica" className="py-24 md:py-40 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">

          {/* ── Visual: Clip-path reveal + parallax ── */}
          <div className="relative group" ref={imageRef}>

            {/* Main photo with clip-path curtain reveal */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
              animate={inView ? { scale: 1, opacity: 1, rotate: 0 } : {}}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full aspect-[4/5] max-w-[500px] mx-auto overflow-hidden rounded-2xl"
            >
              <div className="absolute inset-0 bg-brand-nude/10 z-0" />
              
              <Image
                src="/images/bruna-perfil.png"
                alt="Dra. Bruna Santana - Perfil Profissional"
                fill
                className="object-cover object-top shadow-2xl"
              />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-8 -right-4 px-8 py-10 bg-brand-black text-white z-20 hidden md:block rounded-sm shadow-xl"
              style={{ animation: 'floatY 4s ease-in-out infinite', animationDelay: '1.5s' }}
            >
              <p className="font-playfair text-2xl leading-tight">
                Graduada pela <br />
                <span className="text-brand-gold italic">UPE — Pernambuco</span>
              </p>
            </motion.div>

            {/* Decorative bg rectangle */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.6 }}
              className="absolute -bottom-10 -left-10 w-64 h-80 bg-brand-nude/30 -z-10 hidden md:block rounded-3xl"
            />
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
                Sobre a Doutora
              </span>
              <h2 className="text-4xl md:text-5xl font-playfair text-brand-black leading-tight mb-8">
                Cuidado humanizado e excelência clínica.
              </h2>
              <p className="text-brand-black/60 font-inter text-lg leading-relaxed mb-6 font-light">
                Cirurgiã-dentista formada pela Universidade de Pernambuco (UPE), a Dra. Bruna Santana 
                atua com foco em odontologia preventiva, estética e tratamentos clínicos.
              </p>
              <p className="text-brand-black/60 font-inter text-lg leading-relaxed mb-8 font-light">
                Seu propósito é oferecer um atendimento acolhedor, moderno e totalmente personalizado, 
                transformando sorrisos com naturalidade e devolvendo a confiança aos seus pacientes através de uma odontologia ética e humana.
              </p>
            </motion.div>

            {/* Desktop stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden md:grid grid-cols-3 gap-6 py-8 border-y border-brand-black/5"
            >
              {brandStats.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-playfair text-3xl text-brand-gold font-light mb-1">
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
                <span className="font-playfair italic text-xl">Dra. Bruna Santana</span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-brand-black/40 font-inter">
                Cirurgiã-Dentista | CRO/PE: 21591
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Watermark */}
      <div className="absolute bottom-0 right-0 opacity-[0.015] select-none pointer-events-none translate-y-1/2 translate-x-1/4">
        <span className="text-[18vw] font-playfair font-black text-brand-black">NATURAL</span>
      </div>
    </section>
  );
}
