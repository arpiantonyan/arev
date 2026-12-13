import { strings } from '@/content/strings'
import { regions } from '@/content/regions'
import { isLang, tx, type Lang } from '@/lib/i18n'
import { regionPath } from '@/lib/urls'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  return { title: 'Regional guide', description: tx(strings.homeLead, params.lang) }
}

export default function RegionsPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <h1 className="font-serif text-6xl text-forest">{tx(strings.regionsTitle, lang)}</h1>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {regions.map((region) => (
          <a key={region.slug} href={regionPath(lang, region.slug)} className="group block">
            <img src={`/images/${region.image}`} alt={tx(region.title, lang)} className="h-64 w-full object-cover" />
            <h2 className="mt-4 font-serif text-4xl text-forest group-hover:text-terra">{tx(region.title, lang)}</h2>
            <p className="mt-2 text-sm leading-6">{tx(region.summary, lang)}</p>
          </a>
        ))}
      </div>
    </main>
  )
}
