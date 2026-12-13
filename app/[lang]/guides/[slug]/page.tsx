import { strings } from '@/content/strings'
import { legacyGuides } from '@/lib/content'
import { isLang, tx, type Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  if (!legacyGuides.includes(params.slug)) return {}
  return { title: params.slug, robots: { index: true, follow: true } }
}

export default function LegacyGuidePage({ params }: { params: { lang: string; slug: string } }) {
  if (!isLang(params.lang)) notFound()
  if (!legacyGuides.includes(params.slug)) notFound()
  const lang = params.lang as Lang
  return (
    <main className="mx-auto max-w-3xl px-5 py-20">
      <p className="kicker">{params.slug}</p>
      <h1 className="mt-3 font-serif text-5xl text-forest">{tx(strings.archive, lang)}</h1>
      <p className="mt-6 text-lg leading-8">{tx(strings.preparing, lang)}</p>
      <a href={`/${lang}/regions`} className="mt-6 inline-block text-terra">{tx(strings.regionsTitle, lang)}</a>
    </main>
  )
}
