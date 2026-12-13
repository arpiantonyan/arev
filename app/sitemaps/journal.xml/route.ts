import { articles } from '@/content/articles'
import { abs, urlEntry, urlset } from '@/lib/feed'

export function GET() {
  const entries: string[] = []
  articles
    .filter((article) => article.status === 'published')
    .forEach((article) => {
      const alternates = (['en', 'hy', 'ru'] as const).map((lang) => ({
        lang: lang === 'hy' ? 'hy-AM' : lang,
        href: abs(`/${lang}/journal/${article.slug}`),
      }))
      ;(['en', 'hy', 'ru'] as const).forEach((lang) => {
        entries.push(urlEntry(abs(`/${lang}/journal/${article.slug}`), article.published, alternates))
      })
    })
  entries.push(urlEntry(abs('/en/journal?page=2'), '2022-04-18'))
  entries.push(urlEntry(abs('/en/journal/armenian-coffee-houses-2016'), '2016-04-02'))
  return new Response(urlset(entries.join('\n')), { headers: { 'Content-Type': 'application/xml' } })
}
