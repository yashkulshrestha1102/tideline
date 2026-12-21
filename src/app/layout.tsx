import { siteUrl } from '@/lib/siteUrl';
import type { Metadata, Viewport } from 'next';
import SmoothScroll from '@/components/layout/SmoothScroll';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WaterRipple from '@/components/effects/WaterRipple';
import DesignerCursor from '@/components/effects/DesignerCursor';
import { effects } from '@/lib/site';
import ConsentBanner from '@/components/privacy/ConsentBanner';
import { consentBootScript } from '@/lib/consent';
import './globals.css';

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
        {/* Google Fonts load only after the visitor allows them (see Privacy choices). */}
        <script dangerouslySetInnerHTML={{ __html: consentBootScript }} />
      </head>
      <body>
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
          <WaterRipple />
          {effects.designerCursor && <DesignerCursor />}
          <ConsentBanner />
        </SmoothScroll>
      </body>
    </html>
  );
}
