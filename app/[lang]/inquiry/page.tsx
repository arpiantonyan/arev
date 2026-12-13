import { InquiryForm } from '@/components/widgets'
import { strings } from '@/content/strings'
import { isLang, tx, type Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  return { title: tx(strings.inquire, params.lang), description: tx(strings.demonstration, params.lang) }
}

export default function InquiryPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="kicker">AREV</p>
      <h1 className="mt-3 font-serif text-6xl text-forest">{tx(strings.inquire, lang)}</h1>
      <p className="mt-4 text-lg leading-8">{tx(strings.inquiryBand, lang)}</p>
      <InquiryForm lang={lang} />
    </main>
  )
}
