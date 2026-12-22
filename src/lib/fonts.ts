/**
 * Brand typefaces, self-hosted by Next.js (next/font).
 * The font files are downloaded at build time and served from our own domain,
 * so visitors' browsers never contact Google and no consent is needed.
 */
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono, Noto_Sans_Ol_Chiki, Noto_Sans_Meetei_Mayek } from 'next/font/google';

export const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const sans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

/* Scripts many devices lack a font for (consent notice). Not preloaded: the
   browser downloads them only when that language is shown. */
export const olChiki = Noto_Sans_Ol_Chiki({ weight: '400', variable: '--font-olck', display: 'swap', preload: false });
export const meeteiMayek = Noto_Sans_Meetei_Mayek({ weight: '400', variable: '--font-mtei', display: 'swap', preload: false });

export const fontVariables = [display, sans, mono, olChiki, meeteiMayek].map((f) => f.variable).join(' ');
