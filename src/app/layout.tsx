import type { Metadata } from 'next';
import { Fredoka, Nunito } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/navbar';
import { StorageProvider } from '@/contexts/storage-context';

const fredoka = Fredoka({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-fredoka',
  display: 'swap',
});

const nunito = Nunito({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Phim - Home Media Film Website',
  description: 'Browse, search, and watch films from phim.nguonc.com API',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="font-body antialiased min-h-screen bg-background text-text">
        <StorageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
        </StorageProvider>
      </body>
    </html>
  );
}
