import { InquiryForm } from '@/components/widgets'
import { strings } from '@/content/strings'
import { isLang, tx, type Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  return { title: tx(strings.contact, params.lang) }
}

export default function ContactPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-6xl text-forest">{tx(strings.contact, lang)}</h1>
      <p className="mt-4 text-lg leading-8">hello@arev.example</p>
      <p className="mt-2 text-sm leading-6">{tx(strings.footerNote, lang)}</p>
      <InquiryForm lang={lang} />
    </main>
  )
}
