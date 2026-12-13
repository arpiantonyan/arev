import type { Lang } from '@/lib/i18n'

export function destinationPath(lang: Lang, slug: string) {
  return `/${lang}/destinations/${slug}`
}

export function landmarkPath(lang: Lang, slug: string) {
  return `/${lang}/landmarks/${slug}`
}

export function regionPath(lang: Lang, slug: string) {
  return `/${lang}/regions/${slug}`
}

export function journalPath(lang: Lang, slug: string) {
  return `/${lang}/journal/${slug}`
}

export function experiencePath(lang: Lang, slug: string) {
  return `/${lang}/experiences/${slug}`
}

export function itineraryPath(lang: Lang, slug: string) {
  return `/${lang}/itineraries/${slug}`
}

export function withQuery(pathname: string, params: Record<string, string | number | undefined>) {
  const search = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === '' || value === 1 && key === 'page') return
    search.set(key, String(value))
  })
  const qs = search.toString()
  return qs ? `${pathname}?${qs}` : pathname
}
