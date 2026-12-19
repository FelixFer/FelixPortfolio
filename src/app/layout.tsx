import '@/styles/globals.scss';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import JsonLd from '@/layout/JsonLd';
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/lib/site';

// Inter chosen for clean tabular numerals and legibility across dense technical timelines
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  title: {
    default: SITE_TITLE,
    template: '%s | Felix Ferdinand',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Felix Ferdinand',
    'Software Engineer',
    'Frontend Engineer',
    'AI Master Student',
    'National Dong Hwa University',
    'Information Retrieval',
    'RAG',
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Portfolio',
  ],
  authors: [{ name: 'Felix Ferdinand', url: SITE_URL }],
  creator: 'Felix Ferdinand',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Felix Ferdinand',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
