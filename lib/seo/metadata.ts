import type { Metadata } from 'next'
import type { Lang } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'

export function destinationMetadata(input: {
  lang: Lang
  slug: string
  title: string
  description: string
  image: string
}): Metadata {
  const base = siteUrl()
  return {
    title: `${input.title} | AREV`,
    description: input.description,
    alternates: {
      canonical: `${base}/destinations/${input.slug}`,
      languages: {
        en: `${base}/en/destinations/${input.slug}`,
        hy: `${base}/hy/destinations/${input.slug}`,
        ru: `${base}/ru/destinations/${input.slug}`,
        'x-default': `${base}/destinations/${input.slug}`,
      },
    },
    robots: { index: true, follow: true },
    openGraph: {
      title: `${input.title} | AREV`,
      description: input.description,
      images: [`${base}/images/${input.image}`],
    },
  }
}

export function listingCanonical(lang: Lang, pathname: string, filters: Record<string, string | undefined>) {
  const params = new URLSearchParams()
  ;['region', 'kind', 'sort', 'q', 'category', 'tag'].forEach((key) => {
    const value = filters[key]
    if (value) params.set(key, value)
  })
  const qs = params.toString()
  return `${siteUrl()}/${lang}${pathname}${qs ? `?${qs}` : ''}`
}

export function regionMetadata(input: {
  lang: Lang
  slug: string
  description: string
}): Metadata {
  const base = siteUrl()
  return {
    title: 'Regional guide',
    description: input.description,
    alternates: {
      canonical: `${base}/${input.lang}/regions/${input.slug}`,
      languages: {
        'en-US': `${base}/en/regions/${input.slug}`,
        'hy-AM': `${base}/hy/regions/${input.slug}`,
        'ru-RU': `${base}/ru/regions/${input.slug}`,
      },
    },
  }
}
