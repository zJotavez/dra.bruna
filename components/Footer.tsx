'use client';

import { motion } from 'motion/react';
import { Instagram, MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="font-playfair text-3xl tracking-widest mb-6 font-light">DRA. BRUNA SANTANA</h2>
            <p className="text-white/40 font-inter text-sm leading-relaxed max-w-sm font-light">
              Odontologia moderna, estética e humanizada. Transformando sorrisos com naturalidade e confiança em Pernambuco.
            </p>
            <div className="flex gap-6 mt-10">
              <a href="https://www.instagram.com/drabrunasantana/" target="_blank" className="p-3 border border-white/10 rounded-full hover:bg-brand-gold hover:text-brand-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-3 border border-white/10 rounded-full hover:bg-brand-gold hover:text-brand-black transition-all">
                <Mail size={20} />
              </a>
              <a href="#" className="p-3 border border-white/10 rounded-full hover:bg-brand-gold hover:text-brand-black transition-all">
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-brand-gold mb-8">Navegação</h4>
            <ul className="space-y-4">
              {['Sobre', 'Procedimentos', 'Clínica', 'Resultados', 'Agendamento'].map(link => (
                <li key={link}>
                  <a href="#" className="text-sm text-white/60 hover:text-white transition-colors font-inter font-light flex items-center gap-2 group">
                    {link}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-brand-gold mb-8">Onde estamos</h4>
            <div className="flex items-start gap-3 mb-6">
              <MapPin size={16} className="text-brand-gold shrink-0 mt-1" />
              <p className="text-sm text-white/60 leading-relaxed font-inter font-light">
                Recife, Pernambuco<br />
                Atendimento presencial e personalizado
              </p>
            </div>
            <p className="text-sm text-white font-inter font-light">
              08:00 — 18:00 (Seg - Sex)
            </p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-white/30 font-inter">
            © 2026 Dra. Bruna Santana — Todos os direitos reservados.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-widest text-white/30 hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="text-[10px] uppercase tracking-widest text-white/30 hover:text-white transition-colors">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
