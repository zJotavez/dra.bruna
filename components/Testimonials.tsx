'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Star } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  { name: 'Carolina Mendonça', role: 'Empresária', text: 'A Dra. Bruna não apenas mudou meu sorriso, ela devolveu minha segurança em reuniões e eventos. O atendimento é de outro mundo.', image: 'https://picsum.photos/seed/person1/100/100' },
  { name: 'Ricardo Santos', role: 'Arquiteto', text: 'Tecnologia impressionante. Pude ver como meu sorriso ficaria antes mesmo de começar. O resultado superou as projeções digitais.', image: 'https://picsum.photos/seed/person2/100/100' },
  { name: 'Beatriz Viana', role: 'Designer', text: 'Experiência impecável. A clínica é acolhedora e moderna. Cada detalhe foi pensado para nos deixar à vontade e confiantes.', image: 'https://picsum.photos/seed/person3/100/100' },
  { name: 'Fernanda Costa', role: 'Diretora Criativa', text: 'Meu sorriso se tornou meu cartão de visita mais poderoso. Profissionalismo e naturalidade em cada etapa do tratamento.', image: 'https://picsum.photos/seed/person4/100/100' },
  { name: 'Rodrigo Lima', role: 'Empreendedor', text: 'Resultado impecável e atendimento humanizado do início ao fim. Recomendo sem hesitar a quem busca excelência.', image: 'https://picsum.photos/seed/person5/100/100' },
];

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(193,154,107,0.1)' }}
      transition={{ duration: 0.35 }}
      className="relative w-[360px] shrink-0 mx-4 p-8 rounded-sm group overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(193,154,107,0.1)' }}
    >
      <div className="absolute inset-0 rounded-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'linear-gradient(135deg, rgba(193,154,107,0.05) 0%, transparent 60%)' }} />
      <div className="absolute top-6 right-6 text-brand-gold/15 group-hover:text-brand-gold/30 transition-colors duration-500">
        <Star size={34} fill="currentColor" />
      </div>
      <div className="flex gap-1 mb-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={11} className="text-brand-gold fill-brand-gold" />
        ))}
      </div>
      <p className="text-brand-black/70 font-inter text-sm leading-relaxed mb-8 italic font-light">
        &ldquo;{t.text}&rdquo;
      </p>
      <div className="flex items-center gap-4">
        <div className="relative w-11 h-11 shrink-0">
          <Image src={t.image} alt={t.name} fill referrerPolicy="no-referrer"
            className="rounded-full grayscale group-hover:grayscale-0 transition-all duration-700 object-cover shadow-sm" />
        </div>
        <div>
          <h4 className="font-playfair text-brand-black font-medium text-sm">{t.name}</h4>
          <p className="text-[9px] uppercase tracking-widest text-brand-black/40 font-inter">{t.role}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const loop = [...testimonials, ...testimonials];

  return (
    <section className="py-24 md:py-40 overflow-hidden relative bg-brand-light">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, #ffffff 0%, #FDFCFB 50%, #F5F5DC 100%)' }} />
      <motion.div className="absolute inset-0 pointer-events-none"
        animate={{ background: ['radial-gradient(ellipse 80% 50% at 30% 60%, rgba(193,154,107,0.03) 0%, transparent 70%)', 'radial-gradient(ellipse 80% 50% at 70% 40%, rgba(193,154,107,0.05) 0%, transparent 70%)', 'radial-gradient(ellipse 80% 50% at 30% 60%, rgba(193,154,107,0.03) 0%, transparent 70%)'] }}
        transition={{ duration: 10, repeat: Infinity }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.5em] text-brand-gold font-inter mb-4 block">
            Reconhecimento
          </motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-5xl font-playfair text-brand-black font-light">
            Histórias de <span className="italic">transformação.</span>
          </motion.h2>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, rgba(247,240,224,0.95) 0%, transparent 100%)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(-90deg, rgba(247,240,224,0.95) 0%, transparent 100%)' }} />
        <div className="overflow-hidden">
          <div className="marquee-track py-4">
            {loop.map((t, i) => <TestimonialCard key={`a-${i}`} t={t} />)}
          </div>
        </div>
        <div className="overflow-hidden mt-5">
          <div className="marquee-track py-4" style={{ animationDirection: 'reverse', animationDelay: '-6s' }}>
            {[...loop].reverse().map((t, i) => <TestimonialCard key={`b-${i}`} t={t} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
