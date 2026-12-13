import { experiences } from '@/content/experiences'
import { itineraries } from '@/content/itineraries'
import { regions } from '@/content/regions'
import { allTags, legacyGuides } from '@/lib/content'
import { abs, urlEntry, urlset } from '@/lib/feed'

export function GET() {
  const entries: string[] = []
  ;['/', '/en', '/hy', '/ru', '/am'].forEach((path) => entries.push(urlEntry(abs(path), '2023-01-01')))
  regions.forEach((region) => {
    ;(['en', 'hy', 'ru'] as const).forEach((lang) => {
      entries.push(urlEntry(abs(`/${lang}/regions/${region.slug}`), '2023-06-01', [
        { lang: 'en-US', href: abs(`/en/regions/${region.slug}`) },
        { lang: 'hy-AM', href: abs(`/hy/regions/${region.slug}`) },
        { lang: 'ru-RU', href: abs(`/ru/regions/${region.slug}`) },
      ]))
    })
  })
  experiences.forEach((item) => {
    ;(['en', 'ru'] as const).forEach((lang) => {
      entries.push(urlEntry(abs(`/${lang}/experiences/${item.slug}`), '2024-01-01', [
        { lang: 'en', href: abs(`/en/experiences/${item.slug}`) },
        { lang: 'ru', href: abs(`/ru/experiences/${item.slug}`) },
      ]))
    })
  })
  itineraries.forEach((item) => {
    ;(['en', 'hy', 'ru'] as const).forEach((lang) => {
      entries.push(urlEntry(abs(`/${lang}/itineraries/${item.slug}`), '2024-02-02'))
    })
  })
  ;(['en', 'hy', 'ru'] as const).forEach((lang) => {
    ;['about', 'contact', 'inquiry', 'privacy', 'search'].forEach((page) => {
      entries.push(urlEntry(abs(`/${lang}/${page}`), '2024-03-03'))
    })
    legacyGuides.forEach((slug) => entries.push(urlEntry(abs(`/${lang}/guides/${slug}`), '2019-05-05')))
    allTags().forEach((tag) => entries.push(urlEntry(abs(`/${lang}/journal/tag/${tag}`), '2024-03-03')))
  })
  return new Response(urlset(entries.join('\n')), { headers: { 'Content-Type': 'application/xml' } })
}
