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
  metadataBase: new URL('https://drabruna-test.vercel.app'),
  title: 'Dra. Bruna Santana — Odontologia Moderna & Humanizada',
  description: 'Transformação de sorrisos com cuidado, estética e naturalidade. Cirurgiã-dentista formada pela UPE (CRO/PE: 21591). Atendimento premium em Pernambuco.',
  keywords: ['dentista recife', 'odontologia estética', 'dra bruna santana', 'clareamento dental', 'prevenção odontológica', 'upe dentista'],
  authors: [{ name: 'Dra. Bruna Santana' }],
  openGraph: {
    title: 'Dra. Bruna Santana — Odontologia Moderna & Humanizada',
    description: 'Transformando sorrisos com cuidado, estética e naturalidade. Conheça o atendimento humanizado da Dra. Bruna Santana.',
    url: 'https://drabruna-test.vercel.app',
    siteName: 'Dra. Bruna Santana',
    images: [
      {
        url: 'https://drabruna-test.vercel.app/images/bruna-perfil.png',
        width: 1200,
        height: 630,
        alt: 'Dra. Bruna Santana — Odontologia Moderna',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dra. Bruna Santana — Odontologia Moderna & Humanizada',
    description: 'Odontologia moderna, preventiva e estética para você sorrir com confiança.',
    images: ['https://drabruna-test.vercel.app/images/bruna-perfil.png'],
  },
  icons: {
    icon: '/favicon.ico',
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
