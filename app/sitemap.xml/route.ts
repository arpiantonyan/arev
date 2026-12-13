import { siteUrl } from '@/lib/site'

export function GET() {
  const base = siteUrl()
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${base}/sitemaps/destinations.xml</loc></sitemap>
  <sitemap><loc>${base}/sitemaps/journal.xml</loc></sitemap>
  <sitemap><loc>${base}/sitemaps/platform.xml</loc></sitemap>
</sitemapindex>`
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } })
}
