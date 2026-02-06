import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Affigenix - Script Generator untuk TikTok Affiliate',
  description: 'Bikin skrip affiliate TikTok tanpa ribet. Tinggal isi data produk, skrip siap dibaca di kamera.',
  keywords: 'tiktok, affiliate, script generator, content creator, indonesia',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased bg-background text-text-dark">
        {children}
      </body>
    </html>
  );
}
