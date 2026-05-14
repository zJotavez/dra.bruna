import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Loader from '@/components/Loader';
import BrandStory from '@/components/BrandStory';
import Services from '@/components/Services';
import Technology from '@/components/Technology';
import ClinicExperience from '@/components/ClinicExperience';
import Results from '@/components/Results';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

import Image from 'next/image';

export default function Page() {
  return (
    <main className="relative bg-brand-ice min-h-screen">
      <Loader />
      <Navbar />
      <Hero />
      <BrandStory />
      <ClinicExperience />
      <Services />
      <Technology />
      <Results />
      <Testimonials />
      
      {/* Final CTA Section */}
      <section className="relative py-32 md:py-60 overflow-hidden bg-brand-black flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/cta-background.png" 
            alt="Clínica Dra. Alice Pinho" 
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-8xl font-playfair text-white mb-12 font-light leading-tight">
            O sorriso certo muda a maneira como <br />
            <span className="italic">o mundo percebe você.</span>
          </h2>
          <button className="px-12 py-5 bg-brand-gold text-white text-[11px] uppercase tracking-[0.3em] font-medium rounded-sm hover:scale-105 transition-transform duration-500 shadow-2xl shadow-brand-gold/20">
            Agendar minha avaliação
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
