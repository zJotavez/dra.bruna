'use client';

import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GrainOverlay from '@/components/GrainOverlay';
import Image from 'next/image';
import { ArrowLeft, CheckCircle2, Star } from 'lucide-react';
import Link from 'next/link';

const cases = [
  {
    id: 1,
    title: 'Reabilitação Estética Total',
    category: 'Lentes de Contato',
    desc: 'O desafio era harmonizar o sorriso mantendo a naturalidade. Utilizamos 20 facetas de porcelana E-max com espessura de 0.3mm.',
    img: '/images/caso-reabilitacao.png',
    details: [
      'Planejamento digital (DSD)',
      'Escaneamento intraoral 3D',
      'Mock-up funcional',
      'Cimentação adesiva premium'
    ],
    testimonial: 'Minha vida mudou completamente após o tratamento. Sorrio com confiança agora.',
    author: 'C. Mendonça'
  },
  {
    id: 2,
    title: 'Alinhamento Invisible',
    category: 'Ortodontia Digital',
    desc: 'Correção de apinhamento severo utilizando alinhadores transparentes de última geração. Tratamento focado em estética e rapidez.',
    img: '/images/caso-alinhamento.png',
    details: [
      'Biomecânica avançada',
      'Trocas quinzenais',
      'Conforto absoluto',
      'Zero restrições alimentares'
    ],
    testimonial: 'Ninguém percebeu que eu estava de aparelho. Foi incrível e muito rápido.',
    author: 'R. Santos'
  },
  {
    id: 3,
    title: 'Power Whitening Crystal',
    category: 'Clareamento',
    desc: 'Protocolo exclusivo de clareamento a laser associado a gel de alta concentração com dessensibilizantes de ponta.',
    img: '/images/caso-clareamento.png',
    details: [
      'Sessões monitoradas',
      'Branco natural',
      'Proteção gengival',
      'Sem dor ou sensibilidade'
    ],
    testimonial: 'Meus dentes nunca foram tão brancos e naturais. O processo foi super tranquilo.',
    author: 'B. Viana'
  }
];

export default function CasesPage() {
  return (
    <main className="bg-brand-ice min-h-screen">
      <Navbar />
      <GrainOverlay />

      {/* Hero Section */}
      <section className="pt-40 pb-20 container mx-auto px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-brand-gold hover:text-brand-black transition-colors mb-12">
          <ArrowLeft size={14} /> Voltar para o início
        </Link>
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-playfair text-brand-black mb-8 leading-tight"
          >
            Galeria de <br />
            <span className="italic">Transformações</span>
          </motion.h1>
          <p className="text-brand-black/60 text-lg font-light max-w-2xl leading-relaxed">
            Explore em detalhes os casos clínicos mais emblemáticos da nossa clínica. 
            Ciência, arte e tecnologia aplicadas para criar resultados que duram a vida toda.
          </p>
        </div>
      </section>

      {/* Cases List */}
      <section className="pb-40 container mx-auto px-6 space-y-32">
        {cases.map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
          >
            {/* Image side */}
            <div className={`relative aspect-[4/3] rounded-sm overflow-hidden shadow-2xl ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
               <Image src={item.img} alt={item.title} fill className="object-cover" />
               <div className="absolute top-6 left-6 px-4 py-2 glass text-[10px] uppercase tracking-widest text-brand-gold">
                 {item.category}
               </div>
            </div>

            {/* Info side */}
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-playfair text-brand-black mb-4">{item.title}</h2>
                <p className="text-brand-black/60 font-light leading-relaxed text-lg">{item.desc}</p>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-4">
                {item.details.map((detail) => (
                  <div key={detail} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                    <span className="text-[11px] uppercase tracking-widest text-brand-black/40 font-inter">{detail}</span>
                  </div>
                ))}
              </div>

              {/* Testimonial card */}
              <div className="p-8 glass-gold rounded-sm relative">
                <Star className="absolute top-4 right-4 text-brand-gold/20" size={32} fill="currentColor" />
                <p className="text-brand-black/70 italic font-light mb-4">&ldquo;{item.testimonial}&rdquo;</p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-brand-gold font-bold">— {item.author}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-black text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-playfair mb-8">Pronto para sua própria <br /> <span className="italic text-brand-gold">transformação?</span></h2>
          <button className="px-12 py-4 bg-brand-gold text-white text-[11px] uppercase tracking-[0.25em] font-medium rounded-sm">
            Agendar Consulta de Avaliação
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
