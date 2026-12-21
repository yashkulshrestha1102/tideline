import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Raisedesk',
    short_name: 'Raisedesk',
    description:
      'AI-powered matching that connects ambitious founders with aligned investors. A product of Businezexcellence StartX LLP.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0F0E',
    theme_color: '#0B0F0E',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
