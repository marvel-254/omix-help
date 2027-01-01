import type { Metadata, Viewport } from 'next';
import { Patrick_Hand, Kalam, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { UtilityBar } from '@/components/layout/utility-bar';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { Toaster } from '@/components/ui/use-toast';
import { SITE } from '@/content/site';

const hand = Patrick_Hand({
  subsets: ['latin'],
  weight: '400',
  variable: '--f-hand',
  display: 'swap',
});

const display = Kalam({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--f-display',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--f-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'OMIX Help — Guides for Aide POS, Bro & OMIX Websites',
    template: '%s · OMIX Help',
  },
  description: SITE.description,
  keywords: [
    'OMIX',
    'OMIX Help',
    'Aide POS',
    'Aide point of sale',
    'Bro messenger',
    'OMIX Websites',
    'help center',
    'guides',
    'M-Pesa POS Kenya',
    'offline POS',
    'documentation',
  ],
  authors: [{ name: SITE.legalName }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  applicationName: 'OMIX Help',
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/omix-logo.jpeg', type: 'image/jpeg', sizes: '1254x1254' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: SITE.url,
    siteName: 'OMIX Help',
    title: 'OMIX Help — the field manual for Aide, Bro & OMIX Websites',
    description: SITE.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OMIX Help',
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#fdfbf7',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${hand.variable} ${display.variable} ${mono.variable}`}
    >
      <body id="top" className="flex min-h-screen flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <UtilityBar />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  );
}
