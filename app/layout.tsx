import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Muhammad Sanaullah – SEO Expert & WordPress Developer',
  description:
    'SEO Expert & CEO at Experts Makers It Solutions. I help businesses grow with SEO, WordPress & Local SEO — 5+ years, 16.5K+ clicks and 1.61M impressions in 6 months of client SEO work.',
  keywords: 'SEO expert, WordPress developer, local SEO, digital marketing, Muhammad Sanaullah, Experts Makers',
  authors: [{ name: 'Muhammad Sanaullah' }],
  openGraph: {
    title: 'Muhammad Sanaullah – SEO Expert & WordPress Developer',
    description:
      'SEO Expert & CEO at Experts Makers It Solutions. I help businesses grow with SEO, WordPress & Local SEO — 5+ years, 16.5K+ clicks and 1.61M impressions in 6 months of client SEO work.',
    url: 'https://sanaullah-one.vercel.app/',
    siteName: 'Muhammad Sanaullah',
    type: 'website',
  },
};

import JourneyLine from '@/components/JourneyLine';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <JourneyLine />
        {children}
      </body>
    </html>
  );
}
