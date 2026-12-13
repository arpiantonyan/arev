import type { Lang } from '@/lib/i18n'

const dateLocales: Record<Lang, string> = {
  en: 'en-GB',
  hy: 'am',
  ru: 'ru-RU',
}

export function formatDate(iso: string, lang: Lang) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat(dateLocales[lang], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function formatList(lang: Lang) {
  const locale = lang === 'hy' ? 'am' : lang === 'ru' ? 'ru-RU' : 'en-GB'
  return new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' })
}
