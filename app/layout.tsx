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
  title: 'Dra. Bruna Santana — Odontologia Moderna, Estética e Humanizada',
  description: 'Cirurgiã-dentista formada pela UPE, com foco em odontologia preventiva, estética e tratamentos clínicos. Atendimento humanizado e personalizado.',
  keywords: ['dentista recife', 'odontologia estética', 'dra bruna santana', 'clareamento dental', 'prevenção odontológica'],
  authors: [{ name: 'Dra. Bruna Santana' }],
  openGraph: {
    title: 'Dra. Bruna Santana — Odontologia Moderna, Estética e Humanizada',
    description: 'Transformando sorrisos com cuidado, estética e naturalidade. Conheça o atendimento humanizado da Dra. Bruna Santana.',
    url: 'https://bruna-santana.vercel.app',
    siteName: 'Dra. Bruna Santana',
    images: [
      {
        url: '/images/bruna-perfil.png',
        width: 1200,
        height: 630,
        alt: 'Dra. Bruna Santana — Odontologia Estética',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dra. Bruna Santana — Odontologia Moderna, Estética e Humanizada',
    description: 'Odontologia moderna, preventiva e estética para você sorrir com confiança.',
    images: ['/images/bruna-perfil.png'],
  },
  icons: {
    icon: '/images/bruna-perfil.png',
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
