import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Manrope } from 'next/font/google';
import './globals.css';
import { QueryProvider } from '@/components/QueryProvider';

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Academy Portal — Attendance System',
  description: 'Stitch Academy Attendance Management System',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${manrope.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F7F9FB]">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
