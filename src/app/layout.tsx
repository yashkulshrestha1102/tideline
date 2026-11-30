import type { Metadata, Viewport } from 'next';
import SmoothScroll from '@/components/layout/SmoothScroll';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WaterRipple from '@/components/effects/WaterRipple';
import DesignerCursor from '@/components/effects/DesignerCursor';
import { effects } from '@/lib/site';
import './globals.css';

// Fonts load straight from Google Fonts in the browser (no build-time download),
// so Vercel builds never fail on font fetching.
const FONTS_URL =
  'https://fonts.googleapis.com/css2' +
  '?family=DM+Serif+Display:ital@0;1' +
  '&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500' +
  '&family=DM+Sans:wght@400;500;600;700' +
  '&display=swap';

// Public address of the site, used for link previews (WhatsApp, LinkedIn, X, Slack…).
// On Vercel this follows the production domain automatically; set NEXT_PUBLIC_SITE_URL to override.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

const shareTitle = 'Raisedesk — Capital finds its direction';
const shareText =
  'AI-powered matching that connects ambitious founders with aligned investors. A product of Businezexcellence StartX LLP.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Raisedesk',
  authors: [{ name: 'Businezexcellence StartX LLP' }],
  publisher: 'Businezexcellence StartX LLP',
  title: {
    default: shareTitle,
    template: '%s · Raisedesk',
  },
  description: shareText,
  openGraph: {
    type: 'website',
    siteName: 'Raisedesk',
    locale: 'en_IN',
    title: shareTitle,
    description: shareText,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: shareTitle }],
  },
  twitter: {
    card: 'summary_large_image',
    title: shareTitle,
    description: shareText,
    images: ['/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#0B0F0E',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ colorScheme: 'dark' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_URL} />
      </head>
      <body>
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
          <WaterRipple />
          {effects.designerCursor && <DesignerCursor />}
        </SmoothScroll>
      </body>
    </html>
  );
}
