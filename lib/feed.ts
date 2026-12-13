import { siteUrl } from '@/lib/site'

export function xmlEscape(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function urlset(body: string) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>`
}

export function urlEntry(loc: string, lastmod: string, alternates: { lang: string; href: string }[] = []) {
  const links = alternates
    .map((item) => `    <xhtml:link rel="alternate" hreflang="${xmlEscape(item.lang)}" href="${xmlEscape(item.href)}"/>`)
    .join('\n')
  return `  <url>
    <loc>${xmlEscape(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
${links}
  </url>`
}

export function abs(path: string) {
  return `${siteUrl()}${path.startsWith('/') ? path : `/${path}`}`
}
