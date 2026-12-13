const olderCards = new Set(['yerevan', 'tatev', 'sevan', 'gyumri'])

export function cardHref(lang: string, slug: string) {
  if (olderCards.has(slug)) return `/destinations/${slug}`
  return `/${lang}/destinations/${slug}`
}

export function relatedPlaceHref(slug: string) {
  return `/places/${slug}`
}

export function earlierRegionHref(slug: string) {
  return `/en/region/${slug}`
}

export function journalArchiveHref(slug: string) {
  return `/en/guides/${slug}`
}
