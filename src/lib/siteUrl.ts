// Public address of the site. Used for link previews, the sitemap and robots.txt.
// Set NEXT_PUBLIC_SITE_URL in Vercel to override (e.g. if the domain changes again).
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://raisedesk.businezexcellence.com'
).replace(/\/$/, '');