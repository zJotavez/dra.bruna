'use client';

import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useRef } from 'react';
import Image from 'next/image';

const slides = [
  { img: '/images/clinica-1.png', label: 'Recepção VIP', desc: 'Personalização' },
  { img: '/images/clinica-2.png', label: 'Sala de Tratamento', desc: 'Privacidade' },
  { img: '/images/clinica-3.png', label: 'Área de Espera', desc: 'Conforto' },
  { img: '/images/clinica-4.png', label: 'Biossegurança', desc: 'Excelência' },
];

const pillars = [
  { title: 'Personalização', desc: 'Cada protocolo é desenhado exclusivamente para o seu perfil biológico e estético.' },
  { title: 'Privacidade', desc: 'Ambientes isolados e atendimento com horários estendidos para sua total exclusividade.' },
  { title: 'Conveniência', desc: 'Concierge dedicado para coordenar todos os detalhes da sua jornada conosco.' },
];

export default function ClinicExperience() {
  const sectionRef = useRef<HTMLDivElement>(null);

  /* Sticky scroll — 400vh section, 1 slide per 100vh */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  /* Each slide occupies 25% of the scroll range */
  const slide0 = useTransform(smoothProgress, [0, 0.2, 0.33], [1, 1, 0]);
  const slide1 = useTransform(smoothProgress, [0.2, 0.33, 0.55], [0, 1, 0]);
  const slide2 = useTransform(smoothProgress, [0.45, 0.58, 0.78], [0, 1, 0]);
  const slide3 = useTransform(smoothProgress, [0.7, 0.82, 1], [0, 1, 1]);
  const opacities = [slide0, slide1, slide2, slide3];

  /* Label translate */
  const labelY = useTransform(smoothProgress, [0, 1], ['0%', '-280%']);

  return (
    <>
      {/* ── Sticky scroll container ── */}
      <div ref={sectionRef} className="relative" style={{ height: '380vh' }}>
        <div className="sticky top-0 h-screen overflow-hidden bg-brand-black">

          {/* Stacked full-screen images */}
          {slides.map((slide, i) => (
            <motion.div
              key={slide.img}
              className="absolute inset-0"
              style={{ opacity: opacities[i] }}
            >
              <Image src={slide.img} alt={slide.label} fill className="object-cover" />
              <div className="absolute inset-0 bg-brand-black/40" />
            </motion.div>
          ))}

          {/* Animated section label */}
          <div className="absolute left-8 md:left-16 top-1/2 -translate-y-1/2 z-20 overflow-hidden h-16">
            <motion.div style={{ y: labelY }} className="flex flex-col">
              {slides.map((s) => (
                <div key={s.img} className="h-16 flex items-center">
                  <span className="text-[10px] uppercase tracking-[0.5em] text-brand-gold font-inter">
                    {s.desc}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Progress dots */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
            {slides.map((_, i) => (
              <motion.div
                key={i}
                style={{ opacity: opacities[i] }}
                className="w-1 h-6 bg-brand-gold rounded-full"
              />
            ))}
          </div>

          {/* Center text */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[10px] uppercase tracking-[0.5em] text-brand-gold font-inter mb-4 block"
            >
              A Atmosfera
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-6xl font-playfair text-white font-light leading-tight"
            >
              Uma nova experiência <br />
              <span className="italic">em odontologia.</span>
            </motion.h2>
          </div>
        </div>
      </div>

      {/* ── Pillars below ── */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-brand-gold/10 pt-20">
            {pillars.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="text-center md:text-left group"
              >
                <motion.div
                  className="w-10 h-[2px] bg-brand-gold mb-6 mx-auto md:mx-0"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.3, duration: 0.6 }}
                  style={{ originX: 0 }}
                />
                <h3 className="text-brand-gold font-playfair text-2xl mb-4 italic group-hover:text-glow-sm transition-all">
                  {item.title}
                </h3>
                <p className="text-brand-black/50 font-inter text-sm leading-relaxed font-light">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
