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
  title: 'Dra. Alice Pinho | Odontologia Estética Premium',
  description: 'Transformação de sorrisos com sofisticação, tecnologia e exclusividade.',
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
