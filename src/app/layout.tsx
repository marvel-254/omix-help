import type { Metadata, Viewport } from 'next';
import { Inter, Newsreader, JetBrains_Mono } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/use-toast';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
  weight: ['400', '500', '600'],
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: {
    default: 'OMIX Help - Find guides, answers and resources',
    template: '%s | OMIX Help',
  },
  description: 'Find guides, answers and resources to help you get the most out of OMIX products including Aide, Bro, and OMIX Websites.',
  keywords: ['OMIX', 'help', 'support', 'documentation', 'Aide', 'Bro', 'OMIX Websites', 'guides', 'tutorials'],
  authors: [{ name: 'OMIX Digital Solutions' }],
  creator: 'OMIX Digital Solutions',
  publisher: 'OMIX Digital Solutions',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://help.omixsystems.store'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/omix-logo.jpeg', type: 'image/jpeg', sizes: '1254x1254' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png' }],
    other: [
      { rel: 'icon', url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { rel: 'icon', url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://help.omixsystems.store',
    siteName: 'OMIX Help',
    title: 'OMIX Help - Find guides, answers and resources',
    description: 'Find guides, answers and resources to help you get the most out of OMIX products.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'OMIX Help Center',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OMIX Help',
    description: 'Find guides, answers and resources to help you get the most out of OMIX products.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1020' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${newsreader.variable} ${jetbrains.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Suspense fallback={null}>
          <Header />
        </Suspense>
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}