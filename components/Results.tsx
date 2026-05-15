'use client';

import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const cases = [
  {
    id: 1,
    title: 'Reabilitação Estética Total',
    desc: 'Harmonia restaurada com 20 lentes de contato dental. Naturalidade e perfeição milimétrica em cada detalhe.',
    img: '/images/caso-reabilitacao.png',
  },
  {
    id: 2,
    title: 'Alinhamento Invisible',
    desc: 'Correção ortodôntica imperceptível em 8 meses. Sem aparelhos visíveis, com resultado extraordinário.',
    img: '/images/caso-alinhamento.png',
  },
  {
    id: 3,
    title: 'Power Whitening',
    desc: 'Remoção de pigmentação profunda com luz controlada. Branco cristalino, sem sensibilidade.',
    img: '/images/caso-clareamento.png',
  },
];

/* ── Case row with clip-path reveal ──────────────────── */
function CaseRow({ item, index }: { item: (typeof cases)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 lg:gap-28`}
    >
      {/* Image with clip-path curtain reveal */}
      <div className="w-full md:w-3/5 relative">
        <div className="overflow-hidden rounded-sm relative aspect-video">
          {/* Gold curtain */}
          <motion.div
            initial={{ scaleX: 1 }}
            animate={inView ? { scaleX: 0 } : {}}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
            className={`absolute inset-0 z-20 bg-brand-gold ${isEven ? 'origin-left' : 'origin-right'}`}
          />

          {/* Image */}
          <motion.div
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 1 }}
            className="relative w-full h-full"
          >
            <Image
              src={item.img}
              alt={item.title}
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-brand-black/10 hover:bg-transparent transition-colors duration-700 z-10" />
        </div>

        {/* Case number watermark */}
        <div className={`absolute -bottom-6 ${isEven ? '-left-4' : '-right-4'} text-[120px] font-playfair font-black text-brand-black/[0.04] leading-none select-none pointer-events-none hidden md:block`}>
          {String(item.id).padStart(2, '0')}
        </div>
      </div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 30 : -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full md:w-2/5"
      >
        <motion.span
          className="text-brand-gold font-playfair text-xl mb-4 block"
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.7 }}
        >
          Case #{String(item.id).padStart(3, '0')}
        </motion.span>
        <h3 className="text-3xl font-playfair text-brand-black mb-6 leading-tight">
          {item.title}
        </h3>
        <p className="text-brand-black/55 font-inter text-lg leading-relaxed mb-8 font-light">
          {item.desc}
        </p>

        {/* Animated underline link */}
        <Link href="/cases">
          <motion.div
            whileHover={{ x: 4 }}
            className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-brand-black border-b border-brand-black/20 pb-2 hover:border-brand-gold hover:text-brand-gold transition-all duration-400 group cursor-pointer"
          >
            Ver Detalhes do Caso
            <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">→</span>
          </motion.div>
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default function Results() {
  return (
    <section id="resultados" className="py-24 md:py-40 bg-brand-light relative overflow-hidden">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-28 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="max-w-2xl"
          >
            <span className="text-[10px] uppercase tracking-[0.5em] text-brand-gold font-inter mb-6 block">
              Galeria de Casos
            </span>
            <h2 className="text-4xl md:text-6xl font-playfair text-brand-black font-light leading-tight">
              A transformação que <br />
              <span className="italic text-brand-gold">inspira naturalidade.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-brand-black/40 font-inter text-sm max-w-xs font-light"
          >
            Cada sorriso é único. Nossa abordagem foca em resultados que respeitam sua identidade.
          </motion.p>
        </div>

        {/* Cases */}
        <div className="space-y-40">
          {cases.map((item, i) => (
            <CaseRow key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
