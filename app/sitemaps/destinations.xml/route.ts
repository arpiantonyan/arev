import { destinations } from '@/content/destinations'
import { landmarks } from '@/content/landmarks'
import { abs, urlEntry, urlset } from '@/lib/feed'

export function GET() {
  const entries: string[] = []
  destinations.forEach((item) => {
    const alternates = (['en', 'hy', 'ru'] as const).map((lang) => ({
      lang,
      href: abs(`/${lang}/destinations/${item.slug}`),
    }))
    ;(['en', 'hy', 'ru'] as const).forEach((lang) => {
      entries.push(urlEntry(abs(`/${lang}/destinations/${item.slug}`), '2022-04-18', alternates))
    })
  })
  landmarks.forEach((item) => {
    ;(['en', 'hy'] as const).forEach((lang) => {
      entries.push(urlEntry(abs(`/${lang}/landmarks/${item.slug}`), '2022-04-18'))
    })
  })
  entries.push(urlEntry(abs('/destinations/yerevan'), '2022-04-18'))
  entries.push(urlEntry(abs('/en/destinations/old-kajaran'), '2022-04-18'))
  entries.push(urlEntry(abs('/en/place/dilijan'), '2022-04-18'))
  entries.push(urlEntry(abs('/en/destinations?region=syunik&sort=name'), '2022-04-18'))
  return new Response(urlset(entries.join('\n')), { headers: { 'Content-Type': 'application/xml' } })
}
