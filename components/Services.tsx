'use client';

import { motion } from 'motion/react';
import { useState, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useMagneticEffect } from '@/hooks/useMagneticEffect';

const services = [
  {
    title: 'Lentes de Contato',
    description: 'Transformação milimétrica com porcelanas ultrafinas para um sorriso perfeito e natural.',
    image: '/images/servico-lentes.png',
  },
  {
    title: 'Harmonização Oral',
    description: 'Equilíbrio estético funcional entre dentes, lábios e face com precisão digital.',
    image: '/images/servico-harmonizacao.png',
  },
  {
    title: 'Clareamento Crystal',
    description: 'Tecnologia de ponta para um branco natural, duradouro e com sensibilidade zero.',
    image: '/images/servico-clareamento.png',
  },
  {
    title: 'Reabilitação 3D',
    description: 'Planejamento digital completo para reconstruções precisas e altamente estéticas.',
    image: '/images/servico-reabilitacao.png',
  },
];

/* ── 3D tilt card ─────────────────────────────────────── */
function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { x: mx, y: my, handleMouseMove: magMove, handleMouseLeave: magLeave } =
    useMagneticEffect(0.08);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const rotX = ((e.clientY - rect.top - rect.height / 2) / rect.height) * 12;
      const rotY = -((e.clientX - rect.left - rect.width / 2) / rect.width) * 12;
      setTilt({ x: rotX, y: rotY });
      magMove(e as unknown as React.MouseEvent<HTMLElement>);
    },
    [magMove]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      setTilt({ x: 0, y: 0 });
      magLeave(e as unknown as React.MouseEvent<HTMLElement>);
    },
    [magLeave]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{
        x: mx,
        y: my,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      <motion.div
        className="relative h-[520px] overflow-hidden rounded-sm"
        style={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          transition: 'transform 0.1s ease-out',
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor
      >
        {/* Background image */}
        <div className="absolute inset-0 z-0 transition-transform duration-1000 group-hover:scale-110">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black/92 via-brand-black/25 to-transparent opacity-90" />
        </div>

        {/* Shimmer overlay on hover */}
        <motion.div
          className="absolute inset-0 z-5 opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, rgba(212,175,55,0.05) 0%, transparent 50%, rgba(212,175,55,0.05) 100%)',
          }}
        />

        {/* Content */}
        <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end text-white group">
          <motion.span
            className="text-[10px] uppercase tracking-widest text-brand-gold mb-3 block"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          >
            Especialidade
          </motion.span>
          <h3 className="text-2xl font-playfair mb-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            {service.title}
          </h3>
          <p className="text-sm text-white/70 font-inter font-light leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 max-h-0 group-hover:max-h-24 overflow-hidden">
            {service.description}
          </p>
          <div className="w-0 h-[1px] bg-brand-gold group-hover:w-full transition-all duration-700 ease-out" />
        </div>

        {/* 3D depth layer */}
        <div
          className="absolute inset-0 border border-white/5 rounded-sm pointer-events-none z-20"
          style={{ transform: 'translateZ(10px)' }}
        />
      </motion.div>
    </motion.div>
  );
}

/* ── All Services Ver-todos button (magnetic) ─────────── */
function ViewAllButton() {
  const { x, y, handleMouseMove, handleMouseLeave } = useMagneticEffect(0.4);
  return (
    <motion.a
      href="/cases"
      style={{ x, y }}
      onMouseMove={handleMouseMove as React.MouseEventHandler<HTMLAnchorElement>}
      onMouseLeave={handleMouseLeave as React.MouseEventHandler<HTMLAnchorElement>}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5 }}
      whileHover={{ borderColor: 'rgba(212,175,55,0.5)' }}
      className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-brand-black hover:text-brand-gold transition-colors group px-6 py-3 border border-brand-black/10 rounded-full"
    >
      Ver todos os serviços
      <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
    </motion.a>
  );
}

export default function Services() {
  return (
    <section id="serviços" className="py-24 md:py-40 bg-brand-ice relative overflow-hidden">
      {/* Subtle animated gradient bg */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(212,175,55,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="text-[10px] uppercase tracking-[0.5em] text-brand-gold font-inter mb-6 block">
              Tratamentos Premium
            </span>
            <h2 className="text-4xl md:text-6xl font-playfair text-brand-black font-light leading-tight">
              A arte do sorriso em <br />
              <span className="italic">alta definição.</span>
            </h2>
          </motion.div>

          <ViewAllButton />
        </div>

        {/* 3D tilt cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" style={{ perspective: '1200px' }}>
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
