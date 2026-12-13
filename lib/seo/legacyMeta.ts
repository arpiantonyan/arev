import type { Metadata } from 'next'
import type { Lang } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'

export function journalMeta(input: {
  lang: Lang
  slug: string
  title: string
  summary: string
  titleEn: string
  summaryEn: string
}): Metadata {
  const base = siteUrl()
  const enUrl = `${base}/en/journal/${input.slug}`
  const hyUrl = `${base}/hy/journal/${input.slug}`
  const ruUrl = `${base}/ru/journal/${input.slug}`
  const languages =
    input.lang === 'hy'
      ? { hy: hyUrl, ru: ruUrl }
      : input.lang === 'ru'
        ? { en: enUrl, hy: hyUrl, ru: ruUrl }
        : { en: enUrl, 'hy-AM': hyUrl, ru: ruUrl }

  return {
    title: { absolute: `${input.title} | AREV Journal` },
    description: input.summary,
    alternates: {
      canonical: enUrl,
      languages,
    },
    openGraph: {
      title: input.titleEn,
      description: input.summaryEn,
      locale: 'en_US',
      type: 'article',
      images: [`${base}/images/mark-og.jpg`],
    },
  }
}

export function attractionMeta(input: { lang: Lang; slug: string; title: string }): Metadata {
  const base = siteUrl()
  return {
    title: { absolute: `${input.title} | AREV` },
    description: 'A cultural landmark in Armenia.',
    robots: { index: false, follow: true },
    alternates: {
      canonical: `${base}/en/landmarks/${input.slug}`,
    },
    openGraph: {
      title: input.title,
      locale: 'en_US',
    },
  }
}
