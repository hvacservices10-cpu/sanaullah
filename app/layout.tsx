import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Muhammad SanaUllah – WordPress Developer & SEO Expert',
  description:
    'I specialize in designing and developing modern, responsive websites while providing SEO and digital marketing strategies to grow online presence.',
  keywords: 'WordPress developer, SEO expert, web design, digital marketing, Muhammad SanaUllah',
  authors: [{ name: 'Muhammad SanaUllah' }],
  openGraph: {
    title: 'Muhammad SanaUllah – WordPress Developer & SEO Expert',
    description:
      'I specialize in designing and developing modern, responsive websites while providing SEO and digital marketing strategies to grow online presence.',
    url: 'https://sunnymalikk5.com',
    siteName: 'Muhammad SanaUllah',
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

