import { strings } from '@/content/strings'
import { itineraries } from '@/content/itineraries'
import { isLang, tx, type Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  return { title: tx(strings.itinerariesTitle, params.lang), description: tx(strings.homeLead, params.lang) }
}

export default function ItinerariesPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <h1 className="font-serif text-6xl text-forest">{tx(strings.itinerariesTitle, lang)}</h1>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {itineraries.map((item) => (
          <a key={item.slug} href={`/${lang}/itineraries/${item.slug}`} className="border border-stone p-5 hover:border-forest">
            <img src={`/images/${item.image}`} alt={tx(item.title, lang)} className="h-56 w-full object-cover" />
            <p className="kicker mt-4">{tx(strings.pace[item.pace], lang)}</p>
            <h2 className="mt-2 font-serif text-4xl text-forest">{tx(item.title, lang)}</h2>
            <p className="mt-3 text-sm leading-6">{tx(item.summary, lang)}</p>
          </a>
        ))}
      </div>
    </main>
  )
}
