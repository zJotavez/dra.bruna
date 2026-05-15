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
  title: 'Dra. Bruna Santana — Odontologia Moderna',
  description: 'Transformação de sorrisos com cuidado, estética e naturalidade. Cirurgiã-dentista pela UPE (CRO/PE: 21591).',
  openGraph: {
    title: 'Dra. Bruna Santana — Odontologia Moderna',
    description: 'Transformação de sorrisos com cuidado, estética e naturalidade. Dra. Bruna Santana (CRO/PE: 21591).',
    url: 'https://drabruna-test.vercel.app',
    siteName: 'Dra. Bruna Santana',
    images: [
      {
        url: '/opengraph-image.png',
        width: 800,
        height: 800,
        alt: 'Dra. Bruna Santana',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Dra. Bruna Santana — Odontologia Moderna',
    description: 'Transformação de sorrisos com cuidado, estética e naturalidade.',
    images: ['/opengraph-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.png' },
      { url: '/favicon.ico' },
    ],
    apple: [
      { url: '/apple-touch-icon.png' },
    ],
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
