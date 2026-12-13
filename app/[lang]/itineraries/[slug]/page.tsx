import { ItineraryStops } from '@/components/widgets'
import { JsonLd } from '@/components/ui'
import { strings } from '@/content/strings'
import { destinationBySlug, itineraryBySlug } from '@/lib/content'
import { blocks, isLang, tx, type Lang } from '@/lib/i18n'
import { itineraryNode } from '@/lib/seo/schema'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  const item = itineraryBySlug(params.slug)
  if (!item) return {}
  return {
    title: { absolute: `${tx(item.title, params.lang)} | AREV` },
    description: tx(item.summary, params.lang),
  }
}

export default function ItineraryPage({ params }: { params: { lang: string; slug: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const item = itineraryBySlug(params.slug)
  if (!item) notFound()
  const first = destinationBySlug(item.days[0]?.places[0] || '')
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <JsonLd data={itineraryNode(first ? tx(first.title, 'en') : 'Trip', item.summary.en)} />
      <p className="kicker">{tx(strings.pace[item.pace], lang)}</p>
      <h1 className="mt-2 max-w-4xl font-serif text-6xl text-forest">{tx(item.title, lang)}</h1>
      <img src={`/images/${item.image}`} alt={tx(item.title, lang)} className="mt-8 h-[420px] w-full object-cover" />
      <p className="pull mt-8 max-w-3xl text-3xl">{tx(item.summary, lang)}</p>
      {blocks(item.body, lang).map((paragraph) => (
        <p key={paragraph.slice(0, 18)} className="prose-measure mt-5 text-lg leading-8">{paragraph}</p>
      ))}
      <div className="mt-10 space-y-8">
        {item.days.map((day, index) => (
          <section key={tx(day.title, 'en')}>
            <h2 className="font-serif text-3xl text-forest">{index + 1}. {tx(day.title, lang)}</h2>
            <p className="prose-measure mt-3 text-lg leading-8">{tx(day.text, lang)}</p>
          </section>
        ))}
      </div>
      <h2 className="mt-12 font-serif text-3xl text-forest">{tx(strings.route, lang)}</h2>
      <ItineraryStops lang={lang} slug={item.slug} />
      <div className="day-track mt-8">
        {item.days.map((day, index) => (
          <div key={index} className="w-64 shrink-0 border border-stone p-4">
            <p className="kicker">{index + 1}</p>
            <p className="mt-2 font-serif text-2xl">{tx(day.title, lang)}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
