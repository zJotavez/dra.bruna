'use client';

import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useRef } from 'react';
import { CheckCircle2, Cpu, Scan, Zap } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    icon: <Scan className="w-6 h-6" />,
    title: 'Scanner Intraoral 3D',
    description: 'Precisão absoluta com mapeamento digital, eliminando moldagens tradicionais desconfortáveis.',
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: 'Planejamento Digital',
    description: 'Visualize o resultado final do seu sorriso antes mesmo de iniciar o tratamento.',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Impressão 3D',
    description: 'Criação de modelos e protótipos de alta definição para testes funcionais rápidos.',
  },
];

export default function Technology() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  /* Parallax on tech image */
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const imgYSpring = useSpring(imgY, { stiffness: 60, damping: 20 });

  /* Glow pulse based on scroll */
  const glowOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);

  return (
    <section
      id="tecnologia"
      ref={sectionRef}
      className="py-24 md:py-40 bg-brand-black text-white relative overflow-hidden"
    >
      {/* Animated gradient orbs */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full blur-[140px] -translate-y-1/2 translate-x-1/3 pointer-events-none"
        animate={{
          background: [
            'radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 70%)',
          ],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-gold/4 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Text + features */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[10px] uppercase tracking-[0.6em] text-brand-gold font-inter mb-6 block">
              Tecnologia de Vanguarda
            </span>
            <h2 className="text-4xl md:text-6xl font-playfair mb-8 font-light leading-tight">
              O futuro da odontologia{' '}
              <motion.span
                className="italic text-brand-gold"
                animate={{ textShadow: ['0 0 0px rgba(212,175,55,0)', '0 0 30px rgba(212,175,55,0.6)', '0 0 0px rgba(212,175,55,0)'] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                hoje.
              </motion.span>
            </h2>
            <p className="text-white/55 font-inter text-lg leading-relaxed mb-12 font-light max-w-lg">
              Utilizamos o ecossistema tecnológico mais avançado do mundo para garantir
              previsibilidade, segurança e resultados de altíssima performance.
            </p>

            <div className="space-y-10">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.18, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-6 items-start group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="p-3 bg-white/5 border border-white/10 rounded-sm text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-black transition-all duration-500 shrink-0"
                    style={{ animation: `pulseGold 3s ease-in-out ${i * 0.8}s infinite` }}
                  >
                    {feature.icon}
                  </motion.div>
                  <div>
                    <h3 className="text-lg font-playfair mb-2 group-hover:text-brand-gold transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-white/40 font-inter font-light leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Tech image with deep parallax + scan line */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative z-10 glass-dark p-2 rounded-sm overflow-hidden aspect-square">
              {/* Parallax image */}
              <motion.div
                style={{ y: imgYSpring }}
                className="absolute inset-[-8%] will-change-transform"
              >
                <Image
                  src="/images/tecnologia-scanner.png"
                  alt="Scanner 3D Intraoral"
                  fill
                  className="object-cover rounded-sm opacity-80"
                />
              </motion.div>

              {/* Subtle overlay grid */}
              <div
                className="absolute inset-0 pointer-events-none z-10 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(212,175,55,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.1) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />

              {/* Animated scan line */}
              <motion.div
                animate={{ y: ['0%', '100%', '0%'] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-[2px] bg-brand-gold/60 shadow-[0_0_20px_rgba(212,175,55,0.9)] z-20 pointer-events-none"
              />

              {/* Corner accents */}
              <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-brand-gold/60 z-30" />
              <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-brand-gold/60 z-30" />
              <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-brand-gold/60 z-30" />
              <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-brand-gold/60 z-30" />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 glass-dark px-6 py-4 z-20 rounded-sm"
            >
              <p className="text-brand-gold font-playfair text-xl">100% Digital</p>
              <p className="text-[8px] uppercase tracking-widest text-white/40 mt-1">Fluxo de trabalho</p>
            </motion.div>

            {/* Glow ring */}
            <motion.div
              animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.03, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 rounded-sm border border-brand-gold/20 pointer-events-none"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
