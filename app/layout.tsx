import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import GrainOverlay from '@/components/GrainOverlay';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Dra. Alice Pinho — Odontologia Estética Premium',
  description: 'Especialista em transformar sorrisos com tecnologia avançada, lentes de porcelana e atendimento exclusivo em São Paulo.',
  keywords: ['dentista premium', 'lentes de contato dental', 'odontologia estética', 'dra alice pinho', 'sorriso perfeito'],
  authors: [{ name: 'Dra. Alice Pinho' }],
  openGraph: {
    title: 'Dra. Alice Pinho — Odontologia Estética Premium',
    description: 'Transformação de sorrisos com sofisticação, tecnologia e exclusividade. Conheça a clínica.',
    url: 'https://dra-alice.vercel.app', // URL provisória para o Vercel
    siteName: 'Dra. Alice Pinho',
    images: [
      {
        url: '/images/dra-alice-perfil.jpg',
        width: 1200,
        height: 630,
        alt: 'Dra. Alice Pinho — Odontologia Estética',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dra. Alice Pinho — Odontologia Estética Premium',
    description: 'Transformação de sorrisos com tecnologia avançada e exclusividade.',
    images: ['/images/dra-alice-perfil.jpg'],
  },
  icons: {
    icon: '/images/dra-alice-perfil.jpg', // Usando o perfil como favicon temporário
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased overflow-x-hidden font-sans" suppressHydrationWarning>
        {/* Global premium overlays */}
        <GrainOverlay />

        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
