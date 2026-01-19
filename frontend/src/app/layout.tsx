import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Crochet | Handcrafted Premium Crochet Creations',
  description: 'Premium chunky crochet pieces crafted by hand — ultra-soft, photo-ready, and made to gift. Discover handcrafted baby blankets, baby nests, and artisan purses.',
  keywords: ['crochet', 'handmade', 'baby blanket', 'baby nest', 'handcrafted', 'premium yarn', 'gift'],
  authors: [{ name: 'Crochet' }],
  openGraph: {
    title: 'Crochet | Handcrafted Premium Crochet Creations',
    description: 'Premium chunky crochet pieces crafted by hand — ultra-soft, photo-ready, and made to gift.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
