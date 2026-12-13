export const LANGS = ['en', 'hy', 'ru'] as const

export type Lang = (typeof LANGS)[number]

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value)
}

export type L10n = { en: string; hy: string; ru: string }

export function tx(value: L10n | undefined, lang: Lang): string {
  if (!value) return ''
  const current = value[lang]
  if (current && current.trim()) return current
  return value.en || value.ru || value.hy || ''
}

export function blocks(value: Partial<Record<Lang, string[]>> | undefined, lang: Lang): string[] {
  const current = (value?.[lang] || []).map((item) => item.trim()).filter(Boolean)
  if (current.length) return current
  return (value?.en || []).map((item) => item.trim()).filter(Boolean)
}
